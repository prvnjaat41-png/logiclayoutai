import React from 'react';
import { Star, PlayCircle, Sparkles, Award, ArrowRight } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../config/siteConfig';
import { Tilt3DCard } from '../components/Tilt3DCard';

export function TestimonialsPage({ onNavigate }) {
  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        <div className="section-header">
          <div className="pill-badge">
            <Sparkles size={14} />
            Client Results & Educator Proof
          </div>
          <h1 className="section-title">
            Trusted by Businesses &{' '}
            <span className="gradient-text">AI Workflow Learners</span>
          </h1>
          <p className="section-subtitle">
            Below is the dedicated showcase layout for local business transformations, Google reviews,
            and workshop feedback.{' '}
            <em>(Sample placeholder cards ready for your verified client stories.)</em>
          </p>
        </div>

        {/* Client & Student Review Cards */}
        <div className="grid-3">
          {TESTIMONIAL_PLACEHOLDERS.map((t) => (
            <Tilt3DCard key={t.id} maxTilt={5}>
              <div
                className="glass-card"
                style={{
                  padding: 26,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 14,
                    }}
                  >
                    <div style={{ display: 'flex', gap: 3, color: '#F59E0B' }}>
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="#F59E0B" />
                      ))}
                    </div>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        background: 'var(--lavender-100)',
                        color: 'var(--violet-darker)',
                        padding: '4px 10px',
                        borderRadius: 999,
                      }}
                    >
                      {t.metric}
                    </span>
                  </div>

                  <p style={{ margin: 0, color: 'var(--ink-primary)', fontSize: '0.95rem' }}>
                    “{t.quote}”
                  </p>
                </div>

                <div
                  style={{
                    borderTop: '1px solid rgba(217,188,253,0.45)',
                    paddingTop: 14,
                    marginTop: 20,
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {t.business}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                    {t.category}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Video Case Study Placeholder Slots (BTS & Before/After) */}
        <div style={{ marginTop: 56 }}>
          <div className="section-header" style={{ marginBottom: 28 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              Before & After <span className="gradient-text">Video Case Studies</span>
            </h2>
            <p className="section-subtitle">
              Ready-to-fill slots for your Instagram BTS Reels & client walkthrough videos.
            </p>
          </div>

          <div className="grid-2">
            {[
              {
                title: 'Case Study Slot #1 — Indian Local Clinic Makeover',
                desc: 'Before: Outdated 1-page site with missed WhatsApp leads · After: 3D showcase + 24/7 AI Receptionist.',
              },
              {
                title: 'Case Study Slot #2 — USA / Canada Service Business',
                desc: 'Before: Zero Google reviews visibility · After: 4.9★ trust hub + automated Mini CRM follow-ups.',
              },
            ].map((slot) => (
              <div
                key={slot.title}
                className="lavender-surface"
                style={{
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    height: 170,
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #2A114B 0%, #6D28D9 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    gap: 8,
                    border: '1px solid var(--lavender-300)',
                  }}
                >
                  <PlayCircle size={42} />
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, opacity: 0.9 }}>
                    Video / Loom Walkthrough Placeholder
                  </span>
                </div>
                <h3 style={{ fontSize: '1.12rem' }}>{slot.title}</h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                  {slot.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div
          className="glass-card"
          style={{
            marginTop: 48,
            padding: '28px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'var(--lavender-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6D28D9',
                flexShrink: 0,
              }}
            >
              <Award size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Want to be our next featured success story?</h3>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                Claim a free custom AI website preview for your local business today.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('contact')}
          >
            Request Free Preview
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
