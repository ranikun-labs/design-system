# Design System V2 Epic 정렬 결과 (2026-12-16, 읽기 전용 · Jira/Confluence/Git 쓰기 0건)

결론: 디자인 시스템 전용 Epic은 Jira에 없다(Epic 검색 0건). 관련 업무 8건은 흩어져 있고 6건이 Epic 미연결. 새 Epic 1개 + 기존 업무 재연결이 맞다. Create Gate는 아직 미충족(Owner Preview 승인 없음).

## (a) Jira 재사용 표
| 키 | 유형 | 상태 | 현재 Parent | 요약 | V2 처리 |
|---|---|---|---|---|---|
| RPL-148 | 기능 | 할 일 | 없음 | DS 독립 정본 저장소·Foundation v1.0.0 | 참조. 실질 완료 여부 확인 필요(드리프트 후보) |
| RPL-291 | 작업 | 할 일 | 없음 | 비활성 버튼·입력 글자 대비 토큰 정리 | Phase 3 하위로 재연결 |
| RPL-454 | 작업 | 할 일 | 없음 | 제품 화면 토큰 값 차이(Drift) 검사 | Phase 5 하위로 재연결 |
| RPL-444 | 작업 | 할 일 | RPL-112(Personal AI System) | 디자인 Skill 1개 + 역량 지도 | Parent 유지, V2와 링크(relates) |
| RPL-266 | 작업 | 할 일 | 없음 | 반응형 레이아웃 층 | Phase 3 하위로 재연결 |
| RPL-507 | 작업 | **완료** | 없음 | 디자인 게이트·회귀 테스트 PR CI 연결 | 완료 기준선으로 링크만 |
| RPL-165 | 작업 | 할 일 | RPL-46(Carelog MVP) | Carelog FE 공통 React UI 적용·인증 설치 | Parent 유지, Phase 6 링크 |
| RPL-519 | 작업 | 할 일 | RPL-422(Platform V2) | Dev AI FE 베타 흐름 화면·API | Parent 유지, Phase 2 Pilot 링크 |
- AC 본문은 compact 조회라 미확인(UNKNOWN). 등록 전 각 이슈 evidence 조회 필요.
- 중복: Design System·AI Native·Product Planning 관련 Epic 없음 → 중복 없음.

## (b) 드리프트 vs 완료
- 완료: RPL-507(CI 게이트 연결).
- 드리프트:
  - RPL-148 "할 일"인데 Foundation v1과 정본 저장소는 이미 존재(DIAG) → 상태 정리 필요.
  - RPL-454 Drift 검사는 저장소에 없음(README "계획") → 실제 미완료, 상태와 일치.
  - react-ui: 과거 게시 기록 있음(PUBLISHING.md: 0.1.0 게시 2026-11-26T01:32Z, run 46340720045). 현재 레지스트리 상태는 UNKNOWN(gh 조직 패키지 API 403, 세션이 저장소 범위로 제한). README·CHANGELOG 등 문서 불일치는 PLAN §6 그대로.
  - Confluence 42500098(AI Native Design Engineering)은 "신규 Jira 미승인" 상태로 멈춤 → V2 Epic이 그 후속.

## (c) 새 Epic + 첫 하위 업무 초안 (등록 전)
**Epic: [Design System] 규칙 검사에서 멈춘 디자인 시스템을 실제 제품 화면 품질을 만들고 검수하는 기반으로 확장 (V2)**
- 유형: Epic / Parent: 없음 / Product: Design System / Repository: design-system / Area: 제품 품질
- 설명: Dev AI 화면 진단에서 원인 5가지(규칙 미적용·공통 규범 부재·제품 Art Direction·토큰 배선 부재·시각 검수 부재)를 확인했다. 신규 플랫폼 없이 기존 check.py·shoot.js·react-ui·design Skill을 제품 화면 대상으로 넓힌다. 근거: PLAN.md, DIAG.md, Confluence 42500098.
- AC: (1) Dev AI Pilot 1건 Owner 시각 승인 + 운영 반영 확인, (2) 공통 규범 Diff는 Pilot에서 효과 확인된 항목만, (3) 제품 1곳이 Foundation 토큰을 실제 소비, (4) 제품 빌드 대상 검수 실행 기록 1건.
- 링크: RPL-148, RPL-444, RPL-507(relates), RPL-519, RPL-165.

