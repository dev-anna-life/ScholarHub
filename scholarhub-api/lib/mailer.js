const nodemailer = require('nodemailer')
const axios = require('axios')

let transporter = null

function getTransporter() {
  const user = (process.env.EMAIL_USER || 'scholarhubng1@gmail.com').trim()
  const rawPass = process.env.EMAIL_PASS || ''
  const pass = rawPass.replace(/\s+/g, '')

  if (!pass) {
    throw new Error('EMAIL_PASS environment variable is missing')
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
      tls: {
        rejectUnauthorized: false,
      },
    })
  }
  return { mailer: transporter, user }
}

async function dispatchEmail({ to, subject, html }) {
  // Prefer Resend HTTP API when RESEND_API_KEY is configured (best for Vercel serverless)
  if (process.env.RESEND_API_KEY) {
    const fromAddr = process.env.EMAIL_FROM || 'ScholarHub Security <onboarding@resend.dev>'
    const res = await axios.post(
      'https://api.resend.com/emails',
      { from: fromAddr, to: [to], subject, html },
      {
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000,
      }
    )
    return { messageId: res.data?.id || 'resend-sent' }
  }

  const { mailer, user } = getTransporter()
  return await mailer.sendMail({
    from: `"ScholarHub Security" <${user}>`,
    to,
    subject,
    html,
  })
}

async function sendVerificationEmail(toEmail, otpCode) {
  const html = `
    <div style="max-width: 500px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #FAF8F5; border: 1px solid #E2DCD0; border-radius: 18px; padding: 32px; color: #0F1E36;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="color: #0F1E36; margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">Scholar<span style="color: #D4A853;">Hub</span></h1>
        <p style="color: #64748B; font-size: 13px; font-weight: 600; margin-top: 4px;">The Academic Social Network</p>
      </div>

      <div style="background-color: #F1EDE4; border: 1px solid #E2DCD0; border-radius: 14px; padding: 24px; text-align: center; margin-bottom: 24px;">
        <p style="color: #334155; font-size: 14px; margin-top: 0; margin-bottom: 12px; font-weight: 700;">Your Security Verification Code</p>
        <div style="font-size: 34px; font-weight: 900; letter-spacing: 8px; color: #0F1E36; font-family: monospace; background: #FAF8F5; padding: 12px 22px; border-radius: 10px; display: inline-block; border: 2px solid #D4A853;">
          ${otpCode}
        </div>
        <p style="color: #64748B; font-size: 12px; margin-bottom: 0; margin-top: 12px;">This code is valid for <strong>15 minutes</strong>. Never share this code with anyone.</p>
      </div>

      <p style="color: #64748B; font-size: 13px; line-height: 1.5; margin-bottom: 20px;">
        If you did not request this verification code, you can safely ignore this email.
      </p>

      <hr style="border: 0; border-top: 1px solid #E2DCD0; margin: 24px 0;" />
      <p style="color: #94A3B8; font-size: 11px; text-align: center; margin: 0;">
        &copy; ${new Date().getFullYear()} ScholarHub. All rights reserved.
      </p>
    </div>
  `

  try {
    const info = await dispatchEmail({
      to: toEmail,
      subject: `${otpCode} is your ScholarHub Verification Code`,
      html,
    })
    console.log(`[MAILER SUCCESS] Sent verification OTP ${otpCode} to ${toEmail}: ${info.messageId}`)
    return info
  } catch (err) {
    console.error(`[MAILER ERROR] Failed to send email to ${toEmail}:`, err.response?.data || err.message)
    return { error: err.response?.data?.message || err.message }
  }
}

async function sendWelcomeEmail(toEmail, userName) {
  const name = userName || 'Scholar'

  const html = `
    <div style="max-width: 560px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #FAF8F5; border: 1px solid #E2DCD0; border-radius: 18px; padding: 34px; color: #0F1E36;">
      <div style="text-align: center; margin-bottom: 26px;">
        <h1 style="color: #0F1E36; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">Scholar<span style="color: #D4A853;">Hub</span></h1>
        <p style="color: #64748B; font-size: 13px; font-weight: 600; margin-top: 6px;">The Academic Social Network</p>
      </div>

      <div style="background-color: #0F1E36; border: 2px solid #D4A853; border-radius: 14px; padding: 24px; text-align: center; color: #FAF8F5; margin-bottom: 26px;">
        <h2 style="margin: 0 0 8px 0; font-size: 22px; font-weight: 800; color: #FAF8F5;">Welcome to ScholarHub, ${name}</h2>
        <p style="margin: 0; font-size: 14px; color: #CBD5E1; line-height: 1.5;">Your account is verified and active. You can now publish cited academic work, join campus hubs, and explore live opportunities.</p>
      </div>

      <div style="text-align: center; margin-bottom: 26px;">
        <a href="https://scholarhub-web.vercel.app/login" style="background-color: #0F1E36; color: #FFFFFF; text-decoration: none; font-weight: 800; font-size: 15px; padding: 14px 32px; border-radius: 12px; display: inline-block; border: 1px solid #D4A853;">
          Open ScholarHub
        </a>
      </div>

      <hr style="border: 0; border-top: 1px solid #E2DCD0; margin: 24px 0;" />
      <p style="color: #94A3B8; font-size: 12px; text-align: center; margin: 0;">
        &copy; ${new Date().getFullYear()} ScholarHub. All rights reserved.
      </p>
    </div>
  `

  try {
    const info = await dispatchEmail({
      to: toEmail,
      subject: `Welcome to ScholarHub, ${name}`,
      html,
    })
    console.log(`[WELCOME EMAIL SUCCESS] Sent welcome email to ${toEmail}: ${info.messageId}`)
    return info
  } catch (err) {
    console.error(`[WELCOME EMAIL ERROR] Could not send welcome email to ${toEmail}:`, err.response?.data || err.message)
    return { error: err.response?.data?.message || err.message }
  }
}

module.exports = {
  sendVerificationEmail,
  sendWelcomeEmail,
}
