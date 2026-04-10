import { z } from "zod"

interface WaypointInput {
  id: string
  value: string
}

export interface BookingFormData {
  partner?: string
  name: string
  email: string
  phone: string
  pickupDate: string
  pickupTime: string
  returnDate?: string
  returnTime?: string
  serviceHours?: string
  passengers: string
  pickupLocation: string
  dropoffLocation: string
  pickupWaypoints: WaypointInput[]
  dropoffWaypoints: WaypointInput[]
  returnPickupLocation?: string
  returnDropoffLocation?: string
  returnPickupWaypoints: WaypointInput[]
  returnDropoffWaypoints: WaypointInput[]
  serviceType: string
  transferType: "one-way" | "round-trip"
  vehicle: string
  notes?: string
  captcha?: number
  distance?: number // real distance in km from Google Maps route calculation
}

export interface CrmBookingPayload {
  full_name: string
  email: string
  pickup_date: string
  pickup_time: string
  passenger_count: number
  pickup_location: string[]
  dropoff_location: string[]
  distance: number
  additional_notes: string
  event_service_code: string
  transfer_type_code: string
  vehicle_code: string
  return_date: string | null
  return_time: string | null
  service_hours: number | null
  return_pickup: string[]
  return_dropoff: string[]
  wine_tour_note: string | null
  wedding_tour_note: string | null
}

export interface CrmTokenResponse {
  access_token: string
  token_type?: string
  expires_in: number
}

export interface CrmBookingResponse {
  id: number | string
  [key: string]: unknown
}

export interface CrmErrorResponse {
  message?: string
  errors?: Record<string, string[]>
  [key: string]: unknown
}

export interface PartnerConfig {
  key: string
  displayName: string
  crmBaseUrl: string
  crmClientId: string
  crmClientSecret: string
  adminEmail: string
  requestQuoteBaseUrl: string
  emailFromName: string
}

interface CachedTokenEntry {
  accessToken: string
  expiresAt: number
}

interface CachedLookupEntry {
  expiresAt: number
  items: CrmLookupOption[]
}

interface CrmLookupOption {
  id: string
  code: string
  name: string
  raw: Record<string, unknown>
}

const tokenCache = new Map<string, CachedTokenEntry>()
const tokenRequests = new Map<string, Promise<string>>()
const lookupCache = new Map<string, CachedLookupEntry>()
const lookupRequests = new Map<string, Promise<CrmLookupOption[]>>()
const DEFAULT_PARTNER_KEY = "vista-limo-rental"
const TOKEN_EXPIRY_BUFFER_MS = 60_000
const LOOKUP_CACHE_TTL_MS = 15 * 60 * 1000

const crmPayloadSchema = z.object({
  full_name: z.string().min(1),
  email: z.string().email(),
  pickup_date: z.string().min(1),
  pickup_time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/),
  passenger_count: z.number().int().positive(),
  pickup_location: z.array(z.string().min(1)).min(1),
  dropoff_location: z.array(z.string().min(1)).min(1),
  distance: z.number().positive(),
  additional_notes: z.string(),
  event_service_code: z.string().min(1),
  transfer_type_code: z.string().min(1),
  vehicle_code: z.string().min(1),
  return_date: z.string().min(1).nullable(),
  return_time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/).nullable(),
  service_hours: z.number().positive().nullable(),
  return_pickup: z.array(z.string().min(1)),
  return_dropoff: z.array(z.string().min(1)),
  wine_tour_note: z.string().nullable(),
  wedding_tour_note: z.string().nullable(),
})

export class CrmApiError extends Error {
  status: number
  errors?: Record<string, string[]>
  details?: unknown

  constructor(status: number, message: string, errors?: Record<string, string[]>, details?: unknown) {
    super(message)
    this.name = "CrmApiError"
    this.status = status
    this.errors = errors
    this.details = details
  }
}

function normalizePartnerKey(partner: string): string {
  return partner.trim().toLowerCase()
}

