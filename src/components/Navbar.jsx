import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'demos', path: '/demos', label: 'Live Demos' },
  { id: 'pricing', path: '/pricing', label: 'Pricing' },
  { id: 'testimonials', path: '/testimonials', label: 'Testimonials' },
  { id: 'about', path: '/about', label: 'About' },
  { id: 'contact', path: '/contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e, pageId) => {
    e.preventDefault();
    onNavigate(pageId);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Logo onClick={() => { onNavigate('home'); setMenuOpen(false); }} />

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.path}
                className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a
              href="/contact"
              className="btn btn-sm btn-primary hide-mobile"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              <span>Free Preview</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              style={{ textAlign: 'left', padding: '12px 14px', fontSize: '1rem' }}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/contact"
            className="btn btn-primary btn-sm"
            style={{ marginTop: 6 }}
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span>Get a Free Preview</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </>
  );
}
