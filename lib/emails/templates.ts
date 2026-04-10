// ─────────────────────────────────────────────
//  Email Templates – Toronto Limousines Rental
// ─────────────────────────────────────────────

const BRAND_COLOR = '#facc15'   // yellow-400
const DARK_BG    = '#0a0a0a'
const CARD_BG    = '#111111'
const BORDER     = '#1f1f1f'
const TEXT_MAIN  = '#f5f5f5'
const TEXT_MUTED = '#a3a3a3'

const baseWrapper = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Toronto Limousines Rental</title>
  <!--[if mso]>
  <noscript>
    <xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
  </noscript>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:${DARK_BG};font-family:'Segoe UI',Arial,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%"
    style="background-color:${DARK_BG};padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600"
          style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%"
                style="background:${CARD_BG};border-radius:12px 12px 0 0;
                       border-top:4px solid ${BRAND_COLOR};padding:28px 40px;">
                <tr>
                  <td align="center">
                    <p style="margin:0 0 4px;font-size:22px;font-weight:700;
                               color:${BRAND_COLOR};letter-spacing:1px;">
                      🚗 Toronto Limousines Rental
                    </p>
                    <p style="margin:0;font-size:12px;color:${TEXT_MUTED};
                               letter-spacing:2px;text-transform:uppercase;">
                      Luxury Transportation Services
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:${CARD_BG};border-radius:0 0 12px 12px;
                       border:1px solid ${BORDER};padding:0 40px 40px;">
              ${content}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:24px;">
              <p style="margin:0 0 4px;font-size:12px;color:${TEXT_MUTED};">
                © ${new Date().getFullYear()} Toronto Limousines Rental · Georgetown, Ontario
              </p>
              <p style="margin:0;font-size:12px;color:${TEXT_MUTED};">
                📞 (905) 966-9619 &nbsp;·&nbsp;
                ✉️ <a href="mailto:vistalimos@gmail.com"
                  style="color:${TEXT_MUTED};text-decoration:none;">vistalimos@gmail.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`

const sectionTitle = (title: string) => `
  <tr>
    <td style="padding-top:28px;padding-bottom:8px;">
      <p style="margin:0;font-size:11px;font-weight:600;color:${BRAND_COLOR};
                 letter-spacing:2px;text-transform:uppercase;border-bottom:1px solid ${BORDER};
                 padding-bottom:8px;">${title}</p>
    </td>
  </tr>
`

const row = (label: string, value: string | undefined | null, highlight = false) =>
  value
    ? `
  <tr>
    <td style="padding:6px 0;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <td width="42%" style="font-size:13px;color:${TEXT_MUTED};vertical-align:top;">
            ${label}
          </td>
          <td style="font-size:13px;color:${highlight ? BRAND_COLOR : TEXT_MAIN};
                     font-weight:${highlight ? '600' : '400'};vertical-align:top;">
            ${value}
          </td>
        </tr>
      </table>
    </td>
  </tr>`
    : ''

const notesBlock = (notes: string) => `
  <tr>
    <td style="padding-top:8px;">
      <div style="background:#1a1a1a;border-radius:8px;padding:14px 16px;
                  border-left:3px solid ${BRAND_COLOR};">
        <p style="margin:0;font-size:13px;color:${TEXT_MAIN};line-height:1.6;">${notes}</p>
      </div>
    </td>
  </tr>
