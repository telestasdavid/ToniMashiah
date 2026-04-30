# Cookie Monster — Toni Mashiah

Professional culinary platform for Toni Mashiah (מפלצת העוגיות).
Hebrew-first (RTL), bilingual (HE canonical / EN curated).

## Stack

- **Next.js 15** App Router · React 19 · TypeScript strict
- **Tailwind CSS** + `tailwindcss-rtl`
- **Sanity v3** headless CMS
- **Vercel** + **Cloudflare** (WAF, bot mgmt)
- **Mux** video · **Algolia** search · **Beehiiv** newsletter

## Develop

```bash
npm install
cp .env.example .env.local   # fill values
npm run dev
```

Visit `http://localhost:3000` (Hebrew default) and `http://localhost:3000/en`.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | Next/ESLint |
| `npm run test:schema` | Validate JSON-LD on recipe pages |
| `npm run test:redirects` | Verify 301 manifest |
| `npm run test:a11y` | Pa11y CI WCAG 2.2 AA scan |
| `npm run migrate:blogspot` | Import Blogspot Atom XML to Sanity |

## Architecture

See `/memories/session/plan.md` (or attached plan doc) for full architecture.
