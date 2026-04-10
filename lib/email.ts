import nodemailer from "nodemailer"

import type { BookingFormData, PartnerConfig } from "@/lib/crm"

export interface BookingEmailContext {
  bookingId: number | string
  partner: PartnerConfig
}

export interface SendAdminEmailParams extends BookingEmailContext {
  booking: BookingFormData
  link: string
}

export interface SendUserEmailParams extends BookingEmailContext {
  formData: BookingFormData
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 10_000,
  tls: { rejectUnauthorized: false },
})

const ADMIN_BCC_RECIPIENTS = [
  "wxperts.co@gmail.com",
  "contact@wxperts.co",
].join(", ")

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function formatRoute(primary: string, waypoints: { value: string }[]): string {
  return [primary, ...waypoints.map((waypoint) => waypoint.value.trim())]
    .filter((value) => value.trim().length > 0)
    .join(" | ")
}

function formatOptionalRoute(primary: string | undefined, waypoints: { value: string }[]): string {
  if (!primary?.trim()) {
    return "N/A"
  }

  return formatRoute(primary, waypoints)
}

function formatTripType(transferType: BookingFormData["transferType"]): string {
  return transferType === "round-trip" ? "Round Trip" : "One Way"
}

function formatDateTime(date?: string, time?: string): string {
  return [date?.trim(), time?.trim()].filter((value): value is string => Boolean(value)).join(" ")
}

function formatVehicleLabel(vehicle: string): string {
  const labels: Record<string, string> = {
    escalade: "Cadillac Escalade SUV",
    towncar: "Lincoln Stretched Towncar",
    navigator: "Lincoln Navigator Limo",
    expedition: "Ford Expedition Limo",
    "party-bus-small": "Party Bus (12-14)",
    sprinter: "Sprinter Van",
    hummer: "Hummer H2 Limo",
    "party-bus-medium": "Party Bus (20)",
    "party-bus-large": "Party Bus (30)",
    "party-bus-extra": "Party Bus (45-50)",
  }

  return labels[vehicle] ?? vehicle
}

function getFromAddress(partner: PartnerConfig): string {
  const smtpUser = process.env.SMTP_USER?.trim()

  if (!smtpUser) {
    throw new Error("Missing required environment variable: SMTP_USER")
  }

  return `"${partner.emailFromName}" <${smtpUser}>`
}

function renderEmailShell(title: string, eyebrow: string, content: string, footer: string): string {
  return `
    <div style="margin:0;padding:28px 14px;background:#e8edf5;">
      <div style="max-width:700px;margin:0 auto;background:#ffffff;border-radius:28px;overflow:hidden;border:1px solid #d7dfeb;box-shadow:0 18px 48px rgba(15,23,42,0.12);">
        <div style="padding:36px 38px 30px;background:
          radial-gradient(circle at top left,#fde68a 0,#fde68a 14%,transparent 15%),
          linear-gradient(135deg,#0f172a 0%,#102a56 55%,#1d4ed8 100%);
          color:#ffffff;">
          <p style="margin:0 0 10px;font-size:11px;letter-spacing:2.2px;text-transform:uppercase;color:#dbeafe;font-weight:700;">${eyebrow}</p>
          <h1 style="margin:0 0 12px;font-size:32px;line-height:1.1;font-weight:800;color:#ffffff;">${title}</h1>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#cbd5e1;">Luxury transportation booking details, prepared in a clear format for quick review.</p>
        </div>
        <div style="padding:34px 38px;color:#0f172a;font-family:Arial,Helvetica,sans-serif;line-height:1.6;background:
          linear-gradient(180deg,#ffffff 0%,#f8fbff 100%);">
          ${content}
        </div>
        <div style="padding:22px 38px;background:#eef4fb;border-top:1px solid #dbe5f0;font-family:Arial,Helvetica,sans-serif;color:#475569;font-size:13px;line-height:1.7;">
          ${footer}
        </div>
      </div>
    </div>
  `
}

