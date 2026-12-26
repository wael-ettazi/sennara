# Sennara (صنارة)

An online shop for a small handmade-crochet brand in Morocco, in French and Arabic. *Sennara* is Arabic for crochet hook.

**Live:** https://sennara-shop.vercel.app

## What it does

- Catalogue with category filters, photo galleries and a cart, in French and in Arabic with a full right-to-left layout
- Guest checkout with cash on delivery, or an order straight through WhatsApp
- A private admin for pieces, photos, categories and orders

## Worth a look

- Each piece is one of a kind: checkout reserves it with a single conditional update, so two orders can't both get it
- The browser only sends product ids. Prices are read again on the server
- A missing Arabic translation fails the type check

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Drizzle, Neon Postgres, Auth.js, Zod

## Run it

You need Node 20 or newer and a Postgres database.

```bash
npm install
cp .env.example .env.local   # then fill it in
npx drizzle-kit migrate
npm run seed:sennara
npm run dev
```

Environment variables, content editing, security and deployment are covered in [the development notes](docs/development.md).

This is a demo shop: the catalogue is sample data and prices are estimates.
