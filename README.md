# Go Light, Run Deep

> 솔로프리너를 위한 SaaS 런칭 부스터 — Next.js App Router + Prisma + Supabase + Vercel

---

## Quick Start

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
cp .env.example .env.local
# .env.local 에 실제 DATABASE_URL / DIRECT_URL 값을 입력

# 3. Prisma Client 생성
npx prisma generate

# 4. 로컬 개발 서버
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

| 변수 | 필수 | 용도 | 예시 |
|------|------|------|------|
| `DATABASE_URL` | ✅ | 런타임 DB 연결 (Supabase Session Pooler 권장) | `postgresql://USER:PASS@HOST:6543/DB` |
| `DIRECT_URL` | ⚪ | 로컬 마이그레이션 전용 (Direct connection) | `postgresql://USER:PASS@HOST:5432/DB` |

### 관리 규칙

- `.env`, `.env.local` → **절대 커밋 금지** (.gitignore에 의해 자동 제외)
- `.env.example` → 비밀값 없이 **구조만 커밋** (안전)
- **Vercel 배포** 시 → Vercel Dashboard > Project > Settings > Environment Variables에 직접 입력

> 📖 상세 가이드: [docs/ENVIRONMENT.md](app/docs/ENVIRONMENT.md)

---

## Project Structure

```
go-light-run-deep/
├── app/                       # Next.js App Router
│   ├── api/
│   │   ├── health/db/route.ts # GET /api/health/db — DB 헬스체크
│   │   └── waitlist/route.ts  # POST /api/waitlist — 이메일 수집 (upsert)
│   ├── docs/                  # 내장 문서 페이지
│   └── page.tsx               # 랜딩 페이지
├── lib/
│   └── prisma.ts              # PrismaClient 싱글톤 (유일한 소스)
├── prisma/
│   └── schema.prisma          # DB 스키마 (Waitlist 모델)
├── scripts/
│   ├── smoke-local.sh         # 로컬 smoke test (자동 서버 기동/종료)
│   └── smoke-prod.sh          # PROD smoke test
├── .env.example               # 환경변수 템플릿
└── package.json
```

---

## API Endpoints

### `GET /api/health/db`
DB 연결 상태를 확인합니다.

```bash
curl -i http://localhost:3000/api/health/db
```
```json
{ "ok": true, "db": "connected", "latency_ms": 165, "now": "2026-02-13T00:00:00.000Z" }
```

### `POST /api/waitlist`
이메일을 Waitlist에 등록합니다. 중복 시 upsert(updatedAt 갱신).

```bash
curl -i -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"hello@example.com"}'
```
```json
{ "ok": true, "id": "clxxxxx", "email": "hello@example.com" }
```

---

## Scripts

```bash
# 로컬 smoke test (서버 자동 기동 → 4개 assertion → 서버 종료)
./scripts/smoke-local.sh

# PROD smoke test (기본: go-light-run-deep.vercel.app)
./scripts/smoke-prod.sh

# PROD URL 오버라이드
PROD=https://your-custom-domain.vercel.app ./scripts/smoke-prod.sh
```

---

## Database (Prisma)

```bash
# 스키마 검증
npx prisma validate

# Client 재생성
npx prisma generate

# 스키마 변경 후 DB에 반영 (direct connection 필요)
npx prisma db push

# Prisma Studio (DB 뷰어)
npx prisma studio
```

**현재 모델:**
- `Waitlist` — id, email (unique), createdAt, updatedAt

---

## Deployment (Vercel)

1. Vercel Dashboard에서 프로젝트 연결
2. Environment Variables에 `DATABASE_URL` 설정 (Session Pooler URL)
3. `DIRECT_URL`은 선택 — Vercel에서는 보통 불필요
4. 배포 후 smoke test:
   ```bash
   PROD=https://your-project.vercel.app ./scripts/smoke-prod.sh
   ```

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, Turbopack) | 16.1.6 |
| ORM | Prisma | 6.19.x |
| Database | PostgreSQL (Supabase) | — |
| Hosting | Vercel | — |
| Styling | Tailwind CSS | 4.x |
| Language | TypeScript | 5.x |
