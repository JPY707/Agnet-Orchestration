# Project Memory (MUST READ FIRST)
Last Updated: 2026-02-13

- SEO Baseline(Metadata, Robots, Sitemap, OG Image) 추가 완료
- 변경 파일: `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`, `app/twitter-image.tsx`
- 검증: `npm run build` OK, Metadata 확인 완료
- Pricing 섹션(Free/Pro/Team, Pro 강조) 추가 완료
- 변경 파일: `app/page.tsx`, `app/components/pricing-section.tsx`
- 검증: `npm run build` OK, `npm run dev`로 화면 확인 OK

## Current Focus
- Next.js 기반 프로젝트 스캐폴딩 완료 + Antigravity OS Kit 결합 상태로 운영 표준 고정
- Phase 3: PayPal Payment Flow (Complete, Merged to Main)
- Phase 4: Auth & Dashboard (WIP, branch: feat/master-v4-auth)

## Decisions (latest first)
- 2026-02-13: Consolidated Project Memory (removed root duplicate).
- 2026-02-13: Payment using PayPal (Server-side API integration).
- 2026-02-13: Auth using Supabase Auth (SSR) for ease of integration.
- 2026-02-13: Database using Prisma ORM with Supabase Connection Pooler (6543).
- 2026-02-10: Next.js(App Router, Tailwind, TS)로 프로젝트 스택 확정
- 2026-02-10: verification_standard를 npm build/lint/test로 고정

## Open Threads (max ~7)
- allowed_tools.yml 실제 tool name 매핑(런타임에서 툴 목록 확인 후)
- 첫 Pilot Skill 선정(추천: 요구사항/사양서 → Antigravity 전달 패키징 자동화)
- 첫 ship-feature 작업 1개 수행 후 Delivery Report/Changelog 루틴 정착
- Finalize Auth implementation (Phase 4).
- Integrate Auth with Payment (Entitlement).

## Next Step for Human
- Pilot Skill로 만들 “반복 업무 1개”를 선택


