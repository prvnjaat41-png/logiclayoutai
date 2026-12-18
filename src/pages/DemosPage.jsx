import React, { useState } from 'react';
import {
  Star,
  Bot,
  Send,
  Box,
  CheckCircle2,
  Sparkles,
  MapPin,
  MessageCircle,
  Mail,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { NICHE_DEMOS, PREVIOUS_WORK, SITE_CONFIG } from '../config/siteConfig';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { submitLead } from '../lib/leadsService';

function getNicheReply(demoId, question) {
  const q = question.toLowerCase();
  if (demoId === 'dental') {
    if (q.includes('time') || q.includes('open') || q.includes('hour')) {
      return 'SmileCraft Dental is open Monday–Saturday 9:00 AM to 8:00 PM (and Sunday emergency slots). Would you like me to reserve a visit?';
    }
    if (q.includes('aligner') || q.includes('invisible')) {
      return 'Yes! Our 3D Invisible Aligners include a complimentary 3D digital smile scan so you can preview your future smile before starting.';
    }
    return 'I can book a priority consultation for you right now—just fill the quick test form below to see how it logs straight to the clinic CRM!';
  }
  if (demoId === 'realestate') {
    if (q.includes('3bhk') || q.includes('list') || q.includes('luxury')) {
      return 'We currently have 4 verified luxury 3BHK & penthouse residences with interactive 3D floorplans available for private viewing this week.';
    }
    if (q.includes('respond') || q.includes('fast')) {
      return 'Our AI Concierge qualifies your budget in seconds and notifies our senior agent on WhatsApp immediately—average callback is under 3 minutes!';
    }
    return 'Happy to schedule a 3D virtual or in-person site visit! Submit your test enquiry below to watch the instant owner alert & CRM sync.';
  }
  if (q.includes('bridal') || q.includes('price')) {
    return 'Our Bridal & Event packages include a trial look, HD/airbrush styling, and custom hair extensions. Want our stylist to send the PDF brochure on WhatsApp?';
  }
  if (q.includes('weekend') || q.includes('slot')) {
    return 'We have Saturday 11:30 AM and 4:00 PM slots open! Drop your test booking below to trigger an instant confirmation.';
  }
  return 'Welcome to Velvet Aura! Let me know your preferred treatment or submit the quick form to test our automated WhatsApp/Email + Mini CRM flow.';
}

export function DemosPage({ onNavigate }) {
  const [selectedId, setSelectedId] = useState(NICHE_DEMOS[0].id);
  const demo = NICHE_DEMOS.find((d) => d.id === selectedId) || NICHE_DEMOS[0];

  const [chatLog, setChatLog] = useState({});
  const [chatInput, setChatInput] = useState('');
  const [simForm, setSimForm] = useState({ name: '', phone: '', note: '' });
  const [simResult, setSimResult] = useState(null);

  const activeMessages = chatLog[demo.id] || [{ role: 'assistant', text: demo.aiWelcome }];

  const handleDemoChat = (text) => {
    const msg = (text ?? chatInput).trim();
    if (!msg) return;
    const reply = getNicheReply(demo.id, msg);
    setChatLog((prev) => ({
      ...prev,
      [demo.id]: [...activeMessages, { role: 'user', text: msg }, { role: 'assistant', text: reply }],
    }));
    if (!text) setChatInput('');
  };

  const handleSimSubmit = async (e) => {
    e.preventDefault();
    if (!simForm.name || !simForm.phone) return;
    await submitLead({
      name: simForm.name,
      business_name: `${demo.businessName} (Demo Test)`,
      niche: demo.niche,
      phone: simForm.phone,
      source: 'Live Demo Simulator',
      message: simForm.note || `Tested ${demo.businessName} live enquiry simulator`,
    });
    setSimResult({
      customer: simForm.name,
      business: demo.businessName,
    });
    setSimForm({ name: '', phone: '', note: '' });
  };

  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        {/* PREVIOUS WORK SHOWCASE */}
        <div className="section-header" style={{ marginBottom: 34 }}>
          <div className="pill-badge">
            <Layers size={14} />
            Selected Previous Work
          </div>
          <h1 className="section-title">
            Our Best <span className="gradient-text">Live Projects & Demos</span>
          </h1>
          <p className="section-subtitle">
            Explore featured builds by <strong>logiclayoutai</strong>—and scroll down to test our
            live 24/7 AI Receptionist &amp; 3D interactive system yourself.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: 64 }}>
          {PREVIOUS_WORK.map((project, index) => (
            <Tilt3DCard key={project.id} maxTilt={5}>
              <div
                className="glass-card"
                style={{
                  padding: 22,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {/* Visual Preview Slot */}
                  <div
                    style={{
                      height: 156,
                      borderRadius: 15,
                      background:
                        index === 1
                          ? 'linear-gradient(135deg, #2A114B 0%, #6D28D9 60%, #BD8BFD 100%)'
                          : 'linear-gradient(135deg, #E4D0FE 0%, #CAA3FD 55%, #6D28D9 100%)',
                      border: '1px solid var(--lavender-300)',
                      padding: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      color: index === 1 ? '#FFFFFF' : '#1A102B',
                      marginBottom: 16,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.88)',
                          color: '#4C1D95',
                        }}
                      >
                        {project.niche}
                      </span>
                      <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.9 }}>
                        0{index + 1}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', opacity: 0.95 }}>
                      {project.location}
                    </div>
                  </div>

                  <h2 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{project.title}</h2>
                  <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                    {project.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          padding: '4px 9px',
                          borderRadius: 999,
                          background: 'rgba(228, 208, 254, 0.5)',
                          color: 'var(--violet-darker)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                  >
                    <span>View Live Project</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <a
                    href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Parveen! I'd love to see live examples of "${project.title}" for my business.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                  >
                    <MessageCircle size={14} color="#16A34A" />
                    <span>Request Live Link on WhatsApp</span>
                  </a>
                )}
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* INTERACTIVE USP PLAYGROUND */}
        <div className="section-header" style={{ marginBottom: 28 }}>
          <div className="pill-badge">
            <Sparkles size={14} />
            Interactive USP Playground
          </div>
          <h2 className="section-title">
            Test Our <span className="gradient-text">24/7 AI System Live</span>
          </h2>
          <p className="section-subtitle">
            Switch between local niches below to test the 3D interactive cards, Google Maps
            reviews, 24/7 AI Receptionist, and automated lead alerts.
          </p>
        </div>

        {/* Niche Switcher */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 28,
          }}
        >
          {NICHE_DEMOS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setSimResult(null);
              }}
              className={`btn btn-sm ${selectedId === item.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {item.businessName}
            </button>
          ))}
        </div>

        {/* Selected Demo Preview Window */}
        <div className="glass-card" style={{ padding: '28px 24px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              paddingBottom: 18,
              borderBottom: '1px solid var(--lavender-200)',
              marginBottom: 24,
            }}
          >
            <div>
              <span className="pill-badge" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                {demo.accentTag} · {demo.location}
              </span>
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.9rem)', marginTop: 10 }}>
                {demo.businessName}
              </h3>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(228, 208, 254, 0.4)',
                padding: '8px 14px',
                borderRadius: 12,
              }}
            >
              <MapPin size={16} color="#6D28D9" />
              <Star size={16} fill="#F59E0B" color="#F59E0B" />
              <strong>{demo.rating}</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                ({demo.reviewCount})
              </span>
            </div>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Left: 3D Services + Google Maps Reviews */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <h4 style={{ fontSize: '1.22rem', marginBottom: 8 }}>{demo.headline}</h4>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                  {demo.subheadline}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    color: 'var(--violet-darker)',
                  }}
                >
                  <Box size={16} />
                  3D Interactive Showcase Cards (Move cursor over cards)
                </div>
                <div style={{ display: 'grid', gap: 12 }}>
                  {demo.services.map((srv) => (
                    <Tilt3DCard key={srv.title} maxTilt={6}>
                      <div
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(228,208,254,0.35) 100%)',
                          border: '1px solid var(--lavender-300)',
                          borderRadius: 16,
                          padding: '14px 16px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{srv.title}</div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                            {srv.price}
                          </div>
                        </div>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.75rem',
                            background: '#FFFFFF',
                            padding: '5px 10px',
                            borderRadius: 8,
                            border: '1px solid var(--lavender-200)',
                            fontWeight: 600,
                          }}
                        >
                          {srv.duration}
                        </span>
                      </div>
                    </Tilt3DCard>
                  ))}
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    color: 'var(--violet-darker)',
                  }}
                >
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  Synced Google Maps Profile Reviews
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {demo.reviews.map((rev) => (
                    <div
                      key={rev.author}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid var(--lavender-200)',
                        borderRadius: 14,
                        padding: 14,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 6,
                        }}
                      >
                        <strong style={{ fontSize: '0.9rem' }}>{rev.author}</strong>
                        <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {rev.time} · ★★★★★
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                        “{rev.text}”
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Niche AI Receptionist + Live Automation Simulator */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid var(--lavender-300)',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    background: 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)',
                    color: '#FFFFFF',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 700,
                    fontSize: '0.92rem',
                  }}
                >
                  <Bot size={18} />
                  <span>Test {demo.businessName} AI Receptionist</span>
                </div>

                <div
                  style={{
                    padding: 14,
                    maxHeight: 240,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    background: 'rgba(228,208,254,0.14)',
                  }}
                >
                  {activeMessages.map((m, idx) => (
                    <div
                      key={idx}
                      style={{
                        alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '86%',
                        padding: '9px 12px',
                        borderRadius: 12,
                        fontSize: '0.86rem',
                        background:
                          m.role === 'user'
                            ? 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)'
                            : '#FFFFFF',
                        color: m.role === 'user' ? '#FFFFFF' : 'var(--ink-primary)',
                        border: m.role === 'user' ? 'none' : '1px solid var(--lavender-200)',
                      }}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>

                <div style={{ padding: '10px 14px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {demo.aiQuickReplies.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleDemoChat(q)}
                      style={{
                        background: 'rgba(228,208,254,0.45)',
                        border: '1px solid var(--lavender-300)',
                        color: 'var(--violet-darker)',
                        borderRadius: 999,
                        padding: '4px 10px',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleDemoChat();
                  }}
                  style={{
                    padding: 10,
                    borderTop: '1px solid var(--lavender-200)',
                    display: 'flex',
                    gap: 8,
                  }}
                >
                  <input
                    className="field-input"
                    style={{ padding: '8px 12px', fontSize: '0.86rem' }}
                    placeholder="Ask this demo AI anything..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Send size={14} />
                  </button>
                </form>
              </div>

              <form
                onSubmit={handleSimSubmit}
                className="lavender-surface"
                style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                  Test Automated Enquiry &amp; Lead Capture
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                  Try submitting a sample enquiry to preview the instant owner alert &amp; CRM log.
                </div>
                <input
                  className="field-input"
                  placeholder="Sample Customer Name *"
                  value={simForm.name}
                  onChange={(e) => setSimForm({ ...simForm, name: e.target.value })}
                  required
                />
                <input
                  className="field-input"
                  placeholder="Sample Phone / WhatsApp *"
                  value={simForm.phone}
                  onChange={(e) => setSimForm({ ...simForm, phone: e.target.value })}
                  required
                />
                <input
                  className="field-input"
                  placeholder="Requirement (optional)"
                  value={simForm.note}
                  onChange={(e) => setSimForm({ ...simForm, note: e.target.value })}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Trigger Live Demo Enquiry
                </button>

                {simResult && (
                  <div
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #86EFAC',
                      borderRadius: 12,
                      padding: 12,
                      fontSize: '0.83rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#166534', fontWeight: 700 }}>
                      <CheckCircle2 size={15} />
                      Enquiry Logged for {simResult.customer} ({simResult.business})
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-secondary)' }}>
                      <Mail size={14} color="#6D28D9" />
                      Owner Email Alert &amp; Customer Auto-Reply Triggered
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-secondary)' }}>
                      <MessageCircle size={14} color="#16A34A" />
                      WhatsApp Follow-Up Queued in Private Mini CRM
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 4 }}
                      onClick={() => onNavigate('contact')}
                    >
                      Want This Built for Your Business?
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
