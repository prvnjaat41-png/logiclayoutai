import React from 'react';
import { Star, PlayCircle, Sparkles, Award, ArrowRight } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../config/siteConfig';
import { Tilt3DCard } from '../components/Tilt3DCard';

const VIDEO_CASE_STUDIES = [
  {
    title: 'Case Study Slot #1 — Indian Local Clinic Makeover',
    desc: 'Before: Outdated 1-page site with missed WhatsApp leads · After: 3D showcase + 24/7 AI Receptionist.',
    videoUrl: '',
    label: 'Video / Loom Walkthrough Placeholder',
  },
  {
    title: 'Case Study Slot #2 — USA / Canada Service Business',
    desc: 'Before: Zero Google reviews visibility · After: 4.9★ trust hub + automated Mini CRM follow-ups.',
    videoUrl: '',
    label: 'Video / Loom Walkthrough Placeholder',
  },
];

const hasPlaceholderText = (value = '') => /placeholder/i.test(String(value));

export function TestimonialsPage({ onNavigate }) {
  const realTestimonials = TESTIMONIAL_PLACEHOLDERS.filter(
    (t) =>
      t.quote &&
      !hasPlaceholderText(t.quote) &&
      !hasPlaceholderText(t.category) &&
      !hasPlaceholderText(t.name) &&
      !hasPlaceholderText(t.business)
  );

  const realVideoCaseStudies = VIDEO_CASE_STUDIES.filter(
    (slot) => slot.videoUrl && !hasPlaceholderText(slot.label) && !hasPlaceholderText(slot.title)
  );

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
            Verified stories from local businesses and AI workflow learners partnering with
            logiclayoutai.
          </p>
        </div>

        {/* Client & Student Review Cards (hidden while items contain placeholder text) */}
        {realTestimonials.length > 0 ? (
          <div className="grid-3">
            {realTestimonials.map((t) => (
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
        ) : (
          <div
            className="lavender-surface"
            style={{
              padding: '36px 24px',
              textAlign: 'center',
              maxWidth: 680,
              margin: '0 auto',
            }}
          >
            <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>
              Verified Client Stories Coming Soon
            </h2>
            <p style={{ margin: '0 auto 18px', color: 'var(--ink-secondary)', maxWidth: 520 }}>
              We only publish verified client testimonials and recorded walkthroughs. In the
              meantime, explore our interactive demos to test the AI Receptionist and lead flow
              yourself.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('demos')}
            >
              Try Live Interactive Demos
              <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* Video Case Studies (hidden until real video URLs are configured) */}
        {realVideoCaseStudies.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <div className="section-header" style={{ marginBottom: 28 }}>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
                Before &amp; After <span className="gradient-text">Video Case Studies</span>
              </h2>
              <p className="section-subtitle">
                Watch real client walkthroughs and before-and-after builds.
              </p>
            </div>

            <div className="grid-2">
              {realVideoCaseStudies.map((slot) => (
                <a
                  key={slot.title}
                  href={slot.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="lavender-surface"
                  style={{
                    padding: 26,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    textDecoration: 'none',
                    color: 'inherit',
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
                      {slot.label}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.12rem' }}>{slot.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                    {slot.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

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
