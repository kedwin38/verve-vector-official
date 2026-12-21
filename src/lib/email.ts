interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

const createTransporter = async () => {
  // Resend uses fetch and is compatible with the Workers runtime.
  if (process.env.RESEND_API_KEY) return null;

  // SMTP is retained for local Node development only. Workers cannot open
  // arbitrary SMTP sockets; configure RESEND_API_KEY for production.
  const nodemailer = await import("nodemailer");
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    console.warn("Email configuration incomplete. Emails will not be sent.");
    return null;
  }

  return nodemailer.default.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
};

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  if (process.env.RESEND_API_KEY) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.SMTP_FROM || "noreply@vervevector.digital",
          to: [options.to],
          subject: options.subject,
          html: options.html,
          text: options.text,
        }),
      });

      if (!response.ok) throw new Error(`Resend returned ${response.status}`);
      return true;
    } catch (error) {
      console.error("Failed to send email through Resend:", error);
      return false;
    }
  }

  const transporter = await createTransporter();
  
  if (!transporter) {
    console.log("Email not sent (no transporter):", options.subject);
    return false;
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@vervevector.digital",
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    });
    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
}

export function generateEnquiryNotificationEmail(enquiry: {
  referenceNumber: string;
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  service?: string;
  industry?: string;
  budgetRange?: string;
  description: string;
}): { subject: string; html: string; text: string } {
  const subject = `New Enquiry: ${enquiry.referenceNumber} - ${enquiry.fullName}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Inter, system-ui, sans-serif; line-height: 1.6; color: #111827; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #071426; color: #FFFFFF; padding: 24px; border-radius: 12px 12px 0 0;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 700;">New Project Enquiry</h1>
        <p style="margin: 8px 0 0; color: #FF7900; font-weight: 600;">Reference: ${enquiry.referenceNumber}</p>
      </div>
      <div style="background: #F5F7FA; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #E5E7EB; border-top: none;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085; width: 140px;">Name</td>
            <td style="padding: 12px 0; color: #111827;">${enquiry.fullName}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Email</td>
            <td style="padding: 12px 0; color: #111827;"><a href="mailto:${enquiry.email}" style="color: #FF7900;">${enquiry.email}</a></td>
          </tr>
          ${enquiry.phone ? `
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Phone</td>
            <td style="padding: 12px 0; color: #111827;"><a href="tel:${enquiry.phone}" style="color: #FF7900;">${enquiry.phone}</a></td>
          </tr>
          ` : ""}
          ${enquiry.organisation ? `
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Organisation</td>
            <td style="padding: 12px 0; color: #111827;">${enquiry.organisation}</td>
          </tr>
          ` : ""}
          ${enquiry.service ? `
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Service</td>
            <td style="padding: 12px 0; color: #111827;">${enquiry.service}</td>
          </tr>
          ` : ""}
          ${enquiry.industry ? `
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Industry</td>
            <td style="padding: 12px 0; color: #111827;">${enquiry.industry}</td>
          </tr>
          ` : ""}
          ${enquiry.budgetRange ? `
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085;">Budget Range</td>
            <td style="padding: 12px 0; color: #111827;">${enquiry.budgetRange}</td>
          </tr>
          ` : ""}
          <tr>
            <td style="padding: 12px 0; font-weight: 600; color: #667085; vertical-align: top;">Description</td>
            <td style="padding: 12px 0; color: #111827; white-space: pre-wrap;">${enquiry.description}</td>
          </tr>
        </table>
        <div style="margin-top: 24px; padding: 16px; background: #FFFFFF; border-radius: 8px; border: 1px solid #E5E7EB;">
          <p style="margin: 0; font-size: 14px; color: #667085;">
            View this enquiry in the <a href="${process.env.NEXTAUTH_URL}/admin/enquiries/${enquiry.referenceNumber}" style="color: #FF7900;">admin dashboard</a>.
          </p>
        </div>
      </div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #999; text-align: center;">
        VerveVector Technologies | Intelligent Systems Engineering
      </p>
    </body>
    </html>
  `;

  const text = `
New Project Enquiry
Reference: ${enquiry.referenceNumber}

Name: ${enquiry.fullName}
Email: ${enquiry.email}
${enquiry.phone ? `Phone: ${enquiry.phone}` : ""}
${enquiry.organisation ? `Organisation: ${enquiry.organisation}` : ""}
${enquiry.service ? `Service: ${enquiry.service}` : ""}
${enquiry.industry ? `Industry: ${enquiry.industry}` : ""}
${enquiry.budgetRange ? `Budget Range: ${enquiry.budgetRange}` : ""}

Description:
${enquiry.description}

View in admin dashboard: ${process.env.NEXTAUTH_URL}/admin/enquiries/${enquiry.referenceNumber}
  `.trim();

  return { subject, html, text };
}

