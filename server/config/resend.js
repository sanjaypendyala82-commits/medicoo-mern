const { Resend } = require('resend');

if (!process.env.RESEND_API_KEY) {
  console.warn('[Resend] RESEND_API_KEY is not set. Email sending will fail until it is configured.');
}

const resend = new Resend(process.env.RESEND_API_KEY || 'placeholder_key');

module.exports = resend;
