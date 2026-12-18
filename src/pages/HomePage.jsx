import React from 'react';
import {
  Bot,
  Star,
  Box,
  Search,
  Lock,
  BellRing,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  MessageCircle,
  Zap,
  Globe2,
} from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { SITE_CONFIG } from '../config/siteConfig';

const USP_PILLARS = [
  {
    icon: Bot,
    title: '24/7 AI Receptionist',
    desc: 'Answers customer questions about services, timings, and pricing in under 10 seconds—even at 2 AM—so leads never call your competitor.',
  },
  {
    icon: BellRing,
    title: 'Instant WhatsApp & Email Automation',
    desc: 'The moment a customer submits an enquiry, you get an instant alert and the customer receives an immediate professional auto-reply.',
  },
  {
    icon: Lock,
    title: 'Password-Protected Mini CRM',
    desc: 'No messy spreadsheets. Log into your private dashboard anytime to view enquiries, update lead status, and reply in 1 click.',
  },
  {
    icon: Star,
    title: 'Google Maps 5-Star Reviews',
    desc: 'Bring your real Google Business Profile reviews front-and-center on your website so local visitors trust you within seconds.',
  },
  {
    icon: Box,
    title: 'Lightweight 3D Interactive Visuals',
    desc: 'Interactive 3D cards, product previews, and smooth media sections that look modern without slowing down mobile load speeds.',
  },
  {
    icon: Search,
    title: 'Complete Local SEO Foundation',
    desc: 'Built from day one with structured schema, clean meta architecture, and mobile-first speed to rank higher in local searches.',
  },
];

