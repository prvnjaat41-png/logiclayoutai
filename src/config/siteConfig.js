// Central site configuration — edit contact placeholders, pricing, or testimonials here anytime.

export const SITE_CONFIG = {
  brandName: 'logiclayoutai',
  founderName: 'Parveen Mawliya',
  founderRole: 'AI Educator & Founder of logiclayoutai',
  tagline: 'Zero-Missed-Lead AI Websites for Local Businesses',
  markets: ['India', 'USA', 'Canada', 'Australia'],
  contact: {
    whatsappDisplay: '+91 8814910232',
    whatsappRaw: '918814910232',
    whatsappUrl: 'https://wa.me/918814910232',
    instagramHandle: '@logiclayout.ai',
    instagramUrl: 'https://instagram.com/logiclayout.ai',
    email: 'logiclayoutai@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/parveen-mawliya',
  },
  demoCrmPasscode: 'logic2026',
};

export const PREVIOUS_WORK = [
  {
    id: 'work-1',
    title: 'Featured Project #1 — Local Business AI Website',
    niche: 'Dental / Healthcare',
    location: 'India · Live Build',
    summary:
      'Replace with your real project summary—responsive layout, 24/7 AI Receptionist, Google Maps reviews, and automated enquiry capture.',
    tags: ['24/7 AI Receptionist', 'Local SEO', 'Google Reviews'],
    liveUrl: '',
    statusLabel: 'Add Live Link in siteConfig.js',
  },
  {
    id: 'work-2',
    title: 'Featured Project #2 — 3D Service Showcase',
    niche: 'Real Estate / Home Services',
    location: 'USA / Canada Ready',
    summary:
      'Replace with your real project summary—interactive 3D cards, high-speed mobile design, and private Mini CRM lead tracking.',
    tags: ['3D Visuals', 'Mini CRM', 'Lead Automation'],
    liveUrl: '',
    statusLabel: 'Add Live Link in siteConfig.js',
  },
  {
    id: 'work-3',
    title: 'Featured Project #3 — Booking & WhatsApp Flow',
    niche: 'Salon / Wellness / Cafe',
    location: 'Australia / Global Ready',
    summary:
      'Replace with your real project summary—mobile-first conversion landing page with instant WhatsApp booking handoff.',
    tags: ['WhatsApp Sync', 'Mobile-First', 'Fast Load'],
    liveUrl: '',
    statusLabel: 'Add Live Link in siteConfig.js',
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter AI Website',
    badge: 'Best for Getting Online Fast',
    originalPrice: '$888',
    priceUsd: '$799',
    discountBadge: '10% OFF',
    billingNote: 'One-time setup · Price shown after 10% off',
    description:
      'A fast, mobile-first local business website built to build instant Google trust and capture every enquiry.',
    features: [
      'Responsive custom design in your brand colors',
      '24/7 AI Receptionist trained on your business FAQs',
      'Google Maps 5-Star Reviews showcase section',
      'Complete on-page Local SEO foundation',
      'Enquiry form with instant Email alert',
      '1-click WhatsApp chat integration',
    ],
    highlighted: false,
  },
  {
    id: 'growth',
    name: 'Growth Lead Engine',
    badge: 'Most Popular',
    originalPrice: '$1,110',
    priceUsd: '$999',
    discountBadge: '10% OFF',
    billingNote: 'One-time setup · Price shown after 10% off',
    description:
      'Our flagship Zero-Missed-Lead system with 3D interactive visuals, private Mini CRM, and automated follow-ups.',
    features: [
      'Everything in Starter AI Website',
      '3D Interactive photos, service cards & media showcase',
      'Password-Protected Mini CRM Admin Dashboard',
      'Automated Email notifications & customer auto-replies',
      'WhatsApp lead alert + 1-click CRM WhatsApp reply',
      'Priority speed optimization & Google Business alignment',
    ],
    highlighted: true,
  },
  {
    id: 'custom',
    name: 'Custom Automation Suite',
    badge: 'Multi-Location & Scale',
    originalPrice: null,
    priceUsd: 'Custom Quote',
    discountBadge: null,
    billingNote: 'Tailored to your workflow & API volume',
    description:
      'Full hands-free WhatsApp Business API automation, custom booking workflows, and multi-branch CRM.',
    features: [
      'Everything in Growth Lead Engine',
      'Official WhatsApp Business API automated replies',
      'Live Gemini / OpenAI API Receptionist integration',
      'Custom appointment calendar & multi-staff CRM access',
      'Monthly SEO & conversion optimization support',
      'Dedicated 1-on-1 training for your staff',
    ],
    highlighted: false,
  },
];

