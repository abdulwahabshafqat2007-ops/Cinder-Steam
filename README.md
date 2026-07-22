# Cinder & Steam

Next.js + Tailwind site for a coffee roastery/cafe with a Sanity-backed menu and Stripe pickup ordering. Swap the name, copy, and colors in `tailwind.config.ts` for your own business.

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Fill in `.env.local`:

- **Sanity**: create a free project at sanity.io/manage, put the project ID and dataset in `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET`. Generate an API token (Editor role) for `SANITY_API_TOKEN` if you want to write from scripts.
- **Stripe**: grab your test secret key and publishable key from the Stripe dashboard. For local webhook testing, run `stripe listen --forward-to localhost:3000/api/stripe/webhook` and use the printed signing secret for `STRIPE_WEBHOOK_SECRET`.

## Run locally

```bash
npm run dev
```

Site: http://localhost:3000

## Run the CMS studio

The Sanity Studio config lives in `sanity/`. Easiest path:

```bash
npm install -g sanity
cd sanity
sanity dev
```

This opens the Studio (separately from the Next.js app) where you can add menu items and edit `businessInfo` (hours, address, phone).

## Add your first menu items

In the Studio, create a few `Menu Item` documents with a name, price (in **cents**), category, and image. They'll show up on `/menu` automatically — no code changes needed.

## Deploy

Push to GitHub, then import the repo in Vercel. Add the same environment variables there. Point the Stripe webhook at `https://yourdomain.com/api/stripe/webhook` once deployed, and update `STRIPE_WEBHOOK_SECRET` with the production signing secret.

## What's stubbed / needs finishing

- `/api/contact` logs to console — wire it to Resend or another email API (commented example included).
- `/api/stripe/webhook` logs the completed session — hook in your order-confirmation email or kitchen-display update here.
- No inventory/stock tracking — all items are treated as always in stock unless you toggle `available` off in the Studio.
