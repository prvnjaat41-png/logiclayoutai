// Per-page SEO titles, descriptions, clean paths, and robot directives

export const SITE_BASE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || 'https://logiclayoutai.vercel.app';

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'logiclayoutai — 24/7 AI Lead Machine Websites for Local Businesses | Parveen Mawliya',
    description:
      'Turn your local business website into a 24/7 AI Receptionist, 3D showcase, Google Maps reviews hub, complete Local SEO, and private Mini CRM. Serving India, USA, Canada & Australia.',
    robots: 'index, follow',
  },
  demos: {
    path: '/demos',
    title: 'Live AI Website Demos & Previous Work — logiclayoutai',
    description:
      'Explore featured builds and test our interactive Dental, Real Estate, and Salon AI Receptionist demos, 3D visuals, Google Reviews, and lead capture live.',
    robots: 'index, follow',
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing ($799 & $999 — 10% Off) — AI Websites for Local Businesses | logiclayoutai',
    description:
      'Transparent USD pricing for AI-powered local business websites: Starter AI Website ($799) and Growth Lead Engine ($999) after 10% launch discount.',
    robots: 'index, follow',
  },
  testimonials: {
    path: '/testimonials',
    title: 'Client Results & Testimonials — logiclayoutai',
    description:
      'See how local businesses and AI workflow learners work with Parveen Mawliya and logiclayoutai to capture more leads 24/7.',
    robots: 'index, follow',
  },
  about: {
    path: '/about',
    title: 'About Parveen Mawliya — AI Educator & Founder of logiclayoutai',
    description:
      'Meet Parveen Mawliya, AI Educator and founder of logiclayoutai, helping local businesses across India, USA, Canada, and Australia convert leads 24/7.',
    robots: 'index, follow',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Free Custom Website Preview — logiclayoutai',
    description:
      'Request a free custom AI website preview or message Parveen directly on WhatsApp (+91 8814910232), Instagram (@logiclayout.ai), or Gmail (logiclayoutai@gmail.com).',
    robots: 'index, follow',
  },
  admin: {
    path: '/admin',
    title: 'Private Admin CRM — logiclayoutai',
    description: 'Private owner CRM dashboard for logiclayoutai.',
    robots: 'noindex, nofollow',
  },
  crm: {
    path: '/admin',
    title: 'Private Admin CRM — logiclayoutai',
    description: 'Private owner CRM dashboard for logiclayoutai.',
    robots: 'noindex, nofollow',
  },
};

export function getPageFromLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (hash && PAGE_SEO[hash]) {
    return hash === 'crm' ? 'admin' : hash;
  }

  const matchedEntry = Object.entries(PAGE_SEO).find(
    ([key, meta]) => key !== 'crm' && meta.path === pathname
  );
  return matchedEntry ? matchedEntry[0] : 'home';
}
