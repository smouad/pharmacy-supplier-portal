# PARAMORA — Pharmacy Supplier Portal

A bilingual (FR/EN) ordering platform that connects a pharmaceutical wholesaler
to its pharmacies. It includes a client portal (catalog, cart, reordering, order
tracking) and a supplier dashboard (order management, inventory control, client
accounts, invoicing & analytics).

Built as a [Next.js](https://nextjs.org) application.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

## How it works

The interactive prototype lives in `public/app.html` and is powered by the
`public/support.js` runtime. The Next.js root route serves it full-viewport. The
runtime loads React and Babel on the client to render the application.

## Deployment

Deployed on [Vercel](https://vercel.com).
