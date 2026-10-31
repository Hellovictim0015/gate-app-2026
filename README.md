# Prashn admin + API

Backend and admin panel for **Prashn**, the GATE previous-year-papers and prep app.

- **Mobile API** at `/api/v1`. The contract the Flutter app codes against is [docs/api.md](docs/api.md).
- **Admin panel** at `/admin` (email + password, separate from app users).

Stack: Next.js 16 (App Router, Cache Components), MySQL 8 with plain SQL (mysql2, no ORM), Zod, JWT (jose).

## Setup

1. Copy `.env.example` to `.env` and fill it in (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET, OTP_PEPPER, ADMIN_SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD).
2. Install, migrate and seed:

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

3. Open http://localhost:3000/admin and sign in with ADMIN_EMAIL / ADMIN_PASSWORD.

`npm run admin:create -- you@example.com "a long password" "Your Name"` adds or resets an admin later.

The seed is safe to re-run. It adds all 30 branches, the ME 2027 course with the General Aptitude topics, and **sample** ME papers 2017–2026. Sample questions start with `[Sample]` and are published, so don't seed a production database.

## OTP in development

No SMS is sent while `SMS_PROVIDER="console"`: the code is printed in the server console (`[otp] +91… → 123456`), and `OTP_DEV_CODE` is also accepted unless `NODE_ENV=production`. To add a real provider, implement `SmsSender` in [lib/otp/sms.ts](lib/otp/sms.ts).

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run lint` / `npm run typecheck` | ESLint / route typegen + `tsc` |
| `npm run db:migrate` | Create the database if needed and apply new `db/migrations/*.sql` files |
| `npm run db:branches` | Add all GATE papers as branches (official names and order); safe to re-run |
| `npm run db:papers` | Create draft paper slots for 2022–2026 for every branch (two-session years get morning + afternoon); skips existing |
| `npm run db:courses` | Create a draft GATE 2027 course per paper from the official syllabus (`db/data/gate2027-syllabus.json`): General Aptitude, then sections → subjects → topics; skips branches that have one |
| `npm run db:rebuild-course -- ME` | Replace a draft course's subject sections with the current syllabus file, keeping General Aptitude; refuses if any subject topic already has content. Run before `db:content` |
| `npm run db:content` | Add the hand-written lessons and practice MCQs in `scripts/content/` (General Aptitude for all branches; the full ME, CS, EE, EC, CE, IN, CH, DA, PI, AE, MT, PE, MN, GE, NM, AG, ES, EY, BM, BT, MA, PH, CY, ST, AR, GG, XE, XH and XL syllabi) to every course; topics that already have content are left alone. `-- --check` only validates |
| `npm run db:pyq -- db/data/pyq/CS_2024_S1.json` | Import transcribed previous-year papers (one JSON per paper) with figures cropped from the PDFs in `../gatepyq` (`PYQ_DIR`) by `scripts/pyq-crop.py` (`PYQ_PYTHON` needs PyMuPDF). Creates missing paper slots; questions arrive without answers, so the paper stays a draft. Re-running replaces the questions of an unpublished paper with no attempts |
| `npm run db:seed` | Seed sample data |
| `npm run admin:create` | Create or reset an admin |

## Layout

| Path | |
|---|---|
| `app/api/v1/` | Mobile API route handlers |
| `app/admin/` | Admin panel (login + `(panel)` pages) |
| `app/api/admin/` | Admin-only upload and import-template endpoints |
| `app/uploads/[...key]` | Serves uploaded images from `storage/uploads/` |
| `lib/validation/content.ts` | Zod schemas for questions, MCQs and lesson blocks (used by admin, import and seed) |
| `lib/admin/` | Admin server actions and bulk import |
| `lib/db.ts`, `lib/db-types.ts` | MySQL pool and query helpers, row types |
| `db/migrations/` | SQL migrations, applied in name order and recorded in `schema_migrations` |
| `scripts/` | Migrate, seed and admin scripts |

Uploaded images are stored on local disk in `storage/uploads/` (git-ignored). On a host without a persistent disk, swap `LocalDiskStorage` in [lib/storage.ts](lib/storage.ts) for S3/R2.