function envKeyForPartner(
  partner: string,
  field: "BASE_URL" | "CLIENT_ID" | "CLIENT_SECRET" | "ADMIN_EMAIL" | "REQUEST_QUOTE_BASE_URL" | "EMAIL_FROM_NAME",
): string {
  return `CRM_${partner.toUpperCase().replace(/[^A-Z0-9]+/g, "_")}_${field}`
}

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim()

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}

export function getPartnerConfig(partner?: string): PartnerConfig {
  const requestedKey = normalizePartnerKey(partner || process.env.DEFAULT_PARTNER_KEY || DEFAULT_PARTNER_KEY)
  const prefixedBaseUrl = process.env[envKeyForPartner(requestedKey, "BASE_URL")]?.trim()
  const isDefaultPartner = requestedKey === DEFAULT_PARTNER_KEY && !prefixedBaseUrl

  const crmBaseUrl = isDefaultPartner
    ? readRequiredEnv("CRM_BASE_URL")
    : readRequiredEnv(envKeyForPartner(requestedKey, "BASE_URL"))
  const crmClientId = isDefaultPartner
    ? readRequiredEnv("CRM_CLIENT_ID")
    : readRequiredEnv(envKeyForPartner(requestedKey, "CLIENT_ID"))
  const crmClientSecret = isDefaultPartner
    ? readRequiredEnv("CRM_CLIENT_SECRET")
    : readRequiredEnv(envKeyForPartner(requestedKey, "CLIENT_SECRET"))
  const adminEmail = (isDefaultPartner
    ? process.env.ADMIN_EMAIL
    : process.env[envKeyForPartner(requestedKey, "ADMIN_EMAIL")])?.trim() || readRequiredEnv("ADMIN_EMAIL")
  const requestQuoteBaseUrl = (isDefaultPartner
    ? process.env.CRM_REQUEST_QUOTE_BASE_URL
    : process.env[envKeyForPartner(requestedKey, "REQUEST_QUOTE_BASE_URL")])?.trim() || crmBaseUrl.replace(/^https:/i, "http:")
  const emailFromName = (isDefaultPartner
    ? process.env.BOOKING_EMAIL_FROM_NAME
    : process.env[envKeyForPartner(requestedKey, "EMAIL_FROM_NAME")])?.trim() || "Toronto Limos"

  return {
    key: requestedKey,
    displayName: requestedKey === DEFAULT_PARTNER_KEY ? "Toronto Limos" : requestedKey,
    crmBaseUrl: crmBaseUrl.replace(/\/+$/, ""),
    crmClientId,
    crmClientSecret,
    adminEmail,
    requestQuoteBaseUrl: requestQuoteBaseUrl.replace(/\/+$/, ""),
    emailFromName,
  }
}

function getCachedToken(partnerKey: string): string | null {
  const entry = tokenCache.get(partnerKey)

  if (!entry) {
    return null
  }

  if (Date.now() >= entry.expiresAt) {
    tokenCache.delete(partnerKey)
    return null
  }

  return entry.accessToken
}

