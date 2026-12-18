import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  Unlock,
  Search,
  MessageCircle,
  Mail,
  Trash2,
  RefreshCw,
  LogOut,
  Database,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { getLeads, updateLeadStatus, removeLead } from '../lib/leadsService';

export function AdminCrmPage() {
  const [authMode, setAuthMode] = useState(null); // 'demo' | 'supabase' | null
  const [passcode, setPasscode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const loadData = useCallback(async (mode) => {
    setLoading(true);
    try {
      const data = await getLeads({ forceDemo: mode === 'demo' });
      setLeads(data);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data?.session) {
          setAuthMode('supabase');
          loadData('supabase');
        }
      });
    }
  }, [loadData]);

  const handleDemoUnlock = (e) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.trim() === SITE_CONFIG.demoCrmPasscode) {
      setAuthMode('demo');
      loadData('demo');
    } else {
      setAuthError(`Incorrect passcode. Use "${SITE_CONFIG.demoCrmPasscode}" for Demo Mode.`);
    }
  };

  const handleSupabaseLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(error.message);
      return;
    }
    setAuthMode('supabase');
    loadData('supabase');
  };

  const handleLogout = async () => {
    if (authMode === 'supabase' && supabase) {
      await supabase.auth.signOut();
    }
    setAuthMode(null);
    setPasscode('');
    setLeads([]);
  };

  const handleStatusChange = async (id, nextStatus) => {
    await updateLeadStatus(id, nextStatus, { forceDemo: authMode === 'demo' });
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: nextStatus } : l)));
  };

  const handleDelete = async (id) => {
    await removeLead(id, { forceDemo: authMode === 'demo' });
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const filteredLeads = leads.filter((l) => {
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const q = searchTerm.toLowerCase();
    const matchesQuery =
      !q ||
      l.name?.toLowerCase().includes(q) ||
      l.business_name?.toLowerCase().includes(q) ||
      l.country?.toLowerCase().includes(q) ||
      l.niche?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!authMode) {
    return (
      <section className="section" style={{ paddingTop: 44 }}>
        <div className="container" style={{ maxWidth: 480 }}>
          <div className="section-header" style={{ marginBottom: 24 }}>
            <div className="pill-badge">
              <Lock size={14} />
              Private Owner Portal
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              logiclayoutai <span className="gradient-text">Admin CRM</span>
            </h1>
            <p className="section-subtitle">
              Sign in with your Supabase Admin credentials to view and manage client leads.
            </p>
          </div>

          {authError && (
            <div
              style={{
                background: '#FEE2E2',
                border: '1px solid #FCA5A5',
                color: '#991B1B',
                padding: '12px 16px',
                borderRadius: 14,
                marginBottom: 20,
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              {authError}
            </div>
          )}

          {isSupabaseConfigured ? (
            <form
              onSubmit={handleSupabaseLogin}
              className="glass-card"
              style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Database size={22} color="#6D28D9" />
                <h2 style={{ fontSize: '1.22rem' }}>Supabase Admin Login</h2>
              </div>
              <div>
                <label className="field-label" htmlFor="sb-email">
                  Admin Email
                </label>
                <input
                  id="sb-email"
                  type="email"
                  className="field-input"
                  placeholder="logiclayoutai@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="sb-pass">
                  Admin Password
                </label>
                <input
                  id="sb-pass"
                  type="password"
                  className="field-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <Lock size={16} />
                Sign In to Admin CRM
              </button>
            </form>
          ) : (
            <form
              onSubmit={handleDemoUnlock}
              className="lavender-surface"
              style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShieldCheck size={22} color="#6D28D9" />
                <h2 style={{ fontSize: '1.22rem' }}>Local Fallback Admin</h2>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Supabase environment variables are not configured in this build. Enter local
                passcode to preview stored demo leads.
              </p>
              <div>
                <label className="field-label" htmlFor="demo-pass">
                  Passcode
                </label>
                <input
                  id="demo-pass"
                  type="password"
                  className="field-input"
                  placeholder="Enter passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <Unlock size={16} />
                Unlock Local CRM
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === 'New').length;
  const wonCount = leads.filter((l) => l.status === 'Won').length;

  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="container">
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <div className="pill-badge">
              <Database size={14} />
              {authMode === 'supabase' ? 'Live Supabase Production CRM' : 'Interactive Demo CRM Mode'}
            </div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)', marginTop: 10 }}>
              Mini CRM Lead Dashboard
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => loadData(authMode)}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
              <LogOut size={14} />
              Lock Dashboard
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid-3" style={{ marginBottom: 24 }}>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
              Total Captured Leads
            </div>
            <div className="font-display" style={{ fontSize: '2rem', marginTop: 4 }}>
              {totalCount}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
              New / Needs Follow-Up
            </div>
            <div className="font-display" style={{ fontSize: '2rem', marginTop: 4, color: '#6D28D9' }}>
              {newCount}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
              Converted / Won
            </div>
            <div className="font-display" style={{ fontSize: '2rem', marginTop: 4, color: '#16A34A' }}>
              {wonCount}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          className="glass-card"
          style={{
            padding: 16,
            marginBottom: 18,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 380 }}>
            <Search
              size={16}
              color="#6C5D85"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="field-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search name, business, country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['All', 'New', 'Contacted', 'Won'].map((st) => (
              <button
                key={st}
                type="button"
                className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Leads Table */}
        <div className="crm-table-wrap">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Lead & Business</th>
                <th>Country / Source</th>
                <th>Requirement</th>
                <th>Status</th>
                <th>1-Click Follow-Up</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 28 }}>
                    Loading leads...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 28, color: 'var(--ink-muted)' }}>
                    No matching leads yet. Submit a test enquiry from the Contact page or AI Receptionist!
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const cleanDigits = (lead.phone || '').replace(/[^\d]/g, '');
                  const waReplyUrl = cleanDigits
                    ? `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
                        `Hi ${lead.name}, this is Parveen from logiclayoutai regarding your enquiry for ${lead.business_name}. I have prepared a custom AI website idea for you—when is a good time to share?`
                      )}`
                    : null;

                  return (
                    <tr key={lead.id}>
                      <td>
                        <div style={{ fontWeight: 800 }}>{lead.name}</div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                          {lead.business_name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                          {lead.phone} {lead.email ? `· ${lead.email}` : ''}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{lead.country || 'India'}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          {lead.source || 'Website'}
                        </div>
                      </td>
                      <td style={{ maxWidth: 260 }}>
                        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--violet-darker)' }}>
                          {lead.package_interest || 'Growth Lead Engine'}
                        </div>
                        <div style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                          {lead.message || '—'}
                        </div>
                      </td>
                      <td>
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status || 'New'}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          className={`status-pill ${
                            lead.status === 'Won'
                              ? 'status-won'
                              : lead.status === 'Contacted'
                              ? 'status-contacted'
                              : 'status-new'
                          }`}
                          style={{ border: 'none', cursor: 'pointer' }}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Won">Won</option>
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {waReplyUrl && (
                            <a
                              href={waReplyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-whatsapp btn-sm"
                              style={{ padding: '6px 10px', fontSize: '0.78rem' }}
                            >
                              <MessageCircle size={13} />
                              WhatsApp
                            </a>
                          )}
                          {lead.email && (
                            <a
                              href={`mailto:${lead.email}?subject=${encodeURIComponent(
                                `Your Custom AI Website Preview — logiclayoutai`
                              )}`}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '6px 10px', fontSize: '0.78rem' }}
                            >
                              <Mail size={13} />
                              Email
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(lead.id)}
                            aria-label="Delete lead"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '6px 9px', color: '#DC2626' }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
