# Release Checklist

## Before Deploy (Check locally + Push)
- [ ] **Type Check**: `npm run type-check` passing without errors.
- [ ] **Lint Check**: `npm run lint` passing without errors.
- [ ] **Build Check**: `npm run build` passing.
- [ ] **Smoke Test**: `./scripts/smoke-local.sh` passing (Health, Waitlist, Payment status check).
- [ ] **Integrated Verification**: `./scripts/verify-all.sh` passing (recommended for full validation).
- [ ] **Env Check**: Ensure all required environment variables are set in Vercel Dashboard (`Production` + `Preview`).
  - `DATABASE_URL`, `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `PAYPAL_API_URL`
- [ ] **Lockfile**: Ensure `package-lock.json` is committed and up to date.
- [ ] **Database**: Any schema changes pushed? (`npx prisma db push` via direct connection)

## After Deploy (Post-Deployment Verification)
- [ ] **Environment Validation**: `curl https://your-url.vercel.app/api/health/env | jq .` returns `ok:true`.
- [ ] **Smoke Prod**: `./scripts/smoke-prod.sh` passing (4/4 tests).
- [ ] **Manual Sanity Check**:
  - Visit landing page (`/`)
  - Try submitting Waitlist form (if live)
  - Try opening Payment Modal (check if creates order/errors)
  - If Auth is live: Try Login/Signup flow
- [ ] **Logs**: Check Vercel logs for any runtime errors (500s).

## Emergency Rollback
- Revert commit in Git: `git revert HEAD` -> Push.
- Or use Vercel Dashboard "Instant Rollback" to previous deployment.
