/** True once the site can email an enquiry. Without it a form would have nowhere to send. */
export const emailReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM);
