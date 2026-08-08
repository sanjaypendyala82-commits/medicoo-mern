const resend = require('../config/resend');

const FROM = process.env.EMAIL_FROM || 'Sarathi Overseas <no-reply@sarathioverseas.com>';

const send = async ({ to, subject, html }) => {
  if (!process.env.RESEND_API_KEY) {
    console.warn(`[Email] Skipped sending "${subject}" to ${to} — RESEND_API_KEY not configured.`);
    return null;
  }
  try {
    const result = await resend.emails.send({ from: FROM, to, subject, html });
    return result;
  } catch (err) {
    console.error(`[Email] Failed to send "${subject}" to ${to}: ${err.message}`);
    // Don't throw — email failure should never block the primary action (e.g. saving an enquiry)
    return null;
  }
};

const sendEnquiryConfirmation = async (enquiry) =>
  send({
    to: enquiry.email,
    subject: 'We received your enquiry — Sarathi Overseas',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color:#B91C1C;">Thank you, ${enquiry.fullName}!</h2>
        <p>We've received your enquiry about studying MBBS abroad. One of our counsellors will reach out to you within 24 hours via ${enquiry.preferredContactMethod}.</p>
        <p><strong>Your details:</strong></p>
        <ul>
          <li>Phone: ${enquiry.phone}</li>
          <li>Course: ${enquiry.course}</li>
        </ul>
        <p>Warm regards,<br/>Sarathi Overseas Team</p>
      </div>
    `,
  });

const sendEnquiryNotificationToAdmin = async (enquiry) =>
  send({
    to: process.env.ADMIN_NOTIFICATION_EMAIL,
    subject: `New Enquiry: ${enquiry.fullName}`,
    html: `
      <div style="font-family: Arial, sans-serif;">
        <h3>New student enquiry received</h3>
        <p><strong>Name:</strong> ${enquiry.fullName}</p>
        <p><strong>Phone:</strong> ${enquiry.phone}</p>
        <p><strong>Email:</strong> ${enquiry.email}</p>
        <p><strong>Message:</strong> ${enquiry.message || '—'}</p>
      </div>
    `,
  });

const sendContactNotificationToAdmin = async (message) =>
  send({
    to: process.env.ADMIN_NOTIFICATION_EMAIL,
    subject: `New Contact Message: ${message.subject || 'General Enquiry'}`,
    html: `
      <div style="font-family: Arial, sans-serif;">
        <p><strong>From:</strong> ${message.name} (${message.email})</p>
        <p><strong>Message:</strong> ${message.message}</p>
      </div>
    `,
  });

const sendPasswordResetEmail = async (user, resetUrl) =>
  send({
    to: user.email,
    subject: 'Password Reset Request — Sarathi Overseas Admin',
    html: `
      <div style="font-family: Arial, sans-serif;">
        <p>Hi ${user.name},</p>
        <p>Click the link below to reset your password. This link expires in 15 minutes.</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>If you didn't request this, ignore this email.</p>
      </div>
    `,
  });

module.exports = {
  send,
  sendEnquiryConfirmation,
  sendEnquiryNotificationToAdmin,
  sendContactNotificationToAdmin,
  sendPasswordResetEmail,
};
