# Deployment Guide — Go Light, Run Deep

이 문서는 Go Light, Run Deep 프로젝트의 배포 절차와 런타임 검증 방법을 설명합니다.

## 목차
1. [사전 준비](#사전-준비)
2. [로컬 검증](#로컬-검증)
3. [배포 프로세스](#배포-프로세스)
4. [배포 후 검증](#배포-후-검증)
5. [트러블슈팅](#트러블슈팅)
6. [롤백 절차](#롤백-절차)

---

## 사전 준비

### 필수 환경 변수

배포 전 다음 환경 변수가 설정되어 있는지 확인하세요:

| 변수 | 설명 | 위치 |
|------|------|------|
| `DATABASE_URL` | Supabase Session Pooler (port 6543) | Vercel Dashboard |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL | Vercel Dashboard |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon Key | Vercel Dashboard |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | PayPal Client ID (Sandbox/Live) | Vercel Dashboard |
| `PAYPAL_CLIENT_SECRET` | PayPal Secret | Vercel Dashboard |
| `PAYPAL_API_URL` | PayPal API URL | Vercel Dashboard |

**Vercel 환경 변수 설정:**
1. Vercel Dashboard → 프로젝트 선택 → Settings → Environment Variables
2. Production, Preview, Development 환경별로 설정
3. `.env.example` 파일 참조

---

## 로컬 검증

배포 전 로컬에서 모든 검증을 통과해야 합니다.

### 1. 통합 검증 실행

```bash
./scripts/verify-all.sh
```

이 스크립트는 다음을 순차적으로 실행합니다:
1. 환경 변수 검증
2. TypeScript 타입 체크 (`npm run type-check`)
3. ESLint 검사 (`npm run lint`)
4. Next.js 빌드 (`npm run build`)
5. 로컬 Smoke Test (`./scripts/smoke-local.sh`)

**모든 단계가 PASS해야 다음 단계로 진행합니다.**

### 2. 개별 검증 스크립트

필요시 개별 검증도 가능합니다:

```bash
# 타입 체크만
npm run type-check

# 로컬 smoke test만
./scripts/smoke-local.sh

# 빌드만
npm run build
```

---

## 배포 프로세스

### 1. 변경사항 커밋

```bash
git add .
git commit -m "feat: your feature description"
```

### 2. GitHub 푸시

```bash
git push origin <branch-name>
```

### 3. Vercel 자동 배포 대기

- **Preview 배포:** PR 생성 시 자동 배포
- **Production 배포:** `main` 브랜치 머지 시 자동 배포

**Vercel Dashboard에서 배포 상태 확인:**
- Building → Checks → Deploying → Ready

---

## 배포 후 검증

### 1. 환경 변수 검증

배포 후 환경 변수가 올바르게 설정되었는지 확인:

```bash
curl -s https://go-light-run-deep.vercel.app/api/health/env | jq .
```

**예상 응답:**
```json
{
  "ok": true,
  "message": "All required environment variables are configured",
  "checked": 6
}
```

### 2. 프로덕션 Smoke Test

```bash
# Preview 환경 테스트
PROD=https://your-preview-url.vercel.app ./scripts/smoke-prod.sh

# Production 환경 테스트
./scripts/smoke-prod.sh
```

**테스트 항목:**
1. Health DB: 데이터베이스 연결 확인
2. Environment Check: 환경 변수 검증
3. Waitlist POST: 이메일 등록 기능
4. Invalid Email: 에러 처리 검증

**모든 테스트가 PASS해야 배포 완료입니다.**

### 3. 수동 확인 체크리스트

- [ ] 랜딩 페이지 (`/`) 정상 로드
- [ ] Waitlist 폼 제출 가능
- [ ] Payment Modal 정상 동작 (PayPal 연동)
- [ ] Auth 기능 (로그인/회원가입) 정상 동작
- [ ] Vercel Logs에 500 에러 없음

---

## 트러블슈팅

### 문제 1: 환경 변수 검증 실패

**증상:**
```
❌ Missing required environment variables: DATABASE_URL, PAYPAL_CLIENT_SECRET
```

**해결:**
1. Vercel Dashboard → Settings → Environment Variables 확인
2. 누락된 변수 추가
3. Redeploy Trigger (Deployments → ... → Redeploy)

---

### 문제 2: 빌드 실패

**증상:**
```
Type error: Property 'foo' does not exist on type 'Bar'
```

**해결:**
1. 로컬에서 `npm run type-check` 실행
2. 타입 에러 수정
3. 다시 커밋 & 푸시

---

### 문제 3: DB 연결 실패

**증상:**
```json
{
  "ok": false,
  "db": "error"
}
```

**해결:**
1. `DATABASE_URL` 확인 (Session Pooler 주소, port 6543)
2. Supabase Dashboard에서 DB 상태 확인
3. Connection Pooling 설정 확인

---

### 문제 4: PayPal 연동 오류

**증상:**
```
Missing PayPal credentials
```

**해결:**
1. `NEXT_PUBLIC_PAYPAL_CLIENT_ID` 확인 (클라이언트 노출 가능)
2. `PAYPAL_CLIENT_SECRET` 확인 (서버 전용)
3. `PAYPAL_API_URL` 확인 (Sandbox: `https://api-m.sandbox.paypal.com`)

---

## 롤백 절차

### 방법 1: Vercel Instant Rollback

1. Vercel Dashboard → Deployments
2. 이전 정상 배포 선택 → ... → Promote to Production
3. 즉시 이전 버전으로 롤백됨 (다운타임 없음)

**예상 소요 시간:** 30초

---

### 방법 2: Git Revert

```bash
# 최근 커밋 되돌리기
git revert HEAD

# 커밋 메시지 작성
git commit -m "revert: rollback problematic changes"

# 푸시 (Vercel 자동 재배포)
git push origin main
```

**예상 소요 시간:** 2-3분 (빌드 시간 포함)

---

### 방법 3: 긴급 핫픽스

```bash
# 핫픽스 브랜치 생성
git checkout -b hotfix/critical-fix

# 수정 후 커밋
git add .
git commit -m "hotfix: critical issue fix"

# 푸시
git push origin hotfix/critical-fix

# PR 생성 후 즉시 머지
```

**예상 소요 시간:** 5-10분

---

## 배포 전 최종 체크리스트

- [ ] `./scripts/verify-all.sh` 통과
- [ ] `package-lock.json` 커밋됨
- [ ] 데이터베이스 스키마 변경 시 `npx prisma db push` 완료
- [ ] `.env.example` 업데이트 (새 환경 변수 추가 시)
- [ ] `docs/RELEASE_CHECKLIST.md` 참조
- [ ] 파괴적 변경(breaking changes) 있으면 팀 승인

---

## 참고 자료

- [OPERATIONS.md](./OPERATIONS.md) - 운영 매뉴얼
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) - 릴리스 체크리스트
- [.env.example](../.env.example) - 환경 변수 템플릿
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
