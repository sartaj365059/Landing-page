# PragMD Billing Website

Premium SaaS-style healthcare RCM marketing + lead generation platform built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and API routes.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Next.js API Routes (`/api/contact`, `/api/lead`, `/api/email`)
- Optional Resend email automation

## Project Structure

```text
app/
  about/
  admin/
  api/
    contact/
    lead/
    email/
  blog/
  book-demo/
  case-studies/
  contact/
  pricing/
  services/
    [slug]/
components/
lib/
storage/
public/
```

## Environment Variables
Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=sartaj365059@gmail.com
NEXT_PUBLIC_CALENDAR_URL=https://cal.com/your-team
LEAD_NOTIFICATION_EMAIL=sartaj365059@gmail.com
RESEND_API_KEY=
RESEND_FROM="PragMD Billing <onboarding@resend.dev>"
ADMIN_DASHBOARD_KEY=change_this_secret
```

## Local Development

```bash
npm install
npm run dev
```

## Vercel Deployment (Step-by-step)
1. Push repository to GitHub.
2. In Vercel, click **Add New Project** and import the repo.
3. Framework preset should auto-detect as **Next.js**.
4. Add all environment variables from `.env.local` in Vercel project settings.
5. Click **Deploy**.
6. Verify:
   - `/` home funnel page
   - `/book-demo` form + calendar CTA
   - `/api/contact`, `/api/lead`, `/api/email` routes

## Scaling Roadmap (toward full SaaS)
- Move lead storage from JSON file to Vercel Postgres/KV for durable production persistence.
- Add authenticated CRM dashboard with role-based access.
- Build workflow automation (scoring, lifecycle stages, task assignment).
- Add integrations (HubSpot, Salesforce, EHR connectors).
- Add analytics pipeline for funnel attribution and cohort-level ROI metrics.
