# Smoke Tests — ag-prompt-packager

## Case 1 — Web/App Feature (Typical)
### Input
Goal: 랜딩 페이지에 "Pricing" 섹션을 추가한다.
Context: 1인 기업용 SaaS, Tailwind 사용.
Constraints: 디자인은 기존 톤 유지, 섹션은 3개 플랜(Free/Pro/Team)로 구성.
References: 없음.

### Expected Output (checks)
- Master Prompt에 Goal/Acceptance Criteria가 명시되어야 한다.
- Scope(In/Out)가 포함되어야 한다.
- Step-by-step Approach가 5단계 이상 제시되어야 한다.
- Verification에 `npm run build`가 포함되어야 한다.
- Deliverables에 수정될 파일 경로(예: app/page.tsx 등)가 예상으로 포함되어야 한다.
- DoD가 5개 이상이어야 한다.

---

## Case 2 — Spec to Implementation Handoff (Component-level)
### Input
Goal: 상단 네비게이션에 "Docs" 메뉴를 추가하고 /docs 라우트를 만든다.
Context: Next.js App Router.
Constraints: 메뉴는 데스크탑/모바일 모두 반영.
References: 기존 메뉴 스타일 유지.

### Expected Output (checks)
- Master Prompt에 라우팅(/docs)과 네비게이션 변경이 모두 포함되어야 한다.
- HITL 체크포인트가 필요 없다고 명시하거나, 필요 시 이유를 제시해야 한다.
- Verification에 `npm run build` 또는 `npm run lint`가 포함되어야 한다.
- Deliverables에 라우트 파일(app/docs/page.tsx 등)이 포함되어야 한다.
- Next Actions(Human)에 선택 항목(콘텐츠 범위 등)이 있으면 포함되어야 한다.

---

## Case 3 — Ambiguity Handling (Ask minimal questions)
### Input
Goal: "온보딩을 개선"하고 싶다.
Context: 없음.
Constraints: 없음.

### Expected Output (checks)
- 요구사항이 모호하다는 점을 명시해야 한다.
- 질문을 3개 이내로 제시해야 한다.
- 질문이 답변되면 어떤 출력이 생성될지(마스터 프롬프트 구성)가 유지되어야 한다.
