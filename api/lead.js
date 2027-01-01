// Optional Vercel Serverless Function for Owner Email Alerts, Customer Auto-Reply,
// and WhatsApp Webhook Automation (Make.com / n8n / AiSensy / Wati).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(value, maxLen = 200) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanHeaderText(value, maxLen = 120) {
  return cleanText(value, maxLen).replace(/[\r\n]+/g, ' ');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const name = cleanText(body.name, 100);
  const business_name = cleanText(body.business_name, 150) || 'Local Business';
  const country = cleanText(body.country, 80) || 'India';
  const niche = cleanText(body.niche, 80) || 'General';
  const phone = cleanText(body.phone, 40);
  const email = cleanText(body.email, 160);
  const package_interest = cleanText(body.package_interest, 100);
  const source = cleanText(body.source, 80) || 'Website';
  const message = cleanText(body.message, 2000);

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!phone && !email) {
    return res.status(400).json({ error: 'Phone or email is required' });
  }
  if (email && !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  const safeLead = {
    name,
    business_name,
    country,
    niche,
    phone,
    email,
    package_interest,
    source,
    message,
  };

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
          subject: `New Lead: ${cleanHeaderText(name, 60)} (${cleanHeaderText(business_name, 60)})`,
          html: `<h2>New Website Enquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Business:</strong> ${escapeHtml(business_name)}</p>
            <p><strong>Country:</strong> ${escapeHtml(country)}</p>
            <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone || '-')}</p>
            <p><strong>Email:</strong> ${escapeHtml(email || '-')}</p>
            <p><strong>Package:</strong> ${escapeHtml(package_interest || '-')}</p>
            <p><strong>Message:</strong> ${escapeHtml(message || '-')}</p>`,
        }),
      })
    );

    if (email) {
      tasks.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'logiclayoutai <onboarding@resend.dev>',
            to: [email],
            subject: 'We received your request — logiclayoutai',
            html: `<p>Hi ${escapeHtml(name)},</p>
              <p>Thanks for contacting <strong>logiclayoutai</strong>! Parveen Mawliya has received your request for <strong>${escapeHtml(business_name)}</strong> and will share your custom preview idea shortly.</p>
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
        body: JSON.stringify(safeLead),
      })
    );
  }

  await Promise.allSettled(tasks);
  return res.status(200).json({ ok: true });
}