export async function getToken(partner?: string): Promise<string> {
  const config = getPartnerConfig(partner)
  const cachedToken = getCachedToken(config.key)

  if (cachedToken) {
    return cachedToken
  }

  const pendingRequest = tokenRequests.get(config.key)
  if (pendingRequest) {
    return pendingRequest
  }

  const requestPromise = (async () => {
    const body = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: config.crmClientId,
      client_secret: config.crmClientSecret,
    })

    const response = await fetch(`${config.crmBaseUrl}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body,
      cache: "no-store",
    })

    if (!response.ok) {
      const payload = await parseJsonSafely<CrmErrorResponse>(response)
      throw new CrmApiError(response.status, payload?.message || "CRM token request failed", payload?.errors, payload)
    }

    const data = (await response.json()) as CrmTokenResponse

    if (!data.access_token || !data.expires_in) {
      throw new Error("CRM token response is missing access_token or expires_in.")
    }

    tokenCache.set(config.key, {
      accessToken: data.access_token,
      expiresAt: Date.now() + (data.expires_in * 1000) - TOKEN_EXPIRY_BUFFER_MS,
    })

    return data.access_token
  })()

  tokenRequests.set(config.key, requestPromise)

  try {
    return await requestPromise
  } finally {
    tokenRequests.delete(config.key)
  }
}

function trimToUndefined(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  return trimmed ? trimmed : undefined
}

function normalizeLookupValue(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim()
}

function normalizeLookupCompact(value: string): string {
  return normalizeLookupValue(value).replace(/\s+/g, "")
}

function getRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null
  }

  return value as Record<string, unknown>
}

function getStringField(record: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === "string" && value.trim()) {
      return value.trim()
    }
    if (typeof value === "number") {
      return String(value)
    }
  }

  return ""
}

function extractArrayPayload(value: unknown): unknown[] {
  if (Array.isArray(value)) {
    return value
  }

  const record = getRecord(value)
  if (!record) {
    return []
  }

  const priorityKeys = ["data", "items", "results", "vehicles", "event_types", "eventTypes"]
  for (const key of priorityKeys) {
    const nested = record[key]
    if (Array.isArray(nested)) {
      return nested
    }
  }

  for (const nested of Object.values(record)) {
    if (Array.isArray(nested)) {
      return nested
    }
  }

  return []
}

function toLookupOption(item: unknown): CrmLookupOption | null {
  if (typeof item === "string" && item.trim()) {
    const value = item.trim()
    return {
      id: value,
      code: value,
      name: value,
      raw: { value },
    }
  }

  const record = getRecord(item)
  if (!record) {
    return null
  }

  const id = getStringField(record, ["id", "uuid", "key", "value"])
  const code = getStringField(record, ["code", "slug", "key", "value", "id"])
  const name = getStringField(record, ["name", "title", "label", "display_name", "description", "vehicle_name", "code"])

  if (!id && !code && !name) {
    return null
  }

  return {
    id: id || code || name,
    code: code || id || name,
    name: name || code || id,
    raw: record,
  }
}

function getLookupCandidates(option: CrmLookupOption): string[] {
  const rawFields = [
    option.id,
    option.code,
    option.name,
    getStringField(option.raw, ["slug", "title", "label", "display_name", "description", "vehicle_name"]),
  ].filter((value) => value.length > 0)

  return Array.from(new Set(rawFields.flatMap((value) => {
    const normalized = normalizeLookupValue(value)
    const compact = normalizeLookupCompact(value)
    return [normalized, compact].filter((item) => item.length > 0)
  })))
}

function getLookupCacheKey(partnerKey: string, endpoint: string): string {
  return `${partnerKey}:${endpoint}`
}

async function parseJsonSafely<T>(response: Response): Promise<T | null> {
  const text = await response.text()

  if (!text.trim()) {
    return null
  }

  try {
    return JSON.parse(text) as T
  } catch {
    return null
  }
}

async function fetchLookupOptions(endpoint: string, partner?: string): Promise<CrmLookupOption[]> {
  const config = getPartnerConfig(partner)
  const cacheKey = getLookupCacheKey(config.key, endpoint)
  const cached = lookupCache.get(cacheKey)

  if (cached && cached.expiresAt > Date.now()) {
    return cached.items
  }

  const pending = lookupRequests.get(cacheKey)
  if (pending) {
    return pending
  }

  const requestPromise = (async () => {
    const token = await getToken(config.key)
    const response = await fetch(`${config.crmBaseUrl}${endpoint}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      const payload = await parseJsonSafely<CrmErrorResponse>(response)
      throw new CrmApiError(response.status, payload?.message || `CRM lookup failed for ${endpoint}`, payload?.errors, payload)
    }

    const data = (await response.json()) as unknown
    const items = extractArrayPayload(data)
      .map((item) => toLookupOption(item))
      .filter((item): item is CrmLookupOption => item !== null)

    if (items.length === 0) {
      throw new Error(`CRM lookup request returned no usable items for ${endpoint}.`)
    }

    lookupCache.set(cacheKey, {
      items,
      expiresAt: Date.now() + LOOKUP_CACHE_TTL_MS,
    })

    return items
  })()

  lookupRequests.set(cacheKey, requestPromise)

  try {
    return await requestPromise
  } finally {
    lookupRequests.delete(cacheKey)
  }
}

