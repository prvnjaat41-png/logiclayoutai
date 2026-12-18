import React from 'react';
import { MessageCircle, Instagram, Mail, Globe } from 'lucide-react';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'demos', path: '/demos', label: 'Live Niche Demos' },
  { id: 'pricing', path: '/pricing', label: 'Pricing Plans' },
  { id: 'testimonials', path: '/testimonials', label: 'Testimonials' },
  { id: 'about', path: '/about', label: 'About Parveen' },
  { id: 'contact', path: '/contact', label: 'Contact & Free Preview' },
];

export function Footer({ onNavigate }) {
  const handleLinkClick = (e, pageId) => {
    e.preventDefault();
    onNavigate(pageId);
  };

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid var(--lavender-200)',
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        padding: '48px 0 32px',
        marginTop: 40,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 32,
            marginBottom: 36,
          }}
        >
          <div>
            <Logo onClick={() => onNavigate('home')} />
            <p style={{ color: 'var(--ink-secondary)', marginTop: 14, fontSize: '0.92rem' }}>
              Turning local business websites across India, USA, Canada &amp; Australia into 24/7 AI
              Lead Machines—built by <strong>{SITE_CONFIG.founderName}</strong>.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
              <Globe size={15} color="#6D28D9" />
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--violet-darker)' }}>
                Serving India · USA · Canada · Australia
              </span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 14 }}>Pages</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {FOOTER_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 14 }}>Direct Connect</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ justifyContent: 'flex-start' }}
              >
                <MessageCircle size={16} />
                WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start' }}
              >
                <Instagram size={16} color="#6D28D9" />
                Instagram: {SITE_CONFIG.contact.instagramHandle}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start' }}
              >
                <Mail size={15} color="#6D28D9" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(217, 188, 253, 0.5)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
          }}
        >
          <span>
            © {new Date().getFullYear()} <strong>logiclayoutai</strong> · Parveen Mawliya. All rights
            reserved.
          </span>
          <span>24/7 AI Receptionist · 3D Visuals · Local SEO · Mini CRM</span>
        </div>
      </div>
    </footer>
  );
}
