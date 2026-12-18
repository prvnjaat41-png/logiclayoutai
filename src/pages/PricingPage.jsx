import React from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import { PRICING_TIERS } from '../config/siteConfig';
import { Tilt3DCard } from '../components/Tilt3DCard';

const FAQS = [
  {
    q: 'Are there heavy monthly software fees?',
    a: 'No! We design your system on lightweight, reliable tools (including free-tier friendly database & hosting options) so you do not get trapped paying for 5 separate subscriptions.',
  },
  {
    q: 'Can I see a custom preview before paying?',
    a: 'Yes. Share your business name and Google Maps link, and we will prepare an interactive preview so you can test the design and AI Receptionist first.',
  },
  {
    q: 'Do I need technical skills to run the Mini CRM?',
    a: 'Zero coding needed. You log in with a simple password to view leads, change statuses, and reply on WhatsApp or Email in one click.',
  },
  {
    q: 'How long does it take to launch?',
    a: 'Most local business websites go live within a few days once your business details, photos, and domain access are ready.',
  },
];

export function PricingPage({ onNavigate }) {
  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        <div className="section-header">
          <div className="pill-badge">
            <Sparkles size={14} />
            10% Launch Offer · USD Pricing
          </div>
          <h1 className="section-title">
            Simple, Transparent <span className="gradient-text">AI Website Packages</span>
          </h1>
          <p className="section-subtitle">
            All-in-one packages built for local businesses in India, USA, Canada, and Australia—with{' '}
            <strong>10% off</strong> already applied below.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid-3">
          {PRICING_TIERS.map((tier) => (
            <Tilt3DCard key={tier.id} maxTilt={4}>
              <div
                className={tier.highlighted ? 'lavender-surface' : 'glass-card'}
                style={{
                  padding: 28,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: tier.highlighted
                    ? '2px solid var(--lavender-400)'
                    : '1px solid var(--border-lilac)',
                  boxShadow: tier.highlighted ? 'var(--shadow-soft)' : 'var(--shadow-card)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="pill-badge" style={{ fontSize: '0.74rem' }}>
                    {tier.badge}
                  </span>
                  {tier.discountBadge && (
                    <span
                      style={{
                        background: '#DCFCE7',
                        color: '#166534',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {tier.discountBadge}
                    </span>
                  )}
                </div>

                <h2 style={{ fontSize: '1.35rem', marginTop: 16 }}>{tier.name}</h2>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: 8 }}>
                  {tier.description}
                </p>

                <div
                  style={{
                    margin: '18px 0 6px',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  {tier.originalPrice && (
                    <span
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        color: 'var(--ink-muted)',
                        textDecoration: 'line-through',
                      }}
                    >
                      {tier.originalPrice}
                    </span>
                  )}
                  <span
                    className="font-display"
                    style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--violet-darker)' }}
                  >
                    {tier.priceUsd}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: 18 }}>
                  {tier.billingNote}
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    flex: 1,
                  }}
                >
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 9,
                        fontSize: '0.9rem',
                      }}
                    >
                      <Check size={16} color="#6D28D9" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${tier.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onNavigate('contact')}
                  style={{ width: '100%' }}
                >
                  <span>Get Free Custom Preview</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* FAQ Grid */}
        <div style={{ marginTop: 64 }}>
          <div className="section-header" style={{ marginBottom: 28 }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid-2">
            {FAQS.map((faq) => (
              <div key={faq.q} className="glass-card" style={{ padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <HelpCircle size={18} color="#6D28D9" />
                  <h3 style={{ fontSize: '1.05rem' }}>{faq.q}</h3>
                </div>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
