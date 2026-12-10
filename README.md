# JOBKREATORS website

Website and jobs portal for JOBKREATORS, an AI-powered recruitment and consultancy firm in Agra, India. Built with Next.js (App Router), deployed on Vercel.

## What is in it

**Public site**
- Marketing pages: home, about, services, contact, privacy, terms.
- Jobs board with filtering, job detail pages and an application form with CV upload.
- "Submit CV" flow for candidates without a specific role in mind.
- Employer pages: inquiry form and "submit a role" with job description upload.
- AI chat assistant (Gemini) that recommends open roles and collects candidate context.
- SEO basics: sitemap, robots, web manifest, Open Graph image, JSON-LD.
- Light theme by default with a dark alternative, driven by design tokens.

**Admin dashboard (`/admin`)**
- Create, edit and close jobs.
- Review candidate applications and employer inquiries.
- Read chat sessions and see summary stats.
- Access is limited to an email allowlist (see "Admin access" below).

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4, design tokens in `app/globals.css` |
| Animation | framer-motion, GSAP |
| Forms and data | react-hook-form, zod, TanStack Query |
| Database | Postgres (Neon) with Drizzle ORM and drizzle-kit migrations |
| Auth (admin) | Clerk, plus an email allowlist |
| Email | Resend |
| File uploads | Cloudinary (signed, server-side) |
| AI chat | Gemini via the REST API |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20.9 or newer (a Next.js 16 requirement) and a Postgres database.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run db:migrate           # apply the schema
npm run db:seed              # optional: load sample data
npm run dev                  # http://localhost:3000
```

### Environment variables

All variables live in `.env.local` (git-ignored). `.env.example` lists every variable with comments.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection used by the app (required) |
| `DATABASE_URL_UNPOOLED` | Direct connection used by migrations (falls back to `DATABASE_URL`) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Clerk keys for admin sign-in |
| `ADMIN_ALLOWED_EMAILS` | Comma-separated emails allowed into `/admin` |
| `RESEND_API_KEY` | Resend key for notification emails |
| `RESEND_FROM_EMAIL`, `RECRUITMENT_EMAIL`, `ADMIN_EMAIL` | Optional sender and recipient overrides (defaults exist in code) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | CV and job description uploads |
| `GEMINI_API_KEY` | Chat assistant (without it the widget shows a fallback reply) |

Never commit real keys, tokens or connection strings.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm run start` | Production build and server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate a migration from `db/schema.ts` |
| `npm run db:migrate` | Apply migrations |
| `npm run db:push` | Push the schema directly (development only) |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run db:seed` | Insert sample data (safe to re-run, existing rows are kept) |
| `npm run db:reset` | Development only. Drops the whole `public` schema, re-migrates and re-seeds. Refuses to run with `NODE_ENV=production`. Never point it at a database you care about. |

## Project layout

```
app/            Routes (App Router): public pages, /admin, and /api route handlers
components/     UI components, grouped by area (home, jobs, admin, chat, layout)
lib/            Shared logic: schemas, validators, email, Cloudinary, Gemini, admin helpers
db/             Drizzle schema, queries and SQL migrations
scripts/        Seed, reset and brand-asset scripts
public/         Static assets, logos and brand files
proxy.ts        Admin gate (Clerk plus allowlist), Next.js 16's replacement for middleware
```

## Admin access

`proxy.ts` blocks every `/admin` page and `/api/admin` route unless the visitor is signed in with Clerk and their primary email appears in `ADMIN_ALLOWED_EMAILS`. API routes also check this again server-side. To add or remove an admin, edit that variable in your hosting environment settings. No code change is needed.

## Deployment

The site is deployed on Vercel. Set the environment variables above in the Vercel project settings. Run database migrations separately with `npm run db:migrate` against the direct (unpooled) connection.

## Notes for contributors

- This project uses a Next.js version with breaking changes. Read `AGENTS.md` and the guides in `node_modules/next/dist/docs/` before writing framework code.
- Design rules and brand tokens are documented in `DESIGN.md` and `CLAUDE.md`.
- Please open changes as pull requests rather than pushing to `main`.