export const NICHE_DEMOS = [
  {
    id: 'dental',
    businessName: 'SmileCraft Dental Studio',
    niche: 'Dental & Medical Clinic',
    location: 'Delhi / Toronto Ready',
    rating: '4.9',
    reviewCount: '318 Google Reviews',
    headline: 'Painless Smile Care, Booked in 15 Seconds — Even at Midnight.',
    subheadline:
      '3D treatment showcase, verified patient Google reviews, and a 24/7 AI Dental Receptionist that books appointments directly into your clinic Mini CRM.',
    accentTag: 'High-Ticket Healthcare',
    services: [
      { title: '3D Invisible Aligners', price: 'Free 3D Scan Consult', duration: '30 mins' },
      { title: 'Laser Whitening', price: 'Same-Day Results', duration: '45 mins' },
      { title: 'Emergency Tooth Care', price: '24/7 AI Triage', duration: 'Priority Slot' },
    ],
    reviews: [
      {
        author: 'Aarav Mehta',
        time: '2 weeks ago',
        text: 'Booked my aligner consultation at 11:30 PM via their AI receptionist and got an instant confirmation message!',
      },
      {
        author: 'Priya Nair',
        time: '1 month ago',
        text: 'Super clean clinic website—seeing the 3D treatment guide and real patient reviews gave me total confidence.',
      },
    ],
    aiWelcome:
      "Hi! I'm Aria, SmileCraft Dental's 24/7 AI Receptionist. Ask me about aligners, teeth whitening, clinic timings, or say 'book' to reserve a slot!",
    aiQuickReplies: [
      'What are clinic timings?',
      'Do you offer invisible aligners?',
      'Book a consultation',
    ],
  },
  {
    id: 'realestate',
    businessName: 'Apex Skyline Realty',
    niche: 'Real Estate & Property',
    location: 'Gurugram / Austin / Sydney Ready',
    rating: '4.8',
    reviewCount: '204 Google Reviews',
    headline: 'Qualify Serious Property Buyers 24/7 Without Missing a Call.',
    subheadline:
      'Interactive 3D property cards, neighborhood SEO pages, verified buyer reviews, and an AI Property Concierge that logs budget & unit preferences into your Mini CRM.',
    accentTag: 'High-Value Lead Capture',
    services: [
      { title: '3D Virtual Walkthroughs', price: 'Interactive Floorplans', duration: 'Instant View' },
      { title: 'Buyer Budget Qualifier', price: 'AI Pre-Screening', duration: '60 sec flow' },
      { title: 'Site Visit Scheduler', price: 'WhatsApp Alert Sync', duration: 'Same Day' },
    ],
    reviews: [
      {
        author: 'Daniel Brooks',
        time: '1 week ago',
        text: 'The interactive tour let us shortlist 2 apartments before even stepping out. Agent followed up on WhatsApp in 2 minutes.',
      },
      {
        author: 'Rohan Kapoor',
        time: '3 weeks ago',
        text: 'Finally a real estate site where someone actually replies instantly instead of leaving enquiries in limbo.',
      },
    ],
    aiWelcome:
      "Welcome to Apex Skyline Realty! Looking to buy, rent, or schedule a 3D property tour? Tell me your preferred area or budget.",
    aiQuickReplies: [
      'Show 3BHK / luxury listings',
      'Schedule a site visit',
      'How fast do agents respond?',
    ],
  },
  {
    id: 'salon',
    businessName: 'Velvet Aura Salon & Spa',
    niche: 'Beauty, Salon & Wellness',
    location: 'Mumbai / Vancouver / Melbourne Ready',
    rating: '4.9',
    reviewCount: '412 Google Reviews',
    headline: 'Turn Instagram Profile Visitors Into Confirmed Chair Bookings.',
    subheadline:
      'Interactive lookbook gallery, glowing Google Maps proof, local SEO for "best salon near me", and instant automated WhatsApp/Email booking confirmations.',
    accentTag: 'Local Walk-In & Repeat Engine',
    services: [
      { title: 'Signature Keratin & Gloss', price: '3D Lookbook Preview', duration: '90 mins' },
      { title: 'Bridal & Event Styling', price: 'AI Package Matcher', duration: 'Custom' },
      { title: 'Express Glow Facial', price: 'Instant Slot Booking', duration: '45 mins' },
    ],
    reviews: [
      {
        author: 'Simran Kaur',
        time: '5 days ago',
        text: 'Found them on Google Maps, asked the AI chat about bridal slots at midnight, and my appointment was confirmed right away!',
      },
      {
        author: 'Chloe Martin',
        time: '3 weeks ago',
        text: 'Love how easy it is to browse before-and-after styles and book without calling 3 times.',
      },
    ],
    aiWelcome:
      "Hey gorgeous! I'm Velvet Aura's 24/7 AI Receptionist. Ask about hair, skin, bridal packages, or book your chair slot anytime.",
    aiQuickReplies: [
      'Bridal package pricing?',
      'Weekend slot availability',
      'Book an appointment',
    ],
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 1,
    category: 'Local Business Demo Feedback (Placeholder)',
    name: 'Dr. R. Sharma',
    business: 'Dental Clinic Owner · India',
    rating: 5,
    metric: '100% After-Hours Enquiries Captured',
    quote:
      '[Placeholder] Before logiclayoutai, patients messaging after 8 PM went to competitors on Google Maps. Now our AI receptionist answers treatment questions and sends enquiries straight to my WhatsApp and dashboard.',
  },
  {
    id: 2,
    category: 'International Outreach Slot (Placeholder)',
    name: 'Michael T.',
    business: 'Home Remodeling · Canada',
    rating: 5,
    metric: '3.2x Faster Lead Response',
    quote:
      '[Placeholder] Cleanest website upgrade we have done. Having our Google 5-star reviews front and center plus a simple password-protected dashboard without paying for 5 different tools was a game changer.',
  },
  {
    id: 3,
    category: 'AI Educator Credibility (Placeholder)',
    name: 'Ananya Verma',
    business: 'Freelance Designer & Workshop Student',
    rating: 5,
    metric: 'AI Workflow Mentee',
    quote:
      '[Placeholder] Parveen explains AI workflows so clearly that even non-coders can see real business value immediately. His attention to practical automation is unmatched.',
  },
];