하위 1 — 작업: [Dev AI FE] B안 시안을 외부 평가·Owner 시각 승인 후 일괄 구현한다
- 설명: devai-ad-compare B안, astra 근거 패키지를 입력으로 사용.
- AC: 외부 평가 기록, Owner 수용 기록, 운영 반영 후 캡처 비교. 링크: RPL-519.

하위 2 — 작업: [Design System] Pilot에서 확인된 공통 규범 후보 4건(Display 타입·준비 중 기능 노출·문서형 목차·Art Direction 경계)의 범위를 확정한다
- AC: 규범 Diff 초안 + 근거 + Owner 승인 기록. 하위 재연결: RPL-291, RPL-266. 링크: RPL-444.

(Phase 4~6은 미리 만들지 않음. RPL-454는 Phase 5 착수 시 재연결.)

## (d) Create Gate 충족 여부 — 미충족
근거: oh-my-ai `skills/jira-ticket/SKILL.md`. 기본은 Legacy Create, G3 Target Create는 활성화 승인 전 준비 전용(E.1).
| 조건 | 상태 |
|---|---|
| 기존 중복 검색 | 충족(이 문서 a) |
| Product·Primary Repository·Area 기재 | 초안에 있음 |
| 현재 Preview → `preview_id` 명시 승인 1회 | **미충족**(Owner 승인 없음) |
| 지원 유형(Epic 허용) | 충족 |
| G3(Product/Component 필드 customfield_10108/10109) | 활성화 승인 없음 → Legacy 경로 사용 |
| Confluence에 별도 "Create Gate" 문서 | 검색 결과 없음 |

## (e) Confluence 최소 Diff 제안
대상: 42500098 "AI Native Design Engineering — 외부 기술 흡수와 디자인 시스템 발전 전략" (https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/42500098, 수정 2026-11-24). 상단 30초 결론 바로 아래에 추가:
> **2026-12-16 후속:** Dev AI 화면 진단 결과를 근거로 "Design System V2" Epic 등록안을 준비했다(Owner 승인 대기, Jira 미등록). 범위는 기존 도구를 제품 화면으로 넓히는 것이며 신규 플랫폼은 없다. 승인 후 Epic 링크를 이 줄에 추가한다.

## 참고 자료
- Confluence 검색(제목): AI Native(42500098), 13. Dev AI Native Client(53510148, 2026-12-15, Client 전략·DS 무관). Modular Monorepo·Product Planning·Marketing & Growth·Product Analytics·Design Foundation 제목 페이지 없음.
- 비병합 브랜치(design-system, base origin/dev):
  - devai-art-direction-analysis(c0881c0, 12-14): 측정 스크립트(measure-product.js, measure-color.py)·외부 검수 11건 조치. 비규범. **재사용: 색 면적 측정 → Phase 5 검수 도구 후보.**
  - devai-ad-compare(29f9195, 12-11): A·B 시안(같은 문구), v0.4 기준선 캡처, 측정표. **재사용: B안·기준선 → Phase 2 입력.**
  - astra-design-review(77b12e3, 12-11): 외부 검수용 근거 패키지(Finance v0.5.1, Carelog v0.5, devai v0.4 캡처).
  - product-design-v02(8bb7896, 12-10): 3개 제품 v0.1~v0.3 시안·구현 인계. 규범 아님, Owner 승인 전 구현 금지. **재사용: Phase 6 입력.**
- Astra: 외부 종합 검수자. 저장소 원격만 읽고 판단. 정책: design-system docs/rules/motion.md:264 "2026-12-04 Astra 검토를 Owner가 독립 검토로 인정, 재검토는 수정분 Delta만". 가용성 정보는 저장소에서 미확인(UNKNOWN).
