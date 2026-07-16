# 2K Website

NBA 2K badge boosting services site. See `CLAUDE.md` for full
project context, tech stack, and key decisions.

## Getting Started

```bash
npm install
cp .env.example .env   # fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

Next.js (App Router) + TypeScript + Tailwind, Postgres via
Supabase + Prisma, Stripe, Clerk/NextAuth (TBD) for admin, Resend
for email. See `CLAUDE.md` for the full list and current
decisions.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npx prisma studio` — browse the database
- `npx prisma migrate dev` — run/create migrations