export function generateEnquiryConfirmationEmail(enquiry: {
  referenceNumber: string;
  fullName: string;
}): { subject: string; html: string; text: string } {
  const subject = `Enquiry Received: ${enquiry.referenceNumber}`;
  
  const whatsappUrl = `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent(process.env.WHATSAPP_MESSAGE || "Hello! I'm interested in your services.")}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: Inter, system-ui, sans-serif; line-height: 1.6; color: #111827; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #071426; color: #FFFFFF; padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 700;">Enquiry Received</h1>
        <p style="margin: 8px 0 0; color: #FF7900; font-weight: 600;">Reference: ${enquiry.referenceNumber}</p>
      </div>
      <div style="background: #F5F7FA; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #E5E7EB; border-top: none;">
        <p style="font-size: 16px; color: #111827;">Hi ${enquiry.fullName},</p>
        <p style="color: #667085;">Thank you for reaching out to VerveVector Technologies. We've received your enquiry and our team will review it shortly.</p>
        <p style="color: #667085;">Your reference number is <strong style="color: #071426;">${enquiry.referenceNumber}</strong>. Please keep this for future correspondence.</p>
        <div style="margin: 24px 0; text-align: center;">
          <a href="${whatsappUrl}" style="display: inline-flex; align-items: center; gap: 8px; background: #25D366; color: #FFFFFF; padding: 12px 24px; border-radius: 8px; font-weight: 600; text-decoration: none;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 3.392 3.392 0 01-.749-.546 2.946 2.946 0 00-.318-.548l-.218-.13a15.496 15.496 0 00-.244-.318 10.32 10.32 0 00-3.272-2.167C3.583 16.128 1.773 15.295 1 13.583a10.28 10.28 0 015.315-8.43 10.567 10.567 0 016.533 2.107c2.177 2.127 2.177 5.576 0 7.725-.527.53-1.134.99-1.72 1.364a8.413 8.413 0 01-2.155 1.154 10.52 10.52 0 01-2.478.446z"/></svg>
            Chat on WhatsApp
          </a>
        </div>
        <p style="color: #667085; font-size: 14px;">Or reply to this email if you have any additional information to share.</p>
        <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;">
        <p style="margin: 0; font-size: 12px; color: #999; text-align: center;">
          VerveVector Technologies<br>
          Intelligent Systems Engineering<br>
          <a href="https://vervevector.digital" style="color: #FF7900;">vervevector.digital</a>
        </p>
      </div>
    </body>
    </html>
  `;

  const text = `
Enquiry Received
Reference: ${enquiry.referenceNumber}

Hi ${enquiry.fullName},

Thank you for reaching out to VerveVector Technologies. We've received your enquiry and our team will review it shortly.

Your reference number is ${enquiry.referenceNumber}. Please keep this for future correspondence.

Chat on WhatsApp: ${whatsappUrl}

Or reply to this email if you have any additional information to share.

---
VerveVector Technologies
Intelligent Systems Engineering
https://vervevector.digital
  `.trim();

  return { subject, html, text };
}
