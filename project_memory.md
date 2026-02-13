# Project Memory: Go Light, Run Deep

## Current Status (2026-02-13)
- **Phase**: 1 (Stabilization & Docs)
- **Repo**: Connected (GitHub/Vercel)
- **Waitlist**: Fully operational (API + Inline Form + Email Validation)
- **Payment**: E2E Ready (PayPal Sandbox + Prisma `Payment` model + Capture Logic)
- **Auth**: Supabase SSR Setup (WIP: login/dashboard UI logic in `feat/master-v4-auth` branch)
- **Database**: Supabase PostgreSQL (Waitlist, Payment tables)

## Phase History
- [x] Phase 0: Project Stabilization (Prisma Fix, API Route Runtime, lint/build clean)
- [x] Phase 2: Waitlist UX Integration (Complete)
- [x] Phase 3: PayPal Payment Flow (Complete, Merged to Main)
- [ ] Phase 4: Auth & Dashboard (WIP)
- [ ] Phase 5: SEO, Blog, Analytics
- [ ] Phase 6: Operational Standards & Release

## Next Steps
1. Finalize Auth implementation (Phase 4).
2. Integrate Auth with Payment (Entitlement).
3. Check and update Release Checklist.

## Key Decisions
- **Payment**: Using PayPal (Server-side API integration) instead of Stripe.
- **Auth**: Supabase Auth (SSR) for ease of integration.
- **Database**: Prisma ORM with Supabase Connection Pooler (6543) for runtime.