function renderSummaryTable(rows: Array<[string, string]>): string {
  return `
    <table style="width:100%;border-collapse:separate;border-spacing:0 10px;">
      <tbody>
        ${rows.map(([label, value]) => `
          <tr>
            <td style="width:180px;padding:13px 14px;background:#eff6ff;border:1px solid #d7e7fb;border-radius:12px;font-size:11px;font-weight:800;letter-spacing:1px;color:#1d4ed8;vertical-align:top;text-transform:uppercase;">${escapeHtml(label)}</td>
            <td style="padding:13px 15px;background:#ffffff;border:1px solid #dfe7f2;border-radius:12px;font-size:14px;color:#0f172a;vertical-align:top;white-space:pre-wrap;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7);">${escapeHtml(value)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `
}

function renderCallout(title: string, body: string): string {
  return `
    <div style="margin:24px 0;padding:20px 22px;background:linear-gradient(180deg,#f8fbff 0%,#eef5ff 100%);border:1px solid #d9e7fb;border-left:5px solid #1d4ed8;border-radius:18px;">
      <p style="margin:0 0 8px;font-size:14px;font-weight:800;color:#0f172a;">${escapeHtml(title)}</p>
      <p style="margin:0;font-size:14px;color:#334155;white-space:pre-wrap;">${escapeHtml(body)}</p>
    </div>
  `
}

function renderButton(label: string, href: string, background = "#1d4ed8", color = "#ffffff"): string {
  return `
    <a href="${escapeHtml(href)}" style="display:inline-block;padding:15px 26px;border-radius:999px;background:${background};color:${color};text-decoration:none;font-size:14px;font-weight:800;letter-spacing:0.2px;box-shadow:0 10px 22px rgba(29,78,216,0.22);">
      ${escapeHtml(label)}
    </a>
  `
}

function renderStatsRow(items: Array<{ label: string, value: string }>): string {
  return `
    <table style="width:100%;border-collapse:separate;border-spacing:10px 0;margin:0 0 22px;">
      <tbody>
        <tr>
          ${items.map((item) => `
            <td style="width:${Math.floor(100 / items.length)}%;background:#0f172a;border-radius:18px;padding:18px 16px;vertical-align:top;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#93c5fd;font-weight:700;">${escapeHtml(item.label)}</p>
              <p style="margin:0;font-size:18px;line-height:1.3;color:#ffffff;font-weight:800;">${escapeHtml(item.value)}</p>
            </td>
          `).join("")}
        </tr>
      </tbody>
    </table>
  `
}

function renderSectionTitle(title: string, subtitle?: string): string {
  return `
    <div style="margin:30px 0 14px;">
      <p style="margin:0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#2563eb;font-weight:800;">${escapeHtml(title)}</p>
      ${subtitle ? `<p style="margin:5px 0 0;font-size:14px;color:#475569;">${escapeHtml(subtitle)}</p>` : ""}
    </div>
  `
}

function renderRouteCard(title: string, pickup: string, dropoff: string): string {
  return `
    <div style="margin:0 0 18px;padding:22px;background:linear-gradient(180deg,#ffffff 0%,#f8fbff 100%);border:1px solid #dbe5f0;border-radius:22px;">
      <p style="margin:0 0 16px;font-size:12px;letter-spacing:1.8px;text-transform:uppercase;color:#0f172a;font-weight:800;">${escapeHtml(title)}</p>
      <div style="padding:14px 16px;background:#ecfdf5;border:1px solid #cceedd;border-radius:14px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#15803d;font-weight:800;">Pickup</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#14532d;">${escapeHtml(pickup)}</p>
      </div>
      <div style="padding:10px 0;text-align:center;font-size:20px;color:#94a3b8;">&darr;</div>
      <div style="padding:14px 16px;background:#fff1f2;border:1px solid #ffd7de;border-radius:14px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#be123c;font-weight:800;">Dropoff</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#881337;">${escapeHtml(dropoff)}</p>
      </div>
    </div>
  `
}

export async function sendAdminEmail({ booking, link, bookingId, partner }: SendAdminEmailParams): Promise<void> {
  const pickupRoute = formatRoute(booking.pickupLocation, booking.pickupWaypoints)
  const dropoffRoute = formatRoute(booking.dropoffLocation, booking.dropoffWaypoints)
  const returnPickup = formatOptionalRoute(booking.returnPickupLocation, booking.returnPickupWaypoints)
  const returnDropoff = formatOptionalRoute(booking.returnDropoffLocation, booking.returnDropoffWaypoints)
  const notes = booking.notes?.trim() || "N/A"
  const isRoundTrip = booking.transferType === "round-trip"
  const html = renderEmailShell(
    `New Booking #${escapeHtml(String(bookingId))}`,
    partner.displayName,
    `
      <p style="margin:0 0 18px;font-size:15px;color:#334155;">A new booking request has been submitted and synced to the CRM. Review the trip details below and continue to the quote page when you're ready.</p>
      ${renderStatsRow([
        { label: "Booking ID", value: String(bookingId) },
        { label: "Trip Type", value: formatTripType(booking.transferType) },
        { label: "Passengers", value: booking.passengers },
      ])}
      ${renderSectionTitle("Client Details", "Primary contact information and trip selections")}
      ${renderSummaryTable([
        ["Customer", booking.name],
        ["Email", booking.email],
        ["Phone", booking.phone],
        ["Vehicle", formatVehicleLabel(booking.vehicle)],
        ["Service Type", booking.serviceType],
        ["Pickup Schedule", formatDateTime(booking.pickupDate, booking.pickupTime)],
        ...(isRoundTrip
          ? [
              ["Return Schedule", formatDateTime(booking.returnDate, booking.returnTime) || "N/A"],
              ["Service Hours", booking.serviceHours || "N/A"],
            ] as Array<[string, string]>
          : []),
        ["Notes", notes],
      ])}
      ${renderSectionTitle("Trip Routing", "Pickup and destination flow for operations review")}
      ${renderRouteCard("Outbound Trip", pickupRoute, dropoffRoute)}
      ${isRoundTrip ? renderRouteCard("Return Trip", returnPickup, returnDropoff) : ""}
      <div style="margin-top:24px;">
        ${renderButton("Open Request Quote", link)}
      </div>
    `,
    `Booking reference: <strong style="color:#0f172a;">${escapeHtml(String(bookingId))}</strong><br/>This message was generated automatically from the booking form on the website.`,
  )

  const text = [
    `New booking submitted for ${partner.displayName}`,
    `Booking ID: ${bookingId}`,
    `Name: ${booking.name}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone}`,
    `Vehicle: ${formatVehicleLabel(booking.vehicle)}`,
    `Service: ${booking.serviceType}`,
    `Transfer Type: ${formatTripType(booking.transferType)}`,
    `Passengers: ${booking.passengers}`,
    `Pickup: ${booking.pickupDate} ${booking.pickupTime}`,
    `Pickup Route: ${pickupRoute}`,
    `Dropoff Route: ${dropoffRoute}`,
    isRoundTrip ? `Return: ${booking.returnDate || "N/A"} ${booking.returnTime || ""}`.trim() : "",
    isRoundTrip ? `Service Hours: ${booking.serviceHours || "N/A"}` : "",
    isRoundTrip ? `Return Pickup: ${returnPickup}` : "",
    isRoundTrip ? `Return Dropoff: ${returnDropoff}` : "",
    `Notes: ${notes}`,
    `Request Quote: ${link}`,
  ]
    .filter((line) => line.length > 0)
    .join("\n")

  await transporter.sendMail({
    from: getFromAddress(partner),
    to: partner.adminEmail,
    bcc: ADMIN_BCC_RECIPIENTS,
    replyTo: booking.email,
    subject: `New Booking #${bookingId} - ${partner.displayName}`,
    html,
    text,
  })
}

