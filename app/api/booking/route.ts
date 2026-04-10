import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

import { CrmApiError, buildPayload, buildRequestQuoteLink, createBooking, getPartnerConfig, type BookingFormData } from "@/lib/crm"
import { sendAdminEmail, sendUserEmail } from "@/lib/email"

export const runtime = "nodejs"

const waypointSchema = z.object({
  id: z.string(),
  value: z.string().min(5).max(200),
})

const bookingSchema = z.object({
  partner: z.string().min(1).optional(),
  name: z.string().min(2).max(50).regex(/^[a-zA-Z\s'-]+$/),
  email: z.string().email().min(5).max(100),
  phone: z.string().min(10).max(15).regex(/^[\d\s\-+()]+$/),
  vehicle: z.string().min(1),
  transferType: z.enum(["one-way", "round-trip"]),
  pickupDate: z.string().min(1),
  pickupTime: z.string().min(1),
  pickupLocation: z.string().min(5).max(200),
  dropoffLocation: z.string().min(5).max(200),
  pickupWaypoints: z.array(waypointSchema).max(10),
  dropoffWaypoints: z.array(waypointSchema).max(10),
  passengers: z.string().min(1),
  serviceType: z.string().min(1),
  notes: z.string().max(500).optional(),
  returnDate: z.string().optional(),
  returnTime: z.string().optional(),
  serviceHours: z.string().optional(),
  returnPickupLocation: z.string().optional(),
  returnDropoffLocation: z.string().optional(),
  returnPickupWaypoints: z.array(waypointSchema).max(10),
  returnDropoffWaypoints: z.array(waypointSchema).max(10),
  captcha: z.number().optional(),
  // Real distance in km calculated by Google Maps route preview on the frontend.
  // Passed through so the CRM receives an accurate value instead of a hardcoded placeholder.
  distance: z.number().min(0).optional(),
}).superRefine((data, ctx) => {
  if (data.transferType === "round-trip") {
    if (!data.returnDate) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDate"],
        message: "Return date is required for round trips.",
      })
    }

    if (!data.returnTime) {
      ctx.addIssue({
        code: "custom",
        path: ["returnTime"],
        message: "Return time is required for round trips.",
      })
    }

    if (!data.serviceHours) {
      ctx.addIssue({
        code: "custom",
        path: ["serviceHours"],
        message: "Service hours are required for round trips.",
      })
    }

    if (!data.returnPickupLocation) {
      ctx.addIssue({
        code: "custom",
        path: ["returnPickupLocation"],
        message: "Return pickup location is required for round trips.",
      })
    }

    if (!data.returnDropoffLocation) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDropoffLocation"],
        message: "Return dropoff location is required for round trips.",
      })
    }
  }
})

function toFieldErrors(error: z.ZodError): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    }),
  ])
}

export async function POST(request: NextRequest) {
  try {
    console.log("[Booking API] Incoming booking request")
    const rawBody = (await request.json()) as unknown
    const parsed = bookingSchema.safeParse(rawBody)

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: toFieldErrors(parsed.error) },
        { status: 400 },
      )
    }

    console.log("ENV:", {
      base: process.env.CRM_BASE_URL,
      id: process.env.CRM_CLIENT_ID,
      secret: process.env.CRM_CLIENT_SECRET ? "OK" : "MISSING",
    })

    if (!process.env.CRM_BASE_URL || !process.env.CRM_CLIENT_ID || !process.env.CRM_CLIENT_SECRET) {
      throw new Error("Missing CRM environment variables")
    }

    const formData: BookingFormData = parsed.data
    const partner = getPartnerConfig(formData.partner)
    console.log("[Booking API] Partner config resolved:", {
      key: partner.key,
      baseUrl: partner.crmBaseUrl,
      adminEmail: partner.adminEmail,
    })
    const payload = await buildPayload(formData, partner.key)
    const crmBooking = await createBooking(payload, partner.key)
    console.log("[Booking API] CRM booking created:", crmBooking)
    const requestQuoteLink = buildRequestQuoteLink(crmBooking.id, partner.key)

    const emailWarnings: string[] = []

    try {
      await withTimeout(sendAdminEmail({
        booking: formData,
        link: requestQuoteLink,
        bookingId: crmBooking.id,
        partner,
      }), 8_000, "Admin email")
    } catch (error) {
      emailWarnings.push("Failed to send admin email.")
      console.error("[Booking API] Email error:", error)
    }

    try {
      await withTimeout(sendUserEmail({
        formData,
        bookingId: crmBooking.id,
        partner,
      }), 8_000, "User email")
    } catch (error) {
      emailWarnings.push("Failed to send user email.")
      console.error("[Booking API] Email error:", error)
    }

    return NextResponse.json({
      success: true,
      id: crmBooking.id,
      message: emailWarnings.length > 0
        ? "Booking submitted successfully, but confirmation email could not be sent yet."
        : "Booking submitted successfully",
      warnings: emailWarnings,
    })
  } catch (error) {
    console.error("[Booking API Error]", error)

    if (error instanceof CrmApiError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message || "CRM booking failed",
          errors: error.errors ?? {},
          error: error.message,
        },
        { status: error.status >= 400 && error.status < 600 ? error.status : 500 },
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit booking",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
