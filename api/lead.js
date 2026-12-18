// Optional Vercel Serverless Function for Owner Email Alerts, Customer Auto-Reply,
// and WhatsApp Webhook Automation (Make.com / n8n / AiSensy / Wati).

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const lead = req.body || {};
  const resendKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL;
  const whatsappWebhook = process.env.WHATSAPP_WEBHOOK_URL;

  const tasks = [];

  // 1. Optional Resend Email Automation (Owner Alert + Customer Auto-Reply)
  if (resendKey && ownerEmail) {
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'logiclayoutai Alerts <onboarding@resend.dev>',
          to: [ownerEmail],
          subject: `New Lead: ${lead.name} (${lead.business_name || 'Local Business'})`,
          html: `<h2>New Website Enquiry</h2>
            <p><strong>Name:</strong> ${lead.name}</p>
            <p><strong>Business:</strong> ${lead.business_name || '-'}</p>
            <p><strong>Country:</strong> ${lead.country || '-'}</p>
            <p><strong>Phone / WhatsApp:</strong> ${lead.phone || '-'}</p>
            <p><strong>Email:</strong> ${lead.email || '-'}</p>
            <p><strong>Package:</strong> ${lead.package_interest || '-'}</p>
            <p><strong>Message:</strong> ${lead.message || '-'}</p>`,
        }),
      })
    );

    if (lead.email) {
      tasks.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'logiclayoutai <onboarding@resend.dev>',
            to: [lead.email],
            subject: 'We received your request — logiclayoutai',
            html: `<p>Hi ${lead.name},</p>
              <p>Thanks for contacting <strong>logiclayoutai</strong>! Parveen Mawliya has received your request for <strong>${lead.business_name || 'your business'}</strong> and will share your custom preview idea shortly.</p>
              <p>Need a faster reply? Message directly on WhatsApp: +91 8814910232.</p>`,
          }),
        })
      );
    }
  }

  // 2. Optional WhatsApp Webhook (n8n / Make.com / Zapier / WhatsApp API provider)
  if (whatsappWebhook) {
    tasks.push(
      fetch(whatsappWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      })
    );
  }

  await Promise.allSettled(tasks);
  return res.status(200).json({ ok: true });
}