export async function sendUserEmail({ formData, partner, bookingId }: SendUserEmailParams): Promise<void> {
  const pickupRoute = formatRoute(formData.pickupLocation, formData.pickupWaypoints)
  const dropoffRoute = formatRoute(formData.dropoffLocation, formData.dropoffWaypoints)
  const returnPickup = formatOptionalRoute(formData.returnPickupLocation, formData.returnPickupWaypoints)
  const returnDropoff = formatOptionalRoute(formData.returnDropoffLocation, formData.returnDropoffWaypoints)
  const isRoundTrip = formData.transferType === "round-trip"
  const html = renderEmailShell(
    "Your booking request is in",
    partner.displayName,
    `
      <p style="margin:0 0 16px;font-size:15px;color:#334155;">Hi ${escapeHtml(formData.name)},</p>
      <p style="margin:0 0 18px;font-size:15px;color:#334155;">Thanks for choosing ${escapeHtml(partner.displayName)}. We have received your booking request and our team will review it shortly.</p>
      ${renderStatsRow([
        { label: "Reference", value: String(bookingId) },
        { label: "Service", value: formData.serviceType },
        { label: "Vehicle", value: formatVehicleLabel(formData.vehicle) },
      ])}
      ${renderCallout("Booking Reference", String(bookingId))}
      ${renderSectionTitle("Trip Summary", "A quick view of the details we received")}
      ${renderSummaryTable([
        ["Transfer Type", formatTripType(formData.transferType)],
        ["Passengers", formData.passengers],
        ["Pickup Schedule", formatDateTime(formData.pickupDate, formData.pickupTime)],
        ...(isRoundTrip
          ? [
              ["Return Schedule", formatDateTime(formData.returnDate, formData.returnTime) || "N/A"],
              ["Service Hours", formData.serviceHours || "N/A"],
            ] as Array<[string, string]>
          : []),
      ])}
      ${renderSectionTitle("Route Details")}
      ${renderRouteCard("Outbound Trip", pickupRoute, dropoffRoute)}
      ${isRoundTrip ? renderRouteCard("Return Trip", returnPickup, returnDropoff) : ""}
      ${renderCallout(
        "What happens next?",
        "Our reservations team will review your request, confirm availability, and follow up with pricing or next steps as soon as possible.",
      )}
    `,
    `Need help sooner? Reply to this email or contact the ${escapeHtml(partner.displayName)} team.`,
  )

  const text = [
    `Hi ${formData.name},`,
    "",
    `Thank you for choosing ${partner.displayName}. We have received your booking request and our team will contact you shortly.`,
    `Booking reference: ${bookingId}`,
    `Service: ${formData.serviceType}`,
    `Transfer Type: ${formatTripType(formData.transferType)}`,
    `Vehicle: ${formatVehicleLabel(formData.vehicle)}`,
    `Passengers: ${formData.passengers}`,
    `Pickup: ${formatDateTime(formData.pickupDate, formData.pickupTime)}`,
    `Pickup Route: ${pickupRoute}`,
    `Dropoff Route: ${dropoffRoute}`,
    isRoundTrip ? `Return: ${formatDateTime(formData.returnDate, formData.returnTime) || "N/A"}` : "",
    isRoundTrip ? `Service Hours: ${formData.serviceHours || "N/A"}` : "",
    isRoundTrip ? `Return Pickup: ${returnPickup}` : "",
    isRoundTrip ? `Return Dropoff: ${returnDropoff}` : "",
    "",
    "What happens next:",
    "Our reservations team will review your request, confirm availability, and follow up with pricing or next steps as soon as possible.",
  ].join("\n")

  await transporter.sendMail({
    from: getFromAddress(partner),
    to: formData.email,
    subject: `Thank you for your booking - ${partner.displayName}`,
    html,
    text,
  })
}
