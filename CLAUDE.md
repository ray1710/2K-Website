# Project: NBA 2K Badge Boosting Services Website

Service site where customers select console + position, pick a
badge package, pay, and get an automated boost order tracked
through an admin dashboard. Built by Rayyan Sait + Kyle
Hematillake for a freelance client. Target launch: Aug 28, 2026.

Full scope doc: see `/docs/2K_Boosting_Site_Scope.docx` (or ask
before assuming details not listed below — this file only holds
stable facts, not the week-by-week plan or open questions).

## Tech Stack

- Frontend: Next.js (App Router) + TypeScript + Tailwind
- Database: Postgres (Supabase) + Prisma ORM
- Payments: Stripe (Apple Pay only for v1) + manual Zelle/CashApp
  flow tracked through the same order system
- Admin Auth: Clerk or NextAuth — undecided, `/admin` is an
  ungated placeholder until this is picked
- Email: Resend + React Email
- Hosting: Vercel
- Monitoring: Sentry

## Key Decisions (do not relitigate without asking)

- **No Affirm / no BNPL financing in v1.** Dropped deliberately —
  account-boosting sits close to Stripe's restriction on "sale of
  in-game currency/items," and the client wanted to avoid
  processor rejection risk. Do not add Affirm or another
  installment plan without an explicit decision to revisit this.
- **PayPal is a fast-follow, not part of launch.** Don't block v1
  scope on it.
- **Payment methods in v1:** Apple Pay (automated via Stripe),
  Zelle + CashApp (manual — order sits in "pending verification"
  until an admin marks it paid, THEN the confirmation email fires)
- **Admin dashboard scope is intentionally minimal for v1:** view
  orders + mark paid. Resist adding features here without
  explicit sign-off — this is the most common place scope creep
  happens on this project.
- **Email confirmation is mandatory at checkout** — no order can
  be placed without a valid email, and it must fire to both the
  customer and an internal business address.
- **Database is Supabase** (decided). **Admin auth (Clerk vs
  NextAuth) is still open** — don't build real auth against
  either until that's picked.
- **Package manager is npm** (decided) — pnpm is not installed on
  the dev machine, don't reintroduce it without asking.
- **UI is plain Tailwind, no component library** (decided) —
  don't add shadcn/ui or similar without asking.

## Non-Negotiable: Credential Handling

If/when the checkout form collects gamertag or account
login info to perform the boost:

- Never store it in plaintext.
- Encrypt sensitive fields at rest (AES via Node's `crypto`, or
  a library like `@47ng/cloak`).
- Restrict decryption to the admin dashboard only.
- Purge or rotate credentials once an order is marked complete,
  where possible.

This is a liability issue, not a nice-to-have — don't skip it
under time pressure.

## Claude Code Workflow

- Use Plan Mode (`Shift+Tab`) before touching anything payment-
  related, the credential encryption code, or admin auth — plan
  first, then execute, rather than jumping straight to edits.
- Keep changes small and reviewable. Prefer several focused
  commits over one large one, especially in checkout, payments,
  and the admin dashboard.
- After any change touching payments, checkout, or credential
  handling: run lint and any available tests before considering
  the task done. Don't report something as finished without this.
- Don't add scope that wasn't asked for — especially on the admin
  dashboard (see "Key Decisions" above). If a task seems to need
  more than what's described, ask rather than expanding it.
- If unsure between two implementation approaches on anything
  security- or payment-related, explain the tradeoff and let
  Rayyan or Kyle choose — don't pick silently.

## Conventions

- Keep the admin dashboard and public checkout flow in the same
  Next.js app; don't split into a separate project.
- Order status states: `pending`, `verified`, `in_progress`,
  `complete` (confirm exact naming before building the schema if
  this hasn't been finalized yet).
- Build commands: `npm run dev`, `npm run build`, `npm run lint`.

## File Layout

- `src/app/` — public routes (App Router). `src/app/admin/` is
  the (currently ungated) admin dashboard placeholder.
- `src/components/` — shared React components.
- `src/lib/` — server/client utilities (Supabase client, Stripe
  client, Prisma client, email sending, etc.) — one file per
  concern, added as each integration is actually built.
- `prisma/schema.prisma` — database schema.
- `.env.example` — documents every env var the app expects;
  `.env.local` (gitignored) holds real values.

@AGENTS.md
