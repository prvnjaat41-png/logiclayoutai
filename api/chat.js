// Optional Vercel Serverless Function for live Gemini 24/7 AI Receptionist
// Add GEMINI_API_KEY in Vercel Environment Variables to activate automatically.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Signal frontend to use built-in smart fallback mode seamlessly
    return res.status(200).json({ reply: null, mode: 'local-fallback' });
  }

  try {
    const { message } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `You are the 24/7 AI Receptionist for logiclayoutai, founded by Parveen Mawliya (an AI Educator).
We build Zero-Missed-Lead AI Websites for local businesses in India, USA, Canada, and Australia.
Our USP includes: 24/7 AI Receptionist, Google Maps 5-star reviews showcase, lightweight 3D interactive visuals, complete Local SEO, password-protected Mini CRM, and automated Email/WhatsApp lead alerts.
WhatsApp: +91 8814910232. Instagram: @logiclayout.ai.
Keep replies friendly, concise (2-4 sentences), and invite visitors to request a free custom preview.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: message.slice(0, 600) }] }],
        }),
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || null;

    return res.status(200).json({ reply, mode: 'gemini' });
  } catch (err) {
    return res.status(200).json({ reply: null, error: err.message });
  }
}
