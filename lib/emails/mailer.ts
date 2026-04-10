import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT) || 587,
  secure: false,           // STARTTLS on 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false,   // allow self-signed certs on cPanel hosts
  },
})


interface SendMailOptions {
  to: string
  subject: string
  html: string
  replyTo?: string
  bcc?: string | string[]
}

export async function sendMail({ to, subject, html, replyTo, bcc }: SendMailOptions) {
  return transporter.sendMail({
    from: `"Toronto Limousines Rental" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
    ...(bcc ? { bcc } : {}),
  })
}