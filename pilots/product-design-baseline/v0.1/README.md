# 제품 디자인 기준 시안 v0.1 (탐색 기준선)

- 상태: 탐색 기준선(v0.1). 규범·제품 계약·구현 지시 아님.
- 판정: v0.1은 기능 배치 수준으로 판정됨. 고도화는 v0.2에서 진행한다.
- 대상: Carelog, Finance, Dev AI 3개 제품의 첫 화면 구성 탐색.

## 파일 목록

- `ranikun-product-baseline.html`: 정적 HTML 시안(외부 의존성 없음, 시연용 JS 포함).
- `capture-finance-market-desktop.png`: Finance 시장 탐색 데스크톱 화면 캡처.
- `README.md`: 이 문서.

## 원본 인계 문서 (원문 보존)

# Ranikun Labs — 제품 디자인 기준 시안 v0.1

상태: Owner 검토 전 · 제품 기획/시각 탐색용. 승인된 제품 계약이나 구현 지시가 아님.
동반 파일: `ranikun-product-baseline.html` (외부 의존성 없는 정적 HTML, 시연용 JS).

## 목표

기존 Design Foundation과 제품 계약을 유지하며 Carelog의 업무 UX, Finance의 분석·탐색 MVP, Dev AI의 Private Beta 첫 사용자 여정을 구체화한다. 공통 디자인 시스템을 새로 구축하지 않는다. 단순 SVG·2D로 충분하며 고급 3D·영상은 현재 제외한다. 데이터 시각화는 장식이 아니라 제품 정보 표현으로 적극 활용한다.

## 제품별 기준

| 제품 | 사용자 목표 | 시안 범위 | 유지할 계약 / 남은 결정 |
|---|---|---|---|
| Carelog | 고객과 다음 업무를 파악하고 기록한다 | 일정, 고객 목록, 고객 상세 | 기존 Customer / CustomerEvent, 일정·고객 primary navigation, Compact·Teal, 기존 LOCK과 최신 제품 결정. 물리치료는 첫 적용 사례이지 범용 CRM의 핵심 타입이 아님. 전면 리디자인 금지. |
| Finance | 시장 탐색 → 기업 분석 → 판단 기록 → 복기 | 시장 지도·상대강도·테마 탐색, 실적 차트·비교표·공시 근거, 판단 기록 | 쓰론 중심 분석 UX + 앤트위키 탐색 UX. 가상 데이터와 차트 색/축/면적은 탐색 후보. 시세 이용권, 기간/분류/계산, Lens 지원, 실제 DART 연동, 기존 금융 정책 확인. 자동 저장 금지. |
| Dev AI | 서비스 이해 → 신청 → 초대 → 계정 → MCP 연결 → 첫 호출 | Landing, Beta 신청·초대, 회원가입·로그인, MCP 연결 홈, OAuth 권한 동의, 결과·관리 | RPL-464 GET 확인/POST 소비, RPL-282 인가 분리, Shared Identity, Wake/READY, SES 선행, 지원 Runtime 및 요청 권한 실제 확인. 연결 등록과 첫 호출 성공 분리. 전체 Console·결제는 제외. Dev AI 브랜드 중립 색은 제안. |

## 현재 검증

- Chromium headless + Playwright, HTML content 렌더: 12개 기본 화면 × 2개 표시 폭(1080px 이내 데스크톱/375px 모바일) × 2개 테마 = 48조합. preview 컨테이너 가로 overflow 검사 0건, JS pageerror 0건.
- 초대 상태 → 로그인, 첫 호출 성공 시연, 권한 해제 상태 전환 smoke PASS.
- 검증 환경의 file:// 접근 제한으로 HTML 내용을 set_content로 로딩. 실제 사용자 브라우저에서 파일 직접 열기 검증은 NOT_RUN.
- 실제 FE/BE, 실제 데이터, OAuth/메일/저장, 접근성 전체·실기기·공식 Design Gate, 독립 검수는 NOT_RUN. HTML 안의 수치와 계정은 예시. 버튼은 시연이며 실제 요청을 보내지 않는다.
- 이 시안은 DS 토큰/제품 브랜드를 참고한 탐색안으로, 정식 규범 준수 판정은 하지 않음. 실제 제품 컴포넌트 및 승인된 토큰과 매핑 필요.

## Claude 인계 — 검토용 설계와 구현 분리

1. 제품 Main별 기존 Jira와 승인 Docs/현재 Base·HEAD, 기존 화면/라우트·컴포넌트를 확인한다. 이 파일은 공통 탐색 자료로 읽고 제품 계약이 우선한다.
2. Carelog는 기존 화면과의 Delta만, Finance는 기존 RPL-127/293/298/299/300/301/146의 구현 진척 및 의존성만, Dev AI는 기존 RPL-464/282와 홈페이지 전략의 사용자 여정만 상세화한다. 독립 조사 병렬, Repo/Branch당 Writer 1명.
3. 화면별 목적/정보 구조/행동/상태/반응형을 실제 화면과 비교하고 필요한 시안만 제작한다. 의미 있는 대안 2~3개 중 추천 1개. 제품 결정이 필요한 변경과 단순 디자인 개선을 분리한다.
4. 기존 Design Skill과 Design Foundation, React Product Foundation을 적용한다. 실제 렌더 및 검수 결과를 제시한 뒤 Owner 승인 범위에서만 제품 계약/FE 구현으로 연결한다. 인증·API·데이터·YOU-CORE 변경 및 Source Merge는 기존 Gate 유지.
5. 기존 Confluence 상위 문서에는 제품 목표·요약·대표 화면·Git 링크만. HTML과 승인된 상세 설계는 각 제품의 기존 Git 문서/디자인 위치에 두고 전체 3종 파일을 모든 저장소에 복제하지 않는다. 정확한 저장소/경로는 기존 구조를 확인 후 제안. 공통으로 검증된 사례만 Design System에 환류.
6. 신규 티켓·문서·플랫폼 중복 생성 금지. 이번 인계 초안은 원격 쓰기나 코드 구현 승인 아님.

## 참고 정본

- [Design Foundation v1.1.8](https://github.com/ranikun-labs/design-system/blob/dev/AI_START_HERE.md)
- [Design Skill](https://github.com/ranikun-labs/oh-my-ai/blob/master/skills/design/SKILL.md)
- [Carelog FE README](https://github.com/ranikun-labs/carelog-fe/blob/dev/README.md)
- [Finance FE 로드맵](https://github.com/ranikun-labs/finance-harness-fe/blob/dev/docs/frontend-roadmap.md)
- [앤트위키 연구](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/48857089)
- [쓰론 연구](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/48496642)
- [Dev AI 홈페이지 및 Web Console UX 전략](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/50331651)
- [Dev AI 상품화 및 고객 전략](https://ranikunlabs.atlassian.net/wiki/spaces/RLAB/pages/50528257)
- [RPL-464](https://ranikunlabs.atlassian.net/browse/RPL-464) · [RPL-282](https://ranikunlabs.atlassian.net/browse/RPL-282)
