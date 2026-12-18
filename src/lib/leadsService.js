import { supabase, isSupabaseConfigured } from './supabaseClient';

const LOCAL_STORAGE_KEY = 'logiclayoutai_demo_leads_v1';

const SEED_LEADS = [
  {
    id: 'demo-1',
    name: 'Dr. Ananya Sharma',
    business_name: 'BrightSmile Dental Care',
    country: 'India',
    niche: 'Dental Clinic',
    phone: '+91 98112 44510',
    email: 'ananya@brightsmile.in',
    package_interest: 'Growth Lead Engine',
    source: 'AI Receptionist',
    status: 'New',
    message: 'Need a 24/7 AI receptionist + WhatsApp booking alerts for our clinic in Gurugram.',
    created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Marcus Vance',
    business_name: 'Vance Roofing & Solar',
    country: 'USA',
    niche: 'Home Services',
    phone: '+1 512 555 0184',
    email: 'marcus@vanceroofing.com',
    package_interest: 'Growth Lead Engine',
    source: 'Contact Form',
    status: 'Contacted',
    message: 'Saw your 3D showcase demo. Want Google reviews synced and a simple Mini CRM.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Neha Patel',
    business_name: 'Aura Luxe Salon',
    country: 'Canada',
    niche: 'Salon & Spa',
    phone: '+1 416 555 0149',
    email: 'neha@auraluxe.ca',
    package_interest: 'Custom Automation Suite',
    source: 'Live Demo Simulator',
    status: 'Won',
    message: 'Looking for automated replies for bridal enquiries in Mississauga.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

function readLocalLeads() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(SEED_LEADS));
      return SEED_LEADS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_LEADS;
  }
}

function writeLocalLeads(leads) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

async function notifyServerAutomation(lead) {
  if (!import.meta.env.PROD && import.meta.env.VITE_ENABLE_SERVER_API !== 'true') {
    return;
  }
  try {
    await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
  } catch {
    // Expected when running purely as static preview without serverless /api/lead
  }
}

export async function submitLead(payload) {
  const newLead = {
    name: payload.name?.trim() || 'Website Visitor',
    business_name: payload.business_name?.trim() || 'Local Business',
    country: payload.country || 'India',
    niche: payload.niche || 'General',
    phone: payload.phone?.trim() || '',
    email: payload.email?.trim() || '',
    package_interest: payload.package_interest || 'Growth Lead Engine',
    source: payload.source || 'Contact Form',
    status: 'New',
    message: payload.message?.trim() || '',
  };

  // Always save to local demo store so Demo CRM works seamlessly
  const localItem = {
    ...newLead,
    id: `lead-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  const existing = readLocalLeads();
  writeLocalLeads([localItem, ...existing]);

  // Fire optional serverless email / WhatsApp webhook if deployed
  notifyServerAutomation(newLead);

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('leads').insert([newLead]);
    if (error) {
      console.warn('Supabase insert error (saved locally as fallback):', error.message);
      return { ok: true, mode: 'local-fallback', lead: localItem, warning: error.message };
    }
    return { ok: true, mode: 'supabase', lead: localItem };
  }

  return { ok: true, mode: 'demo', lead: localItem };
}

export async function getLeads({ forceDemo = false } = {}) {
  if (!forceDemo && isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data || [];
  }

  return readLocalLeads();
}

export async function updateLeadStatus(id, status, { forceDemo = false } = {}) {
  if (!forceDemo && isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', id);

    if (error) throw new Error(error.message);
    return;
  }

  const next = readLocalLeads().map((lead) =>
    lead.id === id ? { ...lead, status } : lead
  );
  writeLocalLeads(next);
}

export async function removeLead(id, { forceDemo = false } = {}) {
  if (!forceDemo && isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('leads').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const next = readLocalLeads().filter((lead) => lead.id !== id);
  writeLocalLeads(next);
}
