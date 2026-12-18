import React, { useState } from 'react';
import {
  MessageCircle,
  Instagram,
  Mail,
  CheckCircle2,
  Send,
  Sparkles,
  Globe,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { submitLead } from '../lib/leadsService';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    business_name: '',
    country: 'India',
    niche: 'Clinic / Healthcare',
    phone: '',
    email: '',
    package_interest: 'Growth Lead Engine',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitting(true);
    try {
      const res = await submitLead({
        ...form,
        source: 'Contact Page',
      });
      setSubmittedLead(res.lead);
      setForm({
        name: '',
        business_name: '',
        country: 'India',
        niche: 'Clinic / Healthcare',
        phone: '',
        email: '',
        package_interest: 'Growth Lead Engine',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        <div className="section-header">
          <div className="pill-badge">
            <Sparkles size={14} />
            Get a Free Custom Preview
          </div>
          <h1 className="section-title">
            Let&apos;s Build Your <span className="gradient-text">24/7 AI Website</span>
          </h1>
          <p className="section-subtitle">
            Message Parveen directly on WhatsApp or Instagram, or submit the form below—your enquiry
            goes straight into our live Mini CRM.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Left: Direct Channels (WhatsApp + Instagram) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="lavender-surface" style={{ padding: 26 }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Direct Contact Channels</h2>
              <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                Prefer a quick chat? Reach out directly for a custom preview of your local business
                website.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <a
                  href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                    'Hi Parveen! I visited logiclayoutai and want a custom AI website preview for my business.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card"
                  style={{
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    background: '#FFFFFF',
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      background: '#DCFCE7',
                      color: '#16A34A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>WhatsApp Direct</div>
                    <div style={{ color: '#16A34A', fontWeight: 700, fontSize: '0.92rem' }}>
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card"
                  style={{
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    background: '#FFFFFF',
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      background: 'var(--lavender-100)',
                      color: '#6D28D9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Instagram size={22} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>Instagram (BTS & DMs)</div>
                    <div style={{ color: 'var(--violet-deep)', fontWeight: 700, fontSize: '0.92rem' }}>
                      {SITE_CONFIG.contact.instagramHandle}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="glass-card"
                  style={{
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    background: '#FFFFFF',
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      background: 'rgba(228,208,254,0.45)',
                      color: '#4C1D95',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={21} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>Gmail Direct</div>
                    <div style={{ color: 'var(--violet-deep)', fontWeight: 700, fontSize: '0.9rem' }}>
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </a>
              </div>

              <div
                style={{
                  marginTop: 20,
                  padding: 14,
                  borderRadius: 14,
                  background: '#FFFFFF',
                  border: '1px solid var(--lavender-200)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '0.86rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Globe size={18} color="#6D28D9" style={{ flexShrink: 0 }} />
                <span>
                  Working with local businesses in <strong>India, USA, Canada & Australia</strong>.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Smart Enquiry Form */}
          <div className="glass-card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Request Your Free Business Preview</h2>
            <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Fill this out and see your submission appear live inside the Mini CRM.
            </p>

            {submittedLead && (
              <div
                style={{
                  background: '#ECFDF5',
                  border: '1px solid #86EFAC',
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#166534', fontWeight: 800 }}>
                  <CheckCircle2 size={18} />
                  Enquiry Logged! Thank you, {submittedLead.name}.
                </div>
                <div style={{ fontSize: '0.86rem', color: '#14532D' }}>
                  Your enquiry for <strong>{submittedLead.business_name}</strong> is saved in the
                  Mini CRM. Want an instant reply right now?
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <a
                    href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                      `Hi Parveen! I just submitted an enquiry on logiclayoutai.\nName: ${submittedLead.name}\nBusiness: ${submittedLead.business_name}\nCountry: ${submittedLead.country}\nPackage: ${submittedLead.package_interest}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle size={15} />
                    Send Details on WhatsApp Now
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label className="field-label" htmlFor="c-name">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    className="field-input"
                    placeholder="e.g. Rahul Verma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-biz">
                    Business Name
                  </label>
                  <input
                    id="c-biz"
                    className="field-input"
                    placeholder="e.g. Apex Dental Clinic"
                    value={form.business_name}
                    onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label className="field-label" htmlFor="c-phone">
                    WhatsApp / Phone *
                  </label>
                  <input
                    id="c-phone"
                    className="field-input"
                    placeholder="+91 ... / +1 ..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-email">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    className="field-input"
                    placeholder="you@business.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label className="field-label" htmlFor="c-country">
                    Country
                  </label>
                  <select
                    id="c-country"
                    className="field-select"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="c-pkg">
                    Package Interest
                  </label>
                  <select
                    id="c-pkg"
                    className="field-select"
                    value={form.package_interest}
                    onChange={(e) => setForm({ ...form, package_interest: e.target.value })}
                  >
                    <option value="Starter AI Website">Starter AI Website</option>
                    <option value="Growth Lead Engine">Growth Lead Engine (Popular)</option>
                    <option value="Custom Automation Suite">Custom Automation Suite</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="c-msg">
                  Tell us about your business or Google Maps link
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  className="field-textarea"
                  placeholder="Share your business niche, city, or current website link..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={16} />
                <span>{submitting ? 'Logging Enquiry...' : 'Submit & Request Free Preview'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
