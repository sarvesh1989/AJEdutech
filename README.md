# AJ Edutech — Website & Admission System

Premium EdTech website + lead management for **AJ EDUTECH PRIVATE LIMITED**
Stack: React 19 + Vite, React Router, Tailwind CSS v4, Framer Motion, Lucide, Supabase.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Before going live — fill in real details

| What | Where |
| --- | --- |
| Phone, WhatsApp number, email, address, map | `src/data/site.js` |
| Course durations (currently "Flexible batches" for all except AI) | `src/data/courses.js` → `duration` |
| Course content, modules, FAQs | `src/data/courses.js` |
| Projects gallery | `src/data/projects.js` |
| Genuine student testimonials (placeholders shown until added) | `src/data/testimonials.js` |
| Domain (sitemap, robots, SEO) | `src/data/site.js`, `public/sitemap.xml`, `public/robots.txt`, `index.html` |

## Pages

`/` · `/courses` · `/courses/:slug` (6 courses) · `/projects` · `/course-finder` · `/about` · `/contact` · `/blog`
Admin: `/admin` · `/admin/leads` · `/admin/courses`

## Database (Supabase)

Without Supabase the site runs in **demo mode**: enquiries are stored only in the visitor's browser, and `/admin` opens without a password. Use this only for testing.

To go live:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor (tables, indexes, Row Level Security, demo→lead trigger).
3. Create an admin user in **Authentication → Users**, then:
   `insert into public.admins (user_id) values ('<that user's uuid>');`
4. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   Add the same variables in Vercel → Project → Environment Variables.

Security model: the public can only **insert** enquiries and demo bookings. Reading or editing leads requires a signed-in user listed in `admins`.

## Deploy (Vercel)

Import the repo in Vercel (framework: Vite). `vercel.json` already rewrites all routes to `index.html`.
