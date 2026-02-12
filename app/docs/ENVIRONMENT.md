# Environment Variables (Production Standard)

## Required
### DATABASE_URL
- Purpose: Runtime (Vercel / Serverless) DB connection
- Recommended: Supabase Session Pooler URI
- Example key:
  - DATABASE_URL

## Optional
### DIRECT_URL
- Purpose: Local migration / admin tasks that prefer direct connection
- Note: If you want to run migrations with DIRECT_URL, you can temporarily do:
  - DATABASE_URL="$DIRECT_URL" npx prisma migrate dev --name your_migration

## Security Rules
- Never commit `.env`, `.env.local`, `.env.*` (except `.env.example`)
- Keep secrets only in:
  - Local: `.env.local` / `.env` (gitignored)
  - Production: Vercel Project Environment Variables

## About Password Characters
- `-` (hyphen) is safe in passwords and does not break connection strings.
- Characters like `@`, `:`, `/`, `?`, `#` can require URL-encoding in some contexts.