function scoreLookupMatch(input: string, option: CrmLookupOption): number {
  const normalizedInput = normalizeLookupValue(input)
  const compactInput = normalizeLookupCompact(input)
  const candidates = getLookupCandidates(option)

  let score = 0

  for (const candidate of candidates) {
    if (candidate === normalizedInput || candidate === compactInput) {
      score = Math.max(score, 100)
    } else if (candidate.startsWith(compactInput) || compactInput.startsWith(candidate)) {
      score = Math.max(score, 80)
    } else if (candidate.includes(compactInput) || compactInput.includes(candidate)) {
      score = Math.max(score, 60)
    }
  }

  return score
}

function findBestLookupMatch(input: string, options: CrmLookupOption[]): CrmLookupOption | null {
  let bestMatch: CrmLookupOption | null = null
  let bestScore = 0

  for (const option of options) {
    const score = scoreLookupMatch(input, option)
    if (score > bestScore) {
      bestScore = score
      bestMatch = option
    }
  }

  return bestMatch
}

export function formatTime(time?: string): string | undefined {
  const trimmed = trimToUndefined(time)

  if (!trimmed) {
    return undefined
  }

  if (/^\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    return trimmed
  }

  if (/^\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00`
  }

  throw new Error(`Invalid time format: ${trimmed}`)
}

export async function mapServiceType(input: string, partner?: string): Promise<string> {
  const options = await fetchLookupOptions("/api/v1/bookings/event-types", partner)
  const codeOverrides: Record<string, string> = {
    "airport transfer": "airport",
    airport: "airport",
    "sporting event": "sports",
    "sporting events": "sports",
    sports: "sports",
    homecoming: "homecoming",
    birthday: "birthday",
    "birthday party": "birthday",
    "wine tour": "wine",
    wine: "wine",
    concert: "concerts",
    concerts: "concerts",
    corporate: "corporate",
    "corporate event": "corporate",
    "corporate events": "corporate",
    wedding: "wedding",
    "bachelor party": "bachelor",
    bachelor: "bachelor",
    other: "other",
  }
  const desiredCode = codeOverrides[normalizeLookupValue(input)] ?? input
  const match = options.find((option) => normalizeLookupCompact(option.code) === normalizeLookupCompact(desiredCode))
    ?? findBestLookupMatch(input, options)

  console.log("Service input:", input)
  console.log("Service desired code:", desiredCode)
  console.log("Matched service:", match)

  if (match) {
    return match.code
  }

  const airportMatch = options.find((option) => normalizeLookupCompact(option.code) === "airport")
    ?? findBestLookupMatch("airport", options)
  return airportMatch?.code || "airport"
}

export async function mapVehicle(input: string, partner?: string): Promise<string> {
  const options = await fetchLookupOptions("/api/v1/bookings/vehicles", partner)
  const codeOverrides: Record<string, string> = {
    escalade: "suv7",
    towncar: "towncar8",
    navigator: "navigator14",
    expedition: "expedition14",
    excursion: "excursion14",
    hummer: "hummer20",
    sprinter: "sprinter15",
    "party-bus-small": "partybus14",
    "party-bus-medium": "partybus22",
    "party-bus-large": "partybus30",
    "party-bus-extra": "partybus45",
  }
  const desiredCode = codeOverrides[input] ?? input
  const match = options.find((option) => normalizeLookupCompact(option.code) === normalizeLookupCompact(desiredCode))
    ?? findBestLookupMatch(input, options)

  console.log("Vehicle input:", input)
  console.log("Vehicle desired code:", desiredCode)
  console.log("Matched vehicle:", match)

  if (!match?.code) {
    throw new Error(`Unable to map vehicle_code for input "${input}"`)
  }

  return match.code
}

export async function mapTransferType(transferType: BookingFormData["transferType"], partner?: string): Promise<string> {
  const options = await fetchLookupOptions("/api/v1/bookings/transfer-types", partner)
  const codeOverrides: Record<string, string> = {
    "one-way": "oneWay",
    oneway: "oneWay",
    "round-trip": "roundTrip",
    roundtrip: "roundTrip",
  }
  const normalizedInput = normalizeLookupValue(transferType)
  const desiredCode = codeOverrides[normalizedInput] ?? transferType
  const match = options.find((option) => normalizeLookupCompact(option.code) === normalizeLookupCompact(desiredCode))
    ?? findBestLookupMatch(transferType, options)

  console.log("Transfer input:", transferType)
  console.log("Transfer desired code:", desiredCode)
  console.log("Matched transfer:", match)

  if (!match?.code) {
    throw new Error(`Unable to map transfer_type_code for input "${transferType}"`)
  }

  return match.code
}

function cleanLocationValues(values: string[]): string[] {
  return values
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
}

export function toLocationArray(value?: string | null): string[] {
  const v = value?.trim()
  return v ? [v] : []
}

function buildLocationArray(primary: string | undefined, waypoints: WaypointInput[]): string[] {
  return cleanLocationValues([
    ...toLocationArray(primary),
    ...waypoints.map((waypoint) => waypoint.value),
  ])
}

// ✅ FIX: null values bhi filter karo — CRM null fields reject karta hai one-way trips mein
function validatePayload(payload: CrmBookingPayload): CrmBookingPayload {
  const parsed = crmPayloadSchema.safeParse(payload)

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    throw new CrmApiError(400, "CRM payload validation failed", fieldErrors)
  }

  return parsed.data
}

export async function buildPayload(formData: BookingFormData, partner?: string): Promise<CrmBookingPayload> {
  console.log("FORM DATA:", formData)

  const isRoundTrip = formData.transferType === "round-trip"
  const passengerCount = Number(formData.passengers)
  if (!Number.isInteger(passengerCount) || passengerCount <= 0) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      passenger_count: ["Passenger count must be a positive integer."],
    })
  }

  const pickupTime = formatTime(formData.pickupTime)
  if (!pickupTime) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      pickup_time: ["Pickup time is required."],
    })
  }

  const returnTime = isRoundTrip ? (formatTime(formData.returnTime) ?? null) : null

  const eventServiceCode = await mapServiceType(formData.serviceType, partner)
  const vehicleCode = await mapVehicle(formData.vehicle, partner)
  const transferTypeCode = await mapTransferType(formData.transferType, partner)
  const notes = trimToUndefined(formData.notes)
  const pickupLocation = buildLocationArray(formData.pickupLocation, formData.pickupWaypoints).slice(0, 10)
  const dropoffLocation = buildLocationArray(formData.dropoffLocation, formData.dropoffWaypoints).slice(0, 10)

  if (pickupLocation.length === 0) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      pickup_location: ["Pickup location is required."],
    })
  }

  if (dropoffLocation.length === 0) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      dropoff_location: ["Dropoff location is required."],
    })
  }

  const distanceKm = (formData.distance != null && formData.distance > 0)
    ? formData.distance
    : 10

  const returnPickup = isRoundTrip
    ? buildLocationArray(formData.returnPickupLocation, formData.returnPickupWaypoints).slice(0, 10)
    : []
  const returnDropoff = isRoundTrip
    ? buildLocationArray(formData.returnDropoffLocation, formData.returnDropoffWaypoints).slice(0, 10)
    : []
  const returnDate = isRoundTrip ? (trimToUndefined(formData.returnDate) ?? null) : null
  const serviceHours = isRoundTrip && trimToUndefined(formData.serviceHours)
    ? Number(formData.serviceHours)
    : null

  const wineTourNote = eventServiceCode.toLowerCase().includes("wine") ? (notes ?? null) : null
  const weddingTourNote = eventServiceCode.toLowerCase().includes("wedding") ? (notes ?? null) : null

  if (isRoundTrip && returnPickup.length === 0) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      return_pickup: ["Return pickup location is required for round trips."],
    })
  }

  if (isRoundTrip && returnDropoff.length === 0) {
    throw new CrmApiError(400, "CRM payload validation failed", {
      return_dropoff: ["Return dropoff location is required for round trips."],
    })
  }

  const payload: CrmBookingPayload = {
    full_name: formData.name.trim(),
    email: formData.email.trim(),
    pickup_date: formData.pickupDate.trim(),
    pickup_time: pickupTime,
    passenger_count: passengerCount,
    pickup_location: pickupLocation,
    dropoff_location: dropoffLocation,
    distance: distanceKm,
    additional_notes: notes || `Phone: ${formData.phone.trim()}`,
    event_service_code: eventServiceCode,
    transfer_type_code: transferTypeCode,
    vehicle_code: vehicleCode,
    return_date: returnDate,
    return_time: returnTime,
    service_hours: serviceHours,
    return_pickup: returnPickup,
    return_dropoff: returnDropoff,
    wine_tour_note: wineTourNote,
    wedding_tour_note: weddingTourNote,
  }

  const validatedPayload = validatePayload(payload)

  console.log("Final pickup_location:", validatedPayload.pickup_location)
  console.log("Final dropoff_location:", validatedPayload.dropoff_location)
  console.log("Final distance:", validatedPayload.distance)
  console.log("FINAL PAYLOAD:", validatedPayload)
  return validatedPayload
}

async function executeCreateBooking(payload: CrmBookingPayload, partner?: string): Promise<CrmBookingResponse> {
  const config = getPartnerConfig(partner)
  const token = await getToken(config.key)

  console.log("Creating CRM booking...")
  console.log("Payload:", payload)

  const response = await fetch(`${config.crmBaseUrl}/api/v1/bookings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  })

  const responseBody = await parseJsonSafely<CrmErrorResponse | CrmBookingResponse>(response)
  console.log("CRM RESPONSE:", responseBody)

  if (!response.ok) {
    const errorPayload = getRecord(responseBody)
    const message = "CRM booking failed"
    const errors = getRecord(errorPayload?.errors) as Record<string, string[]> | undefined
    console.error("CRM booking error response:", responseBody)
    throw new CrmApiError(response.status, message, errors, responseBody)
  }

  const bookingId = (responseBody as { data?: { id?: number | string } } | null)?.data?.id

  if (!bookingId) {
    throw new Error("CRM booking response is missing id.")
  }

  return {
    id: bookingId,
    raw: responseBody,
  }
}

