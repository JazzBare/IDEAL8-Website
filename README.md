# IDEAL8 Group Website

> Technology × Creative — Complete Solutions

Next.js app (App Router + TypeScript) — พร้อมขยายเป็น WebApp ในอนาคต

## Project Structure

```
ideal8-group-website/
├── app/
│   ├── layout.tsx       ← Root layout, fonts, metadata
│   ├── page.tsx         ← Home page
│   ├── globals.css      ← Global styles
│   ├── tokens.css       ← Design tokens
│   └── style-base.css   ← Component styles
├── components/
│   ├── Header.tsx       ← Top nav + lang toggle
│   ├── Footer.tsx
│   ├── T.tsx            ← Bilingual text helper
│   └── sections/        ← Page sections
├── lib/
│   └── lang-context.tsx ← TH/EN state (localStorage)
├── public/              ← Static assets (images, favicon)
└── legacy/              ← Original static HTML site
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
npm run build
npm start          # Node.js server (Vercel, VPS, etc.)
```

### Deploy to DirectAdmin (static hosting)

Shared hosting without Node.js — add to `next.config.ts`:

```ts
const nextConfig = {
  output: "export",
};
```

Then `npm run build` and upload the `out/` folder to `public_html` on ideal8.co.th.

### Deploy with WebApp features (API routes, SSR)

Use **Vercel**, **Railway**, or VPS with Node.js — keep default config (no `output: "export"`).

## Bilingual (TH/EN)

- Toggle in header — stored in `localStorage` (`ideal8-lang`)
- Use `<T th="..." en="..." />` for bilingual text
- CSS: `[data-lang="th"] .en { display: none }`

## Domain

Production target: **ideal8.co.th**

## Legacy

The original static site is preserved in `legacy/` for reference.
