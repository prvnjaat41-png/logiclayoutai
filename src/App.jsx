import React, { useState, useEffect } from 'react';
import { CircuitBackground } from './components/CircuitBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AiReceptionistWidget } from './components/AiReceptionistWidget';
import { HomePage } from './pages/HomePage';
import { DemosPage } from './pages/DemosPage';
import { PricingPage } from './pages/PricingPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminCrmPage } from './pages/AdminCrmPage';
import { PAGE_SEO, SITE_BASE_URL, getPageFromLocation } from './config/seoConfig';

function updateMetaTag(selector, attrName, attrValue, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function App() {
  const [activePage, setActivePage] = useState(() => getPageFromLocation());

  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Dynamically update document title, meta description, robots, canonical, and Open Graph tags per page
  useEffect(() => {
    const seo = PAGE_SEO[activePage] || PAGE_SEO.home;
    const fullUrl = `${SITE_BASE_URL}${seo.path}`;

    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    updateMetaTag('meta[name="robots"]', 'name', 'robots', seo.robots);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', fullUrl);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }, [activePage]);

  const handleNavigate = (pageId) => {
    const normalized = pageId === 'crm' ? 'admin' : pageId;
    const seo = PAGE_SEO[normalized] || PAGE_SEO.home;
    setActivePage(normalized);

    if (window.location.pathname !== seo.path || window.location.hash) {
      window.history.pushState({}, '', seo.path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <CircuitBackground />
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="main-content">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'demos' && <DemosPage onNavigate={handleNavigate} />}
        {activePage === 'pricing' && <PricingPage onNavigate={handleNavigate} />}
        {activePage === 'testimonials' && <TestimonialsPage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactPage />}
        {(activePage === 'admin' || activePage === 'crm') && <AdminCrmPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <AiReceptionistWidget />
    </div>
  );
}

export default App;
