# Jira 확인 결과 (읽기 전용, 쓰기 0건)

## 1. 중복 확인 (project=RPL, 최근 90일, 키워드 검색)
- 완전 중복: 없음.
- 부분 겹침 (연결 권장, 중복 아님):
  - RPL-464 [V2-P2] 베타 신청 승인 → 초대 메일 → Dev AI 가입. 상태 할 일. 댓글(2026-12-10)에 Design System Main의 "Landing B(상태 정직형)" 디자인 방향 승인 기록. 최종 디자인 v0.3은 Owner 승인 전.
  - RPL-282 [원격 하네스 5] Claude·Codex 로그인·토큰 갱신. 할 일. "연결 경험"의 인증 부분과 겹침.
  - RPL-516 [Carelog FE] 대표 화면 방향. 다른 제품이라 무관.
- 판단: 제품 소개·브랜드 디자인 확정 자체는 기존 이슈에 없음. 신규 생성 가능. RPL-464·RPL-282는 "relates" 연결 대상.

## 2. Create 거버넌스 (origin/master 기준)
- 규칙 정본: skills/jira-ticket/SKILL.md (E. Create, D. Current-preview human approval, 174~193행).
- 최소 입력: Project RPL, Issue Type, Summary, Assignee, Priority, Product, Primary Repository, Area. 하나라도 비면 검색·Create 전 중단(Create 0).
- 승인: Preview(14필드 포함) 후 현재 preview_id에 대한 명시 승인 객체 1개만 Create 1회 허용. 승인 뒤 Contract·Metadata 변경 시 승인 무효.
- 가드: docs/harness/jira-create-field-guard.md. Claude PreToolUse 훅이 createJiraIssue를 막는다. 설정 파일 기반 opt-in, Codex 미지원, fail-open.
- 하위 작업(Sub-task)은 Parent 키 없으면 생성 금지. 이 신규 제안은 Epic/Task 중 선택.

## 3. 필드 값 초안 (실측 근거: RPL-464 getJiraIssue evidence)
- Product (customfield_10108): identity(id 10023) 관찰됨. oh-my-ai 전용 값 "Dev Harness"는 레포 문서에서 확인 못 함. 실제 값은 createmeta로 확인 필요 (미확인).
- Component (customfield_10109): backend(id 10028) 관찰됨. 이 제안은 디자인·랜딩이라 frontend 계열 값이 맞을 가능성 — 옵션 목록 미확인.
- Concern (customfield_10110, 선택): auth 10033, security 10034, idempotency 10035, consistency 10037 중 0~3개. 이 제안에는 해당 없음 추정.
- Primary Repository / Area: 레포 문서 규칙 항목이지만 Jira 필드 ID 미확인. 담당 확인 필요.
- Assignee: [redacted] 계정 accountId [redacted] (RPL-464에서 확인).

## 4. 링크 유형
- RPL-464 issuelinks에서 "Blocks" (id 10000, inward "is blocked by" / outward "blocks") 확인.
- "Relates" 유형명은 실측하지 않음. RPL-464 설명에 "관련(relates to)" 문장만 있음. 생성 전 createmeta 또는 issue link type 목록으로 확인 필요 (미확인).
- RPL-464 선행 연결 예: RPL-426, RPL-450, RPL-447, RPL-446 (모두 Blocks 방향).

## 미확인 사항
- 실제 Create 승인 객체·preview_id는 만들지 않음 (쓰기 금지).
- 0~90일 밖 이슈, Dev Harness 옵션 값, Area·Primary Repository 필드 ID는 조회하지 않음.
