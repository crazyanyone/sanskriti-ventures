# Sanskriti Ventures

Corporate gifting website for **Sanskriti Ventures** — catalog, filters, and enquiry form backed by Supabase.

## Architecture

| Layer | Service |
|--------|---------|
| Hosting | **Vercel** (static Vite + React SPA) |
| Database | **Supabase** (Postgres + RLS) |

Vercel hosts the site. Supabase stores categories, products, occasions, and enquiries. (Vercel does not replace your database — keep using the linked Supabase project.)

## Live site (Vercel)

1. Install the [Vercel CLI](https://vercel.com/docs/cli) or use the dashboard import.
2. Set these **Environment Variables** in the Vercel project (Production + Preview):

```
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key
VITE_ADMIN_PASSWORD=your_admin_password
```

3. Deploy:

```bash
npx vercel          # preview
npx vercel --prod   # production
```

Or connect the GitHub repo in [vercel.com/new](https://vercel.com/new) for automatic deploys on push.

## Develop

```bash
npm install
cp .env.example .env   # fill Supabase keys
npm run dev
```

```bash
npm run build
npm run preview
```

## Admin

Open `/admin/login`.

Default password: `sanskriti2026` (override with `VITE_ADMIN_PASSWORD`).

When Supabase is connected, the public catalog loads from the cloud. Admin cloud writes land after Auth is wired.

## Supabase

Schema + seed: `supabase/schema.sql`, `supabase/seed_products.sql`

Project already linked in this repo when using the Supabase CLI (`supabase link`).
