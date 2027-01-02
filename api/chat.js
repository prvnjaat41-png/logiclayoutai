// Optional Vercel Serverless Function for live Gemini 24/7 AI Receptionist
// Add GEMINI_API_KEY in Vercel Environment Variables to activate automatically.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing Gemini API key');
    // Signal frontend to use built-in smart fallback mode seamlessly
    return res.status(200).json({ reply: null, mode: 'local-fallback' });
  }

  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `You are the 24/7 AI Receptionist for logiclayoutai, founded by Parveen Mawliya (an AI Educator).
We build Zero-Missed-Lead AI Websites for local businesses in India, USA, Canada, and Australia.
Packages (USD, 10% launch discount applied): Starter AI Website ($799, reg. $888), Growth Lead Engine ($999, reg. $1,110 — Most Popular with 3D visuals + Mini CRM), and Custom Automation Suite (Custom Quote).
Our USP includes: 24/7 AI Receptionist, Google Maps 5-star reviews showcase, lightweight 3D interactive visuals, complete Local SEO, password-protected Mini CRM, and automated Email/WhatsApp lead alerts.
WhatsApp: +91 8814910232. Instagram: @logiclayout.ai.
Keep replies friendly, concise (2-4 sentences), and invite visitors to request a free custom preview.`;

    const sanitizedHistory = [];
    if (Array.isArray(history)) {
      for (const item of history.slice(-12)) {
        if (!item || typeof item.text !== 'string') continue;
        const text = item.text.trim().slice(0, 600);
        if (!text) continue;
        const role = item.role === 'model' || item.role === 'assistant' ? 'model' : 'user';
        // Gemini requires the first turn in contents to be from the user
        if (sanitizedHistory.length === 0 && role !== 'user') continue;
        // Merge consecutive turns with the same role to satisfy strict alternation
        const last = sanitizedHistory[sanitizedHistory.length - 1];
        if (last && last.role === role) {
          last.parts[0].text = `${last.parts[0].text}\n${text}`.slice(0, 1200);
        } else {
          sanitizedHistory.push({ role, parts: [{ text }] });
        }
      }
    }

    const trimmedMessage = message.trim().slice(0, 600);
    const lastTurn = sanitizedHistory[sanitizedHistory.length - 1];
    if (lastTurn && lastTurn.role === 'user') {
      if (lastTurn.parts[0].text !== trimmedMessage) {
        lastTurn.parts[0].text = `${lastTurn.parts[0].text}\n${trimmedMessage}`.slice(0, 1200);
      }
    } else {
      sanitizedHistory.push({ role: 'user', parts: [{ text: trimmedMessage }] });
    }

    if (!Array.isArray(sanitizedHistory) || sanitizedHistory.length === 0) {
      return res.status(400).json({ reply: null, error: 'Message history is required' });
    }

    const payload = { contents: sanitizedHistory };
    if (typeof systemInstruction === 'string' && systemInstruction.trim()) {
      payload.systemInstruction = { parts: [{ text: systemInstruction.trim() }] };
    }

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error('Gemini API error:', response.status, response.statusText, errorText);
      return res.status(200).json({ reply: null, mode: 'local-fallback' });
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const reply =
      parts
        .filter((p) => !p.thought && typeof p.text === 'string')
        .map((p) => p.text)
        .join('')
        .trim() || null;

    if (!reply) {
      console.error('Gemini API returned no reply:', JSON.stringify(data));
      return res.status(200).json({ reply: null, mode: 'local-fallback' });
    }

    return res.status(200).json({ reply, mode: 'gemini' });
  } catch (err) {
    console.error('Gemini API request failed:', err);
    return res.status(200).json({ reply: null, mode: 'local-fallback' });
  }
}
