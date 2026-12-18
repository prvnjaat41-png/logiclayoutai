import React from 'react';
import { GraduationCap, Globe2, Sparkles, Cpu, ArrowRight, MessageCircle, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function AboutPage({ onNavigate }) {
  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: 40,
            alignItems: 'center',
          }}
        >
          {/* Portrait Photo seamlessly blended with dark-violet glow & circuit motif */}
          <Tilt3DCard maxTilt={5}>
            <div className="portrait-frame">
              <img
                src="/images/parveen-mawliya.jpg"
                alt="Parveen Mawliya — AI Educator & Founder of logiclayoutai"
              />
              <div
                style={{
                  position: 'absolute',
                  left: 22,
                  right: 22,
                  bottom: 22,
                  background: 'rgba(20, 8, 38, 0.82)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(202, 163, 253, 0.45)',
                  borderRadius: 16,
                  padding: '12px 16px',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  {SITE_CONFIG.founderName}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#E4D0FE' }}>
                  {SITE_CONFIG.founderRole}
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Story & Authority */}
          <div>
            <div className="pill-badge">
              <Sparkles size={14} />
              Meet the Founder
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)',
                marginTop: 16,
                color: 'var(--ink-primary)',
              }}
            >
              Hi, I&apos;m <span className="gradient-text">Parveen Mawliya</span>.
            </h1>

            <p style={{ marginTop: 16, color: 'var(--ink-secondary)', fontSize: '1.02rem' }}>
              I am an <strong>AI Educator</strong> who trains students, freelancers, and working
              professionals to integrate practical AI workflows into their daily work.
            </p>

            <p style={{ color: 'var(--ink-secondary)', fontSize: '1rem' }}>
              Through <strong>logiclayoutai</strong>, I bring that same real-world AI expertise to
              local business owners across <strong>India, the USA, Canada, and Australia</strong>—replacing
              outdated static websites with 24/7 AI Receptionists, interactive 3D visuals, Google
              Reviews trust hubs, Local SEO, and simple Mini CRMs.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: 14,
                marginTop: 22,
              }}
            >
              <div className="glass-card" style={{ padding: 16 }}>
                <GraduationCap size={20} color="#6D28D9" />
                <div style={{ fontWeight: 800, marginTop: 8, fontSize: '0.96rem' }}>
                  AI Educator First
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Teaching students, freelancers & professionals how AI solves real problems.
                </div>
              </div>

              <div className="glass-card" style={{ padding: 16 }}>
                <Cpu size={20} color="#6D28D9" />
                <div style={{ fontWeight: 800, marginTop: 8, fontSize: '0.96rem' }}>
                  Zero-Jargon Delivery
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Built for busy business owners—manage all enquiries from one clean dashboard.
                </div>
              </div>

              <div className="glass-card" style={{ padding: 16 }}>
                <Globe2 size={20} color="#6D28D9" />
                <div style={{ fontWeight: 800, marginTop: 8, fontSize: '0.96rem' }}>
                  Global Local Focus
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Tailored for Indian businesses & high-growth local brands in US, CA & AU.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contact')}
              >
                Work With Parveen
                <ArrowRight size={16} />
              </button>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                WhatsApp {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn btn-secondary"
              >
                <Mail size={16} color="#6D28D9" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
