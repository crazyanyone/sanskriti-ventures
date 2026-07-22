# Sanskriti Ventures

Corporate gifting website for **Sanskriti Ventures** — catalog browsing and a frontend-only enquire form.

## Live site

After GitHub Pages is enabled, the site is available at:

`https://<your-github-username>.github.io/sanskriti-ventures/`

## Features

- Brand landing page with featured categories
- Extensible catalog (Gyftyx-style categories)
- Category pages with sample products
- Enquire / reach-out form (client-side confirmation for now)
- Placeholder contact details
- Deployed via GitHub Actions → GitHub Pages

## Develop

```bash
npm install
npm run dev
```

Local preview of the production build (includes the `/sanskriti-ventures/` base path):

```bash
npm run build
npm run preview
```

## Admin

Open `/admin/login` (on GitHub Pages: `/sanskriti-ventures/admin/login`).

Default password: `sanskriti2026`  
Override by setting `VITE_ADMIN_PASSWORD` in a `.env` file (see `.env.example`) and rebuilding.

From admin you can:

- Add / edit / delete categories and products
- Upload images or paste image URLs
- Export / import catalog JSON
- Reset to the original seeded catalog

Catalog edits are stored in the browser (`localStorage`) so they appear on the public site for that browser. For shared cloud storage later, we can connect Supabase or similar.
