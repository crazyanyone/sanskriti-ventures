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

## Extending the catalog

- Categories: `src/data/categories.ts`
- Products: `src/data/products.ts`
- Contact placeholders: `src/data/contact.ts`
