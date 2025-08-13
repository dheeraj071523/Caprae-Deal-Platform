Caprae Deal Platform (Local-Only Demo)

A lightweight demo of a seller-first acquisitions platform. No backend or database. Everything runs locally in the browser using localStorage.

Key features
- Separate Buyer/Seller onboarding with saved progress
- Discover deck for sellers to accept or reject buyers
- Matches list with entry into a Deal Room
- Deal Room with timeline and AI document analyzer demo
- Responsive UI (sidebar on desktop, mobile top bar)
- Dark theme with a theme toggle (stored in `localStorage`)

Tech stack
- Next.js (App Router), TypeScript, Tailwind CSS
- Zustand (with `persist`) for client state

Requirements
- Node 18+

Setup
```bash
npm install
npm run dev
```

Build & run
```bash
npm run build
npm run start
```

Usage tips
- Onboarding: visit `/sign-up` and complete either Buyer or Seller flow
- Discover: visit `/discover` to review buyers and Engage
- Matches: visit `/matches` to jump into a Deal Room
- Theme: use the Theme toggle in the sidebar/top bar (saved as `caprae-theme`)
- Clear local data: visit `/settings` → “Clear local data”

Notes
- Data persists in the browser only (no server, no Vercel needed)
- Name-hint check calls public APIs (agify, genderize, nationalize). If offline, onboarding still works—those hints are optional.

Scripts
- `dev`: start dev server
- `build`: production build
- `start`: run production server

Project structure (high level)
- `src/app/(auth)/sign-up` — onboarding wizard
- `src/app/(platform)` — main app (discover, matches, deal-room, profile, settings, analytics)
- `src/components` — UI and feature components
- `src/store` — zustand stores (persisted locally)
- `src/lib/mock-data.ts` — mock buyer profiles

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