export function HomePage({ onNavigate }) {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="section" style={{ paddingTop: 42, paddingBottom: 60 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <div className="pill-badge">
                <Sparkles size={14} />
                <span>Zero-Missed-Lead AI Websites</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.05rem, 4.4vw, 3.35rem)',
                  marginTop: 18,
                  color: 'var(--ink-primary)',
                }}
              >
                We Turn Local Business Websites Into{' '}
                <span className="gradient-text">24/7 AI Lead Machines.</span>
              </h1>

              <p
                style={{
                  marginTop: 18,
                  fontSize: 'clamp(1rem, 1.4vw, 1.12rem)',
                  color: 'var(--ink-secondary)',
                  maxWidth: 560,
                }}
              >
                Most websites are silent brochures that lose customers after 6 PM.{' '}
                <strong>logiclayoutai</strong> combines a <strong>24/7 AI Receptionist</strong>,{' '}
                <strong>3D interactive visuals</strong>, <strong>Google Maps reviews</strong>,{' '}
                <strong>Local SEO</strong>, and a <strong>private Mini CRM</strong> for local
                businesses across <strong>India, USA, Canada & Australia</strong>.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('demos')}
                >
                  <span>Try Live Niche Demos</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate('contact')}
                >
                  <span>Get a Free Custom Preview</span>
                </button>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Trust Strip */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 18,
                  marginTop: 28,
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--ink-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={15} color="#6D28D9" />
                  &lt;10 sec AI Reply
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Globe2 size={15} color="#6D28D9" />
                  India · USA · Canada · Australia
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Lock size={15} color="#6D28D9" />
                  Private Mini CRM Included
                </span>
              </div>
            </div>

            {/* 3D Interactive Hero Mockup */}
            <Tilt3DCard maxTilt={6}>
              <div
                className="glass-card"
                style={{
                  padding: 22,
                  background:
                    'linear-gradient(145deg, rgba(255,255,255,0.96) 0%, rgba(228,208,254,0.45) 100%)',
                  border: '1.5px solid var(--lavender-300)',
                }}
              >
                {/* Top Mockup Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--lavender-200)',
                    paddingBottom: 12,
                    marginBottom: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: '#BD8BFD',
                      }}
                    />
                    <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                      LIVE SYSTEM PREVIEW · 3D INTERACTIVE
                    </span>
                  </div>
                  <span
                    style={{
                      background: '#DCFCE7',
                      color: '#166534',
                      padding: '3px 9px',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    ● 24/7 ACTIVE
                  </span>
                </div>

                {/* Live AI Chat Simulation */}
                <div
                  className="tilt-pop"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 16,
                    padding: 14,
                    border: '1px solid var(--lavender-200)',
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <Bot size={18} color="#6D28D9" />
                    <strong style={{ fontSize: '0.88rem' }}>AI Receptionist</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                      · 11:42 PM
                    </span>
                  </div>
                  <div
                    style={{
                      background: 'rgba(228,208,254,0.35)',
                      padding: '9px 12px',
                      borderRadius: 12,
                      fontSize: '0.84rem',
                      marginBottom: 8,
                    }}
                  >
                    “Hi! Are you open tomorrow for a teeth whitening consultation?”
                  </div>
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #6D28D9 0%, #BD8BFD 100%)',
                      color: '#FFFFFF',
                      padding: '9px 12px',
                      borderRadius: 12,
                      fontSize: '0.84rem',
                    }}
                  >
                    “Yes! We are open 9 AM–8 PM. I have reserved your 11:00 AM priority slot and
                    sent confirmation to your WhatsApp & Email.”
                  </div>
                </div>

                {/* Google Reviews + WhatsApp Alert + Mini CRM Row */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 14,
                      padding: 12,
                      border: '1px solid var(--lavender-200)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#F59E0B' }}>
                      <Star size={14} fill="#F59E0B" />
                      <Star size={14} fill="#F59E0B" />
                      <Star size={14} fill="#F59E0B" />
                      <Star size={14} fill="#F59E0B" />
                      <Star size={14} fill="#F59E0B" />
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', marginTop: 4 }}>
                      4.9 Google Rating
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      Synced Reviews Proof
                    </div>
                  </div>

                  <div
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 14,
                      padding: 12,
                      border: '1px solid var(--lavender-200)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#16A34A' }}>
                      <BellRing size={15} />
                      <span style={{ fontWeight: 800, fontSize: '0.84rem' }}>Lead Logged!</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      Saved to Mini CRM + Owner Alert Sent
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* BEFORE VS AFTER */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-header">
            <div className="pill-badge">Why Most Business Websites Fail</div>
            <h2 className="section-title">
              Brochure Website vs. <span className="gradient-text">logiclayoutai System</span>
            </h2>
            <p className="section-subtitle">
              Visitors don&apos;t wait hours for an email reply. See how one upgrade stops silent lead
              loss.
            </p>
          </div>

          <div className="grid-2">
            <div className="glass-card" style={{ padding: 28 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: '#FEE2E2',
                  color: '#991B1B',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                <XCircle size={15} />
                Ordinary Static Website
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: 14 }}>Silent After 6 PM</h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  color: 'var(--ink-secondary)',
                }}
              >
                {[
                  'No instant answers—customers leave and call the next Google Maps result',
                  'Enquiries get buried in spam folders or unread Gmail threads',
                  'Outdated flat images with zero interactive experience',
                  'No clear Google 5-star proof right next to the booking button',
                  'Business owner has to juggle 4–5 disconnected tools',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <XCircle size={17} color="#DC2626" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="lavender-surface"
              style={{
                padding: 28,
                border: '1.5px solid var(--lavender-400)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <div className="pill-badge">
                <CheckCircle2 size={15} />
                logiclayoutai Lead Machine
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: 14 }}>24/7 Automated Conversion</h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  color: 'var(--ink-primary)',
                  fontWeight: 500,
                }}
              >
                {[
                  '24/7 AI Receptionist answers FAQs & captures leads in under 10 seconds',
                  'Instant owner notification + automated customer confirmation',
                  'Password-protected Mini CRM dashboard to track every enquiry',
                  '3D interactive visuals & video showcases built for mobile speed',
                  'Google Maps reviews + complete Local SEO in one clean system',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <CheckCircle2 size={17} color="#6D28D9" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6-PART USP SYSTEM */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="pill-badge">Complete All-In-One Stack</div>
            <h2 className="section-title">
              Everything Your Local Business Needs in{' '}
              <span className="gradient-text">One Clean System</span>
            </h2>
          </div>

          <div className="grid-3">
            {USP_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Tilt3DCard key={pillar.title} maxTilt={5}>
                  <div className="glass-card" style={{ padding: 26, height: '100%' }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: 'linear-gradient(135deg, #E4D0FE 0%, #CAA3FD 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#4C1D95',
                        marginBottom: 16,
                      }}
                    >
                      <Icon size={23} />
                    </div>
                    <h3 style={{ fontSize: '1.16rem', marginBottom: 10 }}>{pillar.title}</h3>
                    <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                      {pillar.desc}
                    </p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-STEP LAUNCH PROCESS */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="lavender-surface" style={{ padding: '42px 26px' }}>
            <div className="section-header" style={{ marginBottom: 32 }}>
              <div className="pill-badge">Zero Tech Headache</div>
              <h2 className="section-title">How We Launch Your AI Website</h2>
            </div>

            <div className="grid-3">
              {[
                {
                  step: '01',
                  title: 'Custom Live Preview',
                  text: 'We build a tailored interactive preview featuring your business name, services, and Google reviews before you commit.',
                },
                {
                  step: '02',
                  title: 'Test AI & Mini CRM',
                  text: 'Chat with your 24/7 AI Receptionist, submit a test enquiry, and watch it land in your private Mini CRM.',
                },
                {
                  step: '03',
                  title: 'Launch on Your Domain',
                  text: 'We connect your domain, SEO tags, and WhatsApp/Email workflows so your business starts capturing leads 24/7.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 18,
                    padding: 24,
                    border: '1px solid var(--lavender-200)',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: 'var(--violet-deep)',
                      background: 'var(--lavender-100)',
                      padding: '4px 10px',
                      borderRadius: 8,
                    }}
                  >
                    STEP {s.step}
                  </span>
                  <h3 style={{ fontSize: '1.18rem', marginTop: 14, marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.93rem' }}>
                    {s.text}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('demos')}
              >
                Explore Interactive Demos
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('contact')}
              >
                Get a Free Custom Preview
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
