# Qorvaynology®

Official website for **Qorvaynology®**, the design and technology studio of **QORVAYN** (founded 10 March 2026 in Bangladesh; studio launched November 2026).

- **Live Site:** https://www.qorvaynology.com/
- **Parent Platform:** https://www.qorvayn.tech/
- **Contact:** qorvaynology@gmail.com · https://cal.com/qorvaynology

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static prerendering)
- **UI:** React 19, TypeScript 5.8, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono via `next/font/google`
- **Hosting:** Vercel (AVIF/WebP image optimization, strict security headers, HSTS preload)

## Indexable Routes & SEO Endpoints

- `/` — Studio homepage (overview, services, work, USD/BDT pricing calculator, method, team, studio notes, FAQ, project brief form)
- `/projects/[slug]` — Statically generated case study pages (`orbyn`, `qorvayn-ecosystem`, `snowvayn-sunvayn`, `qorvaynology-continuum`, `aether-clinic-concept`)
- `/insights/[slug]` — Statically generated Studio Note articles (`inside-orbyn-realtime-stack`, `continuum-identity-system`, `qorvayn-way-of-building`)
- `/sitemap.xml` — Dynamic XML sitemap covering all canonical pages
- `/robots.txt` — RFC 9309 crawl policy with named AI search crawler groups and `Content-Signal` declarations
- `/llms.txt` & `/index.md` — Structured studio summary and Markdown alternate
- `/manifest.webmanifest` — Web app manifest and icon set

## Local Development

```bash
npm install
npm run dev
```

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment Variables (Vercel)

Configure one email provider in Vercel Project Settings → Environment Variables so `/api/contact` delivers project briefs directly to `qorvaynology@gmail.com`:

- `RESEND_API_KEY` (recommended) and optional `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
- Or `FORMSPREE_FORM_ID` / `FORMSPREE_ENDPOINT`
