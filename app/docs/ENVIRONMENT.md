# Environment Variables — 운영 가이드

## 1. 환경변수 목록

| 변수 | 필수 | 환경 | 설명 |
|------|------|------|------|
| `DATABASE_URL` | ✅ | 로컬 + PROD | 런타임 DB 연결 (Supabase Session Pooler 권장, port 6543) |
| `DIRECT_URL` | ⚪ | 로컬 전용 | 마이그레이션/`prisma db push` 전용 (Direct connection, port 5432) |

### 연결 문자열 형식
```
postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

### Supabase 기준 연결 유형
| 유형 | Host 패턴 | Port | 용도 |
|------|----------|------|------|
| Session Pooler | `*.pooler.supabase.com` | `6543` | 런타임/서버리스 (DATABASE_URL) |
| Direct | `db.*.supabase.co` | `5432` | 마이그레이션 (DIRECT_URL) |

---

## 2. 로컬 환경 설정

```bash
# .env.example을 복사하여 로컬 환경변수 파일 생성
cp .env.example .env.local

# .env.local을 편집하여 실제 값 입력
# DATABASE_URL="postgresql://postgres.xxx:your-password@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres"
# DIRECT_URL="postgresql://postgres:your-password@db.xxx.supabase.co:5432/postgres"
```

> ⚠️ `.env.local`과 `.env`는 **절대 커밋하지 마세요.** `.gitignore`에 의해 자동 제외됩니다.

---

## 3. Vercel(프로덕션) 환경변수 설정

1. [Vercel Dashboard](https://vercel.com) 접속
2. 프로젝트 선택 → **Settings** → **Environment Variables**
3. 아래 변수를 추가:
   - `DATABASE_URL` = Session Pooler URL (필수)
   - `DIRECT_URL` = Direct connection URL (선택)
4. **Environment** 체크박스에서 `Production`, `Preview` 모두 체크 권장
5. **Save** 후 재배포 (Deployments → Redeploy)

> 💡 Vercel의 Serverless Functions는 Session Pooler URL을 사용해야 connection limit 문제를 회피합니다.

---

## 4. 검증 커맨드 모음

### 로컬 전체 smoke test (권장)
```bash
# 서버 자동 기동 → 4개 API 테스트 → 서버 자동 종료
./scripts/smoke-local.sh
```

### 개별 로컬 테스트
```bash
# 개발 서버 시작
npm run dev

# DB 헬스체크
curl -i http://localhost:3000/api/health/db

# Waitlist 등록
EMAIL="test+$(date +%s)@example.com"
curl -i -X POST "http://localhost:3000/api/waitlist" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\"}"
```

### 프로덕션 smoke test
```bash
# 기본 도메인으로 테스트
./scripts/smoke-prod.sh

# 커스텀 도메인으로 테스트
PROD=https://your-domain.vercel.app ./scripts/smoke-prod.sh
```

### Prisma 관련
```bash
npx prisma validate    # 스키마 문법 검증
npx prisma generate    # Client 재생성
npx prisma db push     # 스키마 → DB 반영 (DIRECT_URL 필요)
npx prisma studio      # DB 뷰어 (브라우저)
```

### 빌드 검증
```bash
npm run lint           # ESLint
npm run build          # TypeScript + Next.js production build
```

---

## 5. 자주 발생하는 오류

### `Module not found: Can't resolve '../../../../lib/prisma'`
- **원인**: API route에서 상대경로로 prisma를 import하여 경로가 깨짐
- **해결**: 모든 import를 `import { prisma } from "@/lib/prisma";`로 통일
- **재발 방지**: `lib/prisma.ts`가 유일한 PrismaClient 소스. `@/` alias 사용 필수

### `PrismaClientConstructorValidationError: Using engine type "client" requires either "adapterUrl" or "accelerateUrl"`
- **원인**: Prisma 7.x에서 `schema.prisma`의 `url` 속성이 제거되어 발생
- **해결**: Prisma 6.x 사용 + `schema.prisma`에 `url = env("DATABASE_URL")` 유지
- **재발 방지**: `package.json`에서 `prisma`/`@prisma/client` 버전이 `^6.x`인지 확인

### `P1001: Can't reach database server`
- **원인**: `DIRECT_URL`(port 5432)이 네트워크에서 차단됨 (Supabase direct connection 제한)
- **해결**: `prisma db push` 대신 Supabase Dashboard의 SQL Editor에서 직접 ALTER TABLE 실행
- **또는**: Supabase Dashboard > Database > Connection Pooling에서 direct connection 접근 허용

### `P2002: Unique constraint violation (email)`
- **원인**: 같은 이메일로 중복 등록 시도
- **해결**: waitlist API가 `upsert`를 사용하므로 정상 동작 (200 반환)

### `Invalid environment variable: DATABASE_URL`
- **원인**: `.env.local` 또는 Vercel 환경변수에 `DATABASE_URL`이 설정되지 않음
- **해결**: `.env.local` 파일 생성 후 올바른 connection string 입력

---

## 6. 보안 체크리스트

- [ ] `.env`, `.env.local`이 git에 추적되지 않는지 확인: `git ls-files .env .env.local` (아무것도 출력 안 되면 정상)
- [ ] `.env.example`에 실제 비밀번호/호스트가 없는지 확인
- [ ] Vercel 환경변수가 `Production` + `Preview` 모두 설정되어 있는지 확인
- [ ] DB 비밀번호에 특수문자(`@`, `:`, `/`, `?`, `#`)가 있으면 URL-encoding 필요
- [ ] `-`(하이픈)은 connection string에서 안전하게 사용 가능

## 7. 결제 시스템 (PayPal)
- **로컬/샌드박스**: `.env.local`에 `NEXT_PUBLIC_PAYPAL_CLIENT_ID` (Sandbox) 설정 필수.
- **프로덕션**: `NEXT_PUBLIC_PAYPAL_CLIENT_ID` (Live) + `PAYPAL_CLIENT_SECRET` (Live)
- **주의**: Secret 값은 절대 클라이언트 코드(`NEXT_PUBLIC_`)에 넣지 말 것.

## 8. 인증 시스템 (Supabase Auth)
- **필수 변수**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **관리**: Supabase 대시보드 > Project Settings > API > Project URL / Anon Key 확인.
- **Redirect URL**: 로컬(`http://localhost:3000/auth/callback`), 프로덕션(`https://YOUR_DOMAIN/auth/callback`)을 Supabase Auth 설정에 추가해야 로그인/회원가입이 정상 동작합니다.
