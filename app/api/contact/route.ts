import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendMail } from '@/lib/emails/mailer'
import { contactUserEmail, contactAdminEmail } from '@/lib/emails/templates'

// ─── Zod schema ──────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name:    z.string().min(2, 'Name must be at least 2 characters').max(50),
  email:   z.string().email('Please enter a valid email address').max(100),
  phone:   z.string().min(7, 'Please enter a valid phone number').max(20),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
  captcha: z.coerce.number().min(1, 'Please solve the captcha').max(20),
})

// ─── Handler ─────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const fieldErrors: Record<string, string[]> = {}
      parsed.error.issues.forEach(issue => {
        const key = String(issue.path[0])
        if (!fieldErrors[key]) fieldErrors[key] = []
        fieldErrors[key].push(issue.message)
      })
      return NextResponse.json(
        { success: false, message: 'Validation failed.', errors: fieldErrors },
        { status: 422 },
      )
    }

    const data = parsed.data

    const userTemplate  = contactUserEmail(data)
    const adminTemplate = contactAdminEmail(data)

    await Promise.all([
      sendMail({
        to:      data.email,
        subject: userTemplate.subject,
        html:    userTemplate.html,
        replyTo: process.env.SMTP_USER,
      }),
      sendMail({
        to:      process.env.ADMIN_EMAIL!,
        subject: adminTemplate.subject,
        html:    adminTemplate.html,
        replyTo: data.email,
        bcc: ['wxperts.co@gmail.com', 'contact@wxperts.co'],
      }),
    ])

    return NextResponse.json(
      { success: true, message: "Thanks for reaching out! We'll get back to you within 24 hours." },
      { status: 200 },
    )
  } catch (err) {
    console.error('[/api/contact] error:', err)
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again or call us at (905) 966-9619.' },
      { status: 500 },
    )
  }
}