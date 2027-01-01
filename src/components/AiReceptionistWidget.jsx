import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, PRICING_TIERS } from '../config/siteConfig';
import { submitLead } from '../lib/leadsService';

const QUICK_PROMPTS = [
  'What is included in a website?',
  'How does the 24/7 AI Receptionist work?',
  'Book a free preview for my business',
];

function getSmartLocalReply(text) {
  const q = text.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('pricing') || q.includes('plan')) {
    const tierSummary = PRICING_TIERS.map((tier) => {
      const priceLabel = tier.originalPrice
        ? `${tier.priceUsd} (${tier.discountBadge || 'discounted'}, reg. ${tier.originalPrice})`
        : tier.priceUsd;
      return `${tier.name}: ${priceLabel}`;
    }).join(', ');
    return `We offer ${PRICING_TIERS.length} transparent USD packages—${tierSummary}. Tell me your business type or click 'Book a free preview' to get a tailored recommendation!`;
  }
  if (q.includes('ai') || q.includes('receptionist') || q.includes('chatbot') || q.includes('how')) {
    return "Our 24/7 AI Receptionist greets every website visitor in under 10 seconds, answers FAQs about your services and timings, captures their name & WhatsApp/email, and pushes the lead straight into your password-protected Mini CRM!";
  }
  if (q.includes('crm') || q.includes('dashboard') || q.includes('whatsapp') || q.includes('email')) {
    return "Every Growth site includes a private, password-protected Mini CRM where you see all customer enquiries in one clean dashboard—with instant Email notifications, automated replies, and 1-click WhatsApp follow-ups.";
  }
  if (q.includes('include') || q.includes('usp') || q.includes('feature') || q.includes('seo') || q.includes('3d')) {
    return "Your logiclayoutai system combines: 1) 24/7 AI Receptionist, 2) 3D interactive visuals, 3) Google Maps 5-star reviews showcase, 4) Complete Local SEO, and 5) Password-Protected Mini CRM + automated lead alerts.";
  }
  if (q.includes('country') || q.includes('india') || q.includes('usa') || q.includes('canada') || q.includes('australia')) {
    return "Parveen works with local businesses across India, USA, Canada, and Australia—including clinics, real estate agencies, salons, restaurants, and home services.";
  }
  if (q.includes('whatsapp') || q.includes('contact') || q.includes('call') || q.includes('parveen')) {
    return `You can message Parveen directly on WhatsApp at ${SITE_CONFIG.contact.whatsappDisplay} or Instagram ${SITE_CONFIG.contact.instagramHandle}, or leave your details right here!`;
  }

  return "Great question! At logiclayoutai, we build Zero-Missed-Lead AI websites with 3D visuals, Google Reviews, SEO, and a private Mini CRM. Want a free custom preview for your business? Click 'Book a free preview' below!";
}

