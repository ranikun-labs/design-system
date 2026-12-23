# Design System V2 통합 Epic 계획안 (2026-12-16, 등록 전 초안)

근거: audit/CHECKPOINT·REPORT·CODE.md(Dev AI 실제 화면·코드), ds-v2/DIAG.md(design-system feadbae, RPF c0aa5db, oh-my-ai 1c1feb9a), proto-b/(B안 시안)

## 1. 목표 (한 줄)
규칙 준수 검사에서 멈춘 Design System을 "실제 제품 화면 품질을 만들고 검수하는 기반"으로 확장한다. 신규 플랫폼·저장소 없음.

## 2. Dev AI Finding → 원인 분류
| 원인 | Finding | 처리 위치 |
|---|---|---|
| (1) 규칙 있음, 제품 미적용 | 해요체 혼용, 내부 용어, CTA 위계(Strong 0~1), 타입 위계 | 제품 FE (Dev AI B안) |
| (2) 공통 규범 없음 | Display/Hero 타입 역할, 준비 중·출시 예정 기능 노출 패턴, 문서형 페이지 목차·허브 패턴, 공통↔제품 Art Direction 경계 | design-system 규범 후보 |
| (3) 제품 Art Direction | 녹색·아이보리·라임, pill CTA, 진녹 밴드, 대형 Hero | Dev AI 제품 결정(공통화 안 함) |
| (4) 공통 UI·토큰 배선 없음 | shadcn 토큰(파랑 #3182f6)이 RPF 템플릿에서 유입, 제품 토큰 미연결, react-ui에 Button·토큰 CSS 없음 | react-ui + RPF |
| (5) 시각 검수 방법 없음 | 도구가 DS 자체 시안만 검사, 제품 화면 검사 없음, 기준 이미지 비교 없음, Gate는 규칙 준수만 판정 | design Skill·Gate 보강 |
| 범위 밖 | 동선·기능 계약(/beta 거짓 문구, consent 제목) | 제품·MCP Main |

## 3. 검증 도구 실제 지원 (DIAG §2)
| 도구 | 상태 |
|---|---|
| 스크린샷 비교 | 부분: preview/shoot.js 캡처·측정만, 기준 비교 없음 |
| 직접값 lint | 있음, DS 시안 대상만 (check.py task3) |
| 대비 자동 검사 | 있음, 토큰 행렬·시안 대상만 (check.py task2) |
| 토큰 Drift (RPL-454) | 검색 범위에서 미발견, README:66 "계획" |
→ 신규 도구 구현이 아니라 기존 check.py·shoot.js의 대상을 제품 빌드로 넓히는 것이 1순위 후보.

## 4. 단계 · 완료 조건
내부 계획은 공개본에서 분리했다.

## 5. 자체 설계 vs 외부 구현 경계
- 자체: 토큰, 타입 스케일, CTA 위계, 화면 패턴, 콘텐츠·Art Direction.
- 외부 소스 소유(shadcn): Button·Card·Badge 등 단순 UI는 현 구현 유지, 토큰만 연결.
- 외부 기반(Base UI): Dialog·Select·Popover·Drawer는 실제 제품 요구 발생 시 비교 후 도입.

## 6. 부수 Finding (후속 티켓 후보)
- react-ui 게시 상태 문서 불일치(PUBLISHING.md vs README·CHANGELOG·products.md·RPF AI_START_HERE)
- RPL-291 문자열이 저장소 어디에도 없음 → Jira 본문 확인 필요(UNKNOWN)

## 7. Confluence 최소 보강 Diff (게시 전 초안)
내부 계획은 공개본에서 분리했다.

## 8. 미확인
RPL-291·RPL-454 Jira 본문, react-ui 레지스트리 상태, run-gate.sh 전체 실행, Confluence·Jira 내 역량 확장 문서 검색.
