# Project Manifest: Go Light, Run Deep

## 1. Safety & Boundaries
- **Destructive Actions**: DELETE query, database reset, production data modification require explicit user approval.
- **Secrets**: No secrets in code/git. Use `.env.local` for local, Vercel Dashboard for production.
- **Payment/Auth**: Changes to payment logic or authentication flow require checkpoint approval.
- **Dependency**: Lock file (`package-lock.json`) must be committed.

## 2. Environment Standards
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Supabase Session Pooler (port 6543) |
| `DIRECT_URL` | ⚪ | Supabase Direct Connection (port 5432, migrations only) |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | ✅ | PayPal Client ID (Sandbox/Live) |
| `PAYPAL_CLIENT_SECRET` | ✅ | PayPal Secret |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase Anon Key |

## 3. Operations
- **Local Dev**: `npm run dev` (starts at localhost:3000)
- **Database**:
  - Schema change: `npx prisma db push` (requires DIRECT_URL)
  - Generate client: `npx prisma generate`
  - Studio: `npx prisma studio`
- **Testing**:
  - Smoke Local: `./scripts/smoke-local.sh`
  - Smoke Prod: `./scripts/smoke-prod.sh`
- **Release**:
  - Follow `docs/RELEASE_CHECKLIST.md` before merging to main.

## 4. Architecture
- **Framework**: Next.js App Router (Turbopack)
- **Database**: PostgreSQL (Supabase) + Prisma ORM
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (Automatic)

## 5. Memory System
- see `project_memory.md` for current status and history.