export function AiReceptionistWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm logiclayoutai's 24/7 AI Receptionist. Ask me how we turn local business websites into lead machines—or request a free custom preview!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [leadMode, setLeadMode] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', business: '', phone: '' });
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, leadMode]);

  const sendMessage = async (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text) return;

    const priorHistory = messages.slice(-12).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      text: m.text,
    }));

    setMessages((prev) => [...prev, { role: 'user', text }]);
    if (!rawText) setInput('');

    if (
      text.toLowerCase().includes('book') ||
      text.toLowerCase().includes('preview') ||
      text.toLowerCase().includes('demo for my')
    ) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: "Awesome! Share your name, business name, and WhatsApp/email below—it will save straight into our Mini CRM and connect you with Parveen.",
          },
        ]);
        setLeadMode(true);
      }, 450);
      return;
    }

    setIsTyping(true);
    let reply = null;

    // Try optional live Gemini serverless endpoint in production (or when explicitly enabled)
    if (import.meta.env.PROD || import.meta.env.VITE_ENABLE_SERVER_API === 'true') {
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history: priorHistory }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) reply = data.reply;
        }
      } catch {
        // Fallback gracefully to smart built-in mode
      }
    }

    if (!reply) {
      await new Promise((r) => setTimeout(r, 420));
      reply = getSmartLocalReply(text);
    }

    setIsTyping(false);
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    await submitLead({
      name: leadForm.name,
      business_name: leadForm.business || 'AI Chat Enquiry',
      phone: leadForm.phone,
      source: '24/7 AI Receptionist',
      message: 'Requested a free custom website preview via AI Receptionist widget.',
    });
    setLeadSubmitted(true);
    setLeadMode(false);
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: `Thanks ${leadForm.name}! Your request is logged in the Mini CRM. You can also test the Mini CRM page or ping Parveen directly on WhatsApp.`,
      },
    ]);
  };

  return (
    <>
      {open && (
        <div className="ai-widget-panel" role="dialog" aria-label="24/7 AI Receptionist">
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)',
              color: '#FFFFFF',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 11,
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>24/7 AI Receptionist</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.92 }}>
                  ● Online · Replies in &lt;10 sec
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Receptionist"
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                color: '#FFFFFF',
                width: 30,
                height: 30,
                borderRadius: 9,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              background: 'rgba(228, 208, 254, 0.14)',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '84%',
                  padding: '10px 13px',
                  borderRadius: 14,
                  fontSize: '0.88rem',
                  lineHeight: 1.45,
                  background:
                    m.role === 'user'
                      ? 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)'
                      : '#FFFFFF',
                  color: m.role === 'user' ? '#FFFFFF' : 'var(--ink-primary)',
                  border: m.role === 'user' ? 'none' : '1px solid var(--lavender-200)',
                  boxShadow: '0 4px 12px -6px rgba(26,16,43,0.12)',
                }}
              >
                {m.text}
              </div>
            ))}

            {isTyping && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '8px 12px',
                  borderRadius: 12,
                  background: '#FFFFFF',
                  border: '1px solid var(--lavender-200)',
                  fontSize: '0.82rem',
                  color: 'var(--ink-muted)',
                }}
              >
                AI Receptionist is typing...
              </div>
            )}

            {leadMode && !leadSubmitted && (
              <form
                onSubmit={handleLeadSubmit}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid var(--lavender-300)',
                  borderRadius: 14,
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--violet-darker)' }}>
                  Request Your Free Website Preview
                </div>
                <input
                  className="field-input"
                  style={{ padding: '8px 10px', fontSize: '0.85rem' }}
                  placeholder="Your Name *"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  required
                />
                <input
                  className="field-input"
                  style={{ padding: '8px 10px', fontSize: '0.85rem' }}
                  placeholder="Business Name & City"
                  value={leadForm.business}
                  onChange={(e) => setLeadForm({ ...leadForm, business: e.target.value })}
                />
                <input
                  className="field-input"
                  style={{ padding: '8px 10px', fontSize: '0.85rem' }}
                  placeholder="WhatsApp Number or Email *"
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  required
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Save to Mini CRM & Request Preview
                </button>
              </form>
            )}

            {leadSubmitted && (
              <div
                style={{
                  background: '#ECFDF5',
                  border: '1px solid #86EFAC',
                  borderRadius: 12,
                  padding: 10,
                  fontSize: '0.83rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#166534', fontWeight: 700 }}>
                  <CheckCircle2 size={16} />
                  Lead captured in Mini CRM!
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  Your request has been logged. Message Parveen on WhatsApp for an instant reply:
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <a
                    href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Parveen, I just requested a free logiclayoutai preview for ${leadForm.business || 'my business'}!`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp btn-sm"
                    style={{ fontSize: '0.78rem', padding: '6px 10px' }}
                  >
                    <MessageCircle size={13} />
                    Ping on WhatsApp
                  </a>
                </div>
              </div>
            )}

            {/* Quick suggestions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--lavender-300)',
                    color: 'var(--violet-darker)',
                    borderRadius: 999,
                    padding: '5px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              padding: 10,
              borderTop: '1px solid var(--lavender-200)',
              display: 'flex',
              gap: 8,
              background: '#FFFFFF',
            }}
          >
            <input
              className="field-input"
              style={{ padding: '9px 12px', fontSize: '0.88rem' }}
              placeholder="Ask about AI websites, CRM, SEO..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              aria-label="Send message"
              style={{ padding: '9px 12px' }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="ai-widget-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle 24/7 AI Receptionist"
      >
        <Sparkles size={18} />
        <span>{open ? 'Close AI Chat' : '24/7 AI Receptionist'}</span>
      </button>
    </>
  );
}
