# Point Albania

Premium multilingual travel guide and curated vendor platform for Albania.
Built with Astro + TypeScript + Tailwind. Static output, no WordPress, no PHP.

## Local development

```bash
npm install
npm run dev
npm run build
```

## Structure

- `src/i18n/` — 7 languages (`en`, `sq`, `fr`, `it`, `de`, `ru`, `he`) + Hebrew RTL
- `src/data/vendors.ts` — all vendor profiles (edit here to add real partners)
- `src/pages/[lang]/` — traveler pages, `vendors/` directory + detail pages, `for-vendors/`
- `public/images/` — original Point Albania photography and logo files

## Deploy

Push to GitHub → Coolify (Dockerfile, port 80) → `https://pointalbania.com`.
