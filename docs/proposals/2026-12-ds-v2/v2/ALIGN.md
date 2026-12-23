# Design System V2 Epic 정렬 결과 (2026-12-16, 읽기 전용 · Jira/Confluence/Git 쓰기 0건)

결론: 디자인 시스템 전용 Epic은 Jira에 없다(Epic 검색 0건). 관련 업무 8건은 흩어져 있고 6건이 Epic 미연결. 새 Epic 1개 + 기존 업무 재연결이 맞다. Create Gate는 아직 미충족(Owner Preview 승인 없음).

## (a) Jira 재사용 표
내부 계획은 공개본에서 분리했다.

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
내부 계획은 공개본에서 분리했다.

## (d) Create Gate 충족 여부 — 미충족
내부 계획은 공개본에서 분리했다.

## (e) Confluence 최소 Diff 제안
내부 계획은 공개본에서 분리했다.

## 참고 자료
- Confluence 검색(제목): AI Native(42500098), 13. Dev AI Native Client(53510148, 2026-12-15, Client 전략·DS 무관). Modular Monorepo·Product Planning·Marketing & Growth·Product Analytics·Design Foundation 제목 페이지 없음.
- 비병합 브랜치(design-system, base origin/dev):
  - devai-art-direction-analysis(c0881c0, 12-14): 측정 스크립트(measure-product.js, measure-color.py)·외부 검수 11건 조치. 비규범. **재사용: 색 면적 측정 → 제품 화면 검수 도구 후보.**
  - devai-ad-compare(29f9195, 12-11): A·B 시안(같은 문구), v0.4 기준선 캡처, 측정표. **재사용: B안·기준선 → Dev AI 시안 비교 입력.**
  - astra-design-review(77b12e3, 12-11): 외부 검수용 근거 패키지(Finance v0.5.1, Carelog v0.5, devai v0.4 캡처).
  - product-design-v02(8bb7896, 12-10): 3개 제품 v0.1~v0.3 시안·구현 인계. 규범 아님, Owner 승인 전 구현 금지. **재사용: 제품 적용 설계 입력.**
- Astra: 외부 종합 검수자. 저장소 원격만 읽고 판단. 정책: design-system docs/rules/motion.md:264 "2026-12-04 Astra 검토를 Owner가 독립 검토로 인정, 재검토는 수정분 Delta만". 가용성 정보는 저장소에서 미확인(UNKNOWN).
