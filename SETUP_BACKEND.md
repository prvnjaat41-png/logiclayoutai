# logiclayoutai — No-Code Backend & Deployment Guide

Your portfolio website works immediately in **Demo Mode** out of the box. Whenever you are ready to connect your real **Supabase** database (and later optional Gemini AI + Email + WhatsApp automation), follow these simple steps—zero coding required!

---

## Step 1: Connect Your Supabase Mini CRM (Free)

1. Log into [supabase.com](https://supabase.com) and open (or create) a project.
2. In the left sidebar, click **SQL Editor** -> **New query**.
3. Open `supabase/schema.sql` from this project, copy everything, paste it into the Supabase SQL Editor, and click **Run**.
4. Lock Signups so only *you* can log into your Mini CRM:
   - Go to **Authentication** -> **Providers** -> **Email** -> Turn **OFF** *Enable Sign Ups* (or *Allow new users to sign up*).
   - Go to **Authentication** -> **Users** -> **Add user** -> **Create new user**, and enter your admin email + password.
5. Copy your keys from **Project Settings** -> **API**:
   - `Project URL` -> `VITE_SUPABASE_URL`
   - `anon public` key (or publishable key) -> `VITE_SUPABASE_ANON_KEY`

---

## Step 2: Deploy Free on Vercel

1. Push this folder to GitHub (or import via Vercel).
2. In Vercel **Project Settings -> Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Click **Deploy**! Your Contact form and Admin Mini CRM are now live in production.

---

## Step 3: Optional Free Upgrades (Whenever You're Ready)

Add any of these Environment Variables in **Vercel** (and redeploy) to turn on extra automation automatically:

- **Live Gemini AI Receptionist:** Create a free key at [aistudio.google.com](https://aistudio.google.com) and add `GEMINI_API_KEY` in Vercel.
- **Automated Emails (Owner Alert + Customer Auto-Reply):** Create a free account at [resend.com](https://resend.com) and add `RESEND_API_KEY` + `OWNER_NOTIFICATION_EMAIL`.
- **Hands-Free WhatsApp Automation:** When you later connect Make.com, n8n, or a WhatsApp Business API tool (AiSensy / Wati), paste your webhook URL into `WHATSAPP_WEBHOOK_URL`.

---

## Editing Your Pricing, Testimonials & Custom Domain SEO
- Open `src/config/siteConfig.js` and update `email`, `PREVIOUS_WORK`, `PRICING_TIERS`, or `TESTIMONIAL_PLACEHOLDERS` anytime.
- When you connect a custom domain (e.g., `https://logiclayoutai.com`), replace `https://logiclayoutai.vercel.app` inside `index.html`, `public/robots.txt`, `public/sitemap.xml`, and set `VITE_SITE_URL` in Vercel Environment Variables.