`

const badge = (text: string) =>
  `<span style="display:inline-block;background:${BRAND_COLOR};color:#000;
                font-size:11px;font-weight:700;letter-spacing:1px;
                text-transform:uppercase;border-radius:4px;padding:2px 8px;">
    ${text}
  </span>`

// ─── Vehicle lookup ───────────────────────────────────────────────────────────
const VEHICLE_NAMES: Record<string, string> = {
  escalade:           'Cadillac Escalade SUV (7 pax)',
  towncar:            'Lincoln Stretched Towncar (8 pax)',
  navigator:          'Lincoln Navigator Limo (14 pax)',
  expedition:         'Ford Expedition Limo (14 pax)',
  'party-bus-small':  'Party Bus 12-14',
  sprinter:           'Sprinter Van (14 pax)',
  hummer:             'Hummer H2 Limo (20 pax)',
  'party-bus-medium': 'Party Bus (20 pax)',
  'party-bus-large':  'Party Bus (30 pax)',
  'party-bus-extra':  'Party Bus (45-50 pax)',
}


// ─────────────────────────────────────────────────────────────────────────────
//  BOOKING TEMPLATES
// ─────────────────────────────────────────────────────────────────────────────

export interface BookingData {
  name: string
  email: string
  phone: string
  vehicle: string
  transferType: 'one-way' | 'round-trip'
  pickupDate: string
  pickupTime: string
  pickupLocation: string
  dropoffLocation: string
  pickupWaypoints: Array<{ id: string; value: string }>
  dropoffWaypoints: Array<{ id: string; value: string }>
  passengers: string
  serviceType: string
  notes?: string
  returnDate?: string
  returnTime?: string
  serviceHours?: string
  returnPickupLocation?: string
  returnDropoffLocation?: string
  returnPickupWaypoints: Array<{ id: string; value: string }>
  returnDropoffWaypoints: Array<{ id: string; value: string }>
}

/** Confirmation sent to the customer */
export const bookingUserEmail = (data: BookingData) => {
  const vehicleName = VEHICLE_NAMES[data.vehicle] ?? data.vehicle
  const isRoundTrip  = data.transferType === 'round-trip'

  const waypointList = (wps: Array<{ value: string }>) =>
    wps.length ? wps.map((w, i) => `Stop ${i + 1}: ${w.value}`).join('<br/>') : null

  const body = `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">

      <!-- Greeting -->
      <tr>
        <td style="padding-top:32px;padding-bottom:4px;">
          <p style="margin:0;font-size:24px;font-weight:700;color:${TEXT_MAIN};">
            Booking Received! 🎉
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding-bottom:8px;">
          <p style="margin:0;font-size:14px;color:${TEXT_MUTED};line-height:1.6;">
            Hi <strong style="color:${TEXT_MAIN};">${data.name}</strong>, thank you for choosing
            Toronto Limousines Rental. We've received your booking request and our team
            will confirm it within <strong style="color:${BRAND_COLOR};">24 hours</strong>.
          </p>
        </td>
      </tr>

      ${sectionTitle('Your Details')}
      ${row('Name', data.name)}
      ${row('Email', data.email)}
      ${row('Phone', data.phone)}

      ${sectionTitle('Trip Details')}
      ${row('Transfer Type', badge(isRoundTrip ? 'Round Trip' : 'One Way'))}
      ${row('Service Type', data.serviceType)}
      ${row('Vehicle', vehicleName, true)}
      ${row('Passengers', data.passengers)}

      ${sectionTitle('Outbound Journey')}
      ${row('Date', data.pickupDate)}
      ${row('Time', data.pickupTime)}
      ${row('Pickup', data.pickupLocation)}
      ${waypointList(data.pickupWaypoints) ? row('Pickup Stops', waypointList(data.pickupWaypoints)!) : ''}
      ${row('Dropoff', data.dropoffLocation)}
      ${waypointList(data.dropoffWaypoints) ? row('Dropoff Stops', waypointList(data.dropoffWaypoints)!) : ''}

      ${isRoundTrip ? sectionTitle('Return Journey') : ''}
      ${isRoundTrip ? row('Return Date', data.returnDate) : ''}
      ${isRoundTrip ? row('Return Time', data.returnTime) : ''}
      ${isRoundTrip ? row('Service Hours', data.serviceHours ? `${data.serviceHours} hrs` : undefined) : ''}
      ${isRoundTrip ? row('Return Pickup', data.returnPickupLocation) : ''}
      ${isRoundTrip && waypointList(data.returnPickupWaypoints)
          ? row('Return Pickup Stops', waypointList(data.returnPickupWaypoints)!)
          : ''}
      ${isRoundTrip ? row('Return Dropoff', data.returnDropoffLocation) : ''}
      ${isRoundTrip && waypointList(data.returnDropoffWaypoints)
          ? row('Return Dropoff Stops', waypointList(data.returnDropoffWaypoints)!)
          : ''}

      ${data.notes ? sectionTitle('Additional Notes') : ''}
      ${data.notes ? notesBlock(data.notes) : ''}

      <!-- CTA -->
      <tr>
        <td style="padding-top:32px;">
          <div style="background:#1a1a1a;border-radius:10px;padding:20px;text-align:center;
                      border:1px solid ${BORDER};">
            <p style="margin:0 0 8px;font-size:14px;color:${TEXT_MUTED};">
              Questions? Reach us anytime:
            </p>
            <p style="margin:0;font-size:16px;font-weight:600;color:${BRAND_COLOR};">
              📞 (905) 966-9619
            </p>
          </div>
        </td>
      </tr>

    </table>
  `

  return {
    subject: `Booking Confirmation – Toronto Limousines Rental`,
    html: baseWrapper(body),
  }
}

/** Notification sent to admin */
export const bookingAdminEmail = (data: BookingData) => {
  const vehicleName = VEHICLE_NAMES[data.vehicle] ?? data.vehicle
  const isRoundTrip  = data.transferType === 'round-trip'

  const waypointList = (wps: Array<{ value: string }>) =>
    wps.length ? wps.map((w, i) => `Stop ${i + 1}: ${w.value}`).join('<br/>') : null

  const body = `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">

      <tr>
        <td style="padding-top:32px;padding-bottom:4px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:${TEXT_MAIN};">
            🚨 New Booking Request
          </p>
          <p style="margin:4px 0 0;font-size:13px;color:${TEXT_MUTED};">
            Submitted: ${new Date().toLocaleString('en-CA', { timeZone: 'America/Toronto' })} ET
          </p>
        </td>
      </tr>

      ${sectionTitle('Customer Info')}
      ${row('Name', data.name, true)}
      ${row('Email', `<a href="mailto:${data.email}" style="color:${BRAND_COLOR};text-decoration:none;">${data.email}</a>`)}
      ${row('Phone', `<a href="tel:${data.phone}" style="color:${BRAND_COLOR};text-decoration:none;">${data.phone}</a>`)}

      ${sectionTitle('Booking Summary')}
      ${row('Transfer Type', badge(isRoundTrip ? 'Round Trip' : 'One Way'))}
      ${row('Service Type', data.serviceType)}
      ${row('Vehicle', vehicleName, true)}
      ${row('Passengers', data.passengers)}

      ${sectionTitle('Outbound Journey')}
      ${row('Date', data.pickupDate)}
      ${row('Time', data.pickupTime)}
      ${row('Pickup', data.pickupLocation)}
      ${waypointList(data.pickupWaypoints) ? row('Pickup Stops', waypointList(data.pickupWaypoints)!) : ''}
      ${row('Dropoff', data.dropoffLocation)}
      ${waypointList(data.dropoffWaypoints) ? row('Dropoff Stops', waypointList(data.dropoffWaypoints)!) : ''}

      ${isRoundTrip ? sectionTitle('Return Journey') : ''}
      ${isRoundTrip ? row('Return Date', data.returnDate) : ''}
      ${isRoundTrip ? row('Return Time', data.returnTime) : ''}
      ${isRoundTrip ? row('Service Hours', data.serviceHours ? `${data.serviceHours} hrs` : undefined) : ''}
      ${isRoundTrip ? row('Return Pickup', data.returnPickupLocation) : ''}
      ${isRoundTrip && waypointList(data.returnPickupWaypoints)
          ? row('Return Pickup Stops', waypointList(data.returnPickupWaypoints)!)
          : ''}
      ${isRoundTrip ? row('Return Dropoff', data.returnDropoffLocation) : ''}
      ${isRoundTrip && waypointList(data.returnDropoffWaypoints)
          ? row('Return Dropoff Stops', waypointList(data.returnDropoffWaypoints)!)
          : ''}

      ${data.notes ? sectionTitle('Customer Notes') : ''}
      ${data.notes ? notesBlock(data.notes) : ''}

    </table>
  `

  return {
    subject: `[New Booking] ${data.name} – ${data.serviceType} – ${data.pickupDate}`,
    html: baseWrapper(body),
  }
}


// ─────────────────────────────────────────────────────────────────────────────
//  CONTACT TEMPLATES
// ─────────────────────────────────────────────────────────────────────────────

export interface ContactData {
  name: string
  email: string
  phone: string
  message: string
}

/** Confirmation sent to the contact form submitter */
export const contactUserEmail = (data: ContactData) => {
  const body = `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">

      <tr>
        <td style="padding-top:32px;padding-bottom:4px;">
          <p style="margin:0;font-size:24px;font-weight:700;color:${TEXT_MAIN};">
            Message Received! ✉️
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding-bottom:8px;">
          <p style="margin:0;font-size:14px;color:${TEXT_MUTED};line-height:1.6;">
            Hi <strong style="color:${TEXT_MAIN};">${data.name}</strong>, thanks for reaching out!
            We've received your message and will respond within
            <strong style="color:${BRAND_COLOR};">24 hours</strong>.
          </p>
        </td>
      </tr>

      ${sectionTitle('Your Message')}
      ${notesBlock(data.message)}

      ${sectionTitle('Your Contact Details')}
      ${row('Name', data.name)}
      ${row('Email', data.email)}
      ${row('Phone', data.phone)}

      <tr>
        <td style="padding-top:32px;">
          <div style="background:#1a1a1a;border-radius:10px;padding:20px;text-align:center;
                      border:1px solid ${BORDER};">
            <p style="margin:0 0 8px;font-size:14px;color:${TEXT_MUTED};">
              Need an immediate response?
            </p>
            <p style="margin:0;font-size:16px;font-weight:600;color:${BRAND_COLOR};">
              📞 (905) 966-9619
            </p>
          </div>
        </td>
      </tr>

    </table>
  `

  return {
    subject: `We received your message – Toronto Limousines Rental`,
    html: baseWrapper(body),
  }
}

/** Notification sent to admin */
export const contactAdminEmail = (data: ContactData) => {
  const body = `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">

      <tr>
        <td style="padding-top:32px;padding-bottom:4px;">
          <p style="margin:0;font-size:22px;font-weight:700;color:${TEXT_MAIN};">
            📬 New Contact Form Submission
          </p>
          <p style="margin:4px 0 0;font-size:13px;color:${TEXT_MUTED};">
            Submitted: ${new Date().toLocaleString('en-CA', { timeZone: 'America/Toronto' })} ET
          </p>
        </td>
      </tr>

      ${sectionTitle('Sender Details')}
      ${row('Name', data.name, true)}
      ${row('Email', `<a href="mailto:${data.email}" style="color:${BRAND_COLOR};text-decoration:none;">${data.email}</a>`)}
      ${row('Phone', `<a href="tel:${data.phone}" style="color:${BRAND_COLOR};text-decoration:none;">${data.phone}</a>`)}

      ${sectionTitle('Message')}
      ${notesBlock(data.message)}

    </table>
  `

  return {
    subject: `[New Contact] ${data.name} – Toronto Limousines Rental`,
    html: baseWrapper(body),
  }
}