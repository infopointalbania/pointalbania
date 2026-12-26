# Point Albania

Premium multilingual travel guide and curated vendor platform for Albania.
Built with Astro + TypeScript + Tailwind, SSR on Node, with a built-in SQLite database on your VPS. No WordPress, no PHP, no external database service.

## Local development

```bash
npm install
npm run dev
npm run build
```

The SQLite database and uploaded images are stored in `./data` locally (or `/app/data` in Docker). Set `DATA_DIR` to change the location.

On first start the app creates a default admin account and seeds the preview listings from `src/data/vendors.ts`:

- URL: `http://localhost:4321/admin/`
- Username: `admin` (or `ADMIN_USER`)
- Password: `PointAlbania2026!` (or `ADMIN_PASSWORD`)

**Change the default password in `/admin/` → Settings immediately.**

## Structure

- `src/i18n/` — 7 languages (`en`, `sq`, `fr`, `it`, `de`, `ru`, `he`) + Hebrew RTL
- `src/lib/db.ts` — SQLite schema, queries and seed data
- `src/lib/auth.ts` — admin sessions and password hashing
- `src/data/vendors.ts` — initial preview listings used only to seed an empty database
- `src/pages/admin/` — self-hosted admin dashboard (login, listings editor, applications, settings)
- `src/pages/api/` — admin API, image upload, public vendor application form
- `src/pages/[lang]/` — traveler pages, live vendor directory and detail pages, `for-vendors/`
- `public/images/` — original Point Albania photography and logo files

## Admin dashboard

`/admin/` lets you:
- Add, edit, duplicate, feature and delete business listings
- Upload cover and gallery images (saved in `DATA_DIR/uploads`)
- Edit content in all 7 languages (empty translations fall back to English)
- Review applications sent from `/[lang]/for-vendors/`, reject them or approve & create a listing
- Change the admin password

Changes are live immediately — no rebuild or GitHub commit required.

## Deploy (Coolify)

Push the code to GitHub → Coolify → **Dockerfile** → port **80** → `https://pointalbania.com`.

In Coolify set:
- **Persistent volume:** `/app/data` (keeps `pointalbania.db` and `uploads/` across redeploys)
- **Environment variables:** `ADMIN_USER`, `ADMIN_PASSWORD` (strong password), `DATA_DIR=/app/data`

To back up, copy `/app/data` (the SQLite file plus uploads) to safe storage. GitHub holds only the code, not your business data.