export async function createBooking(payload: CrmBookingPayload, partner?: string): Promise<CrmBookingResponse> {
  return executeCreateBooking(payload, partner)
}

export async function testBooking(partner?: string): Promise<CrmBookingResponse> {
  const mockBooking: BookingFormData = {
    partner,
    name: "Test User",
    email: "test@example.com",
    phone: "+1 555 123 4567",
    pickupDate: "2026-04-20",
    pickupTime: "10:30",
    passengers: "4",
    pickupLocation: "Toronto Pearson International Airport, Mississauga, ON, Canada",
    dropoffLocation: "Downtown Toronto, ON, Canada",
    pickupWaypoints: [],
    dropoffWaypoints: [],
    returnPickupWaypoints: [],
    returnDropoffWaypoints: [],
    serviceType: "Airport Transfer",
    transferType: "one-way",
    vehicle: "expedition",
    notes: "CRM integration test",
    distance: 30.5,
  }

  const payload = await buildPayload(mockBooking, partner)
  const result = await createBooking(payload, partner)
  console.log("TEST BOOKING RESULT:", result)
  return result
}

export function buildRequestQuoteLink(id: number | string, partner?: string): string {
  const config = getPartnerConfig(partner)
  return `${config.requestQuoteBaseUrl}/bookings/request-quote/${id}?source=partner`
}
