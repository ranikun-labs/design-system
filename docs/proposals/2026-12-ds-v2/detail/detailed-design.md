# Design System 통합 아키텍처 및 제품화 고도화 — 상세 설계

> **상태: 검토·승인 대기 초안.** 구현·게시 아님. Git·Jira·Confluence에 쓰지 않았고 배포도 하지 않았다. 작성일 2026-12-17.
> V1(Foundation v1.1.8)을 폐기·재설계하는 문서가 아니다. V1 위에서 "철학 → 제품 코드" 사이의 끊긴 길을 잇는 설계다. 메이저 버전은 정하지 않는다.
> 이름 주의: Confluence 54427649의 "Dev AI Design v2"는 Dev AI 화면 릴리즈 기록이다. 이 작업과 다르다.
> 근거 표기: **[실제]** 저장소에서 읽은 값(`저장소@SHA:경로:줄`) · **[계산]** 이 세션 계산 · **[추정]** 간접 근거 · **UNKNOWN/NOT_RUN** 확인 못함.
> 항목 분류 태그: **[기존 계약]**(이미 정본에 있음) · **[필수 구현]**(없으면 목표 불가) · **[시니어 제안]**(근거 있는 제안, 승인 필요) · **[제품 결정 필요]**(Owner/제품 세션 결정) · **[향후 seam]**(자리만 예약, 지금 구현 안 함) · **[과설계]**(지금 하지 않음).
> 정본 기준점: design-system `feadbae`(main, Foundation v1.1.8), oh-my-ai-fe `origin/dev 53c744c`(기준 저장소 확인: `ranikun-labs/oh-my-ai-fe`에서 `53c744c` 존재 확인, Content System이 쓴 omai-bplus `ce6d089`는 같은 저장소에서 존재하며 `53c744c`의 3커밋 이전 조상. omai-bplus 자체는 접근 불가(HTTP 403)라 이름 변경 여부는 UNKNOWN, 추정 안 함), finance-harness-fe `origin/dev 8dd9d01`, carelog-fe `origin/dev 7bd2bac`, react-product-foundation `c0aa5db`.

## 0. 30초 요약

- **해결할 문제**: Foundation(규칙·토큰·게이트)은 잘 만들어져 있는데 제품 코드까지 이어지는 길이 없다. 같은 Button·Badge·EmptyState가 세 제품에 따로 있고, Foundation 파생 CSS 변수 약 138개(Finance 58 + Carelog 80)를 사람이 복사하며, 어긋나도 제품 CI는 모른다. Dev AI는 아직 Foundation에 연결조차 안 됐다.
- **Owner 방향(반영)**: Dev AI는 **C안 Refined Identity** — A의 Forest Green·Deep Green+Lime·차분한 인상·메시지, B의 타이포·위계·여백·최소 카드·간결한 폼·목록과 구분선. 파랑 도입 금지. Finance·Carelog 브랜드 색 재선정 금지.
- **핵심 설계 결정 4개(추천)**:
  1. 규칙을 "금지"에서 **"원칙 + 허용 범위 + 제품별 예외 변형"**으로 정리한다. 서문이 이미 그렇게 말한다(`docs/04-guidelines.md:3`). 새 금지를 만들지 않는다.
  2. Token→Theme 연결은 **작은 CSS 생성 스크립트**(수작업 복사 제거, 생성물은 정본 저장소에 두고 해시 검사). Style Dictionary·Component Token은 필요 입증 전 [과설계].
  3. react-ui는 **P0 소비 계약**(Foundation 유틸리티 제공·Theme 적용·CSS import)을 먼저 닫고 나서 컴포넌트를 1개씩 늘린다. Dev AI가 Card를 못 쓰는 문제가 P0의 첫 증거다.
  4. Validator는 **객관 검증만** 자동 차단하고, 미적 판단은 사람·독립 Reviewer가 한다. 자동 PASS ≠ 디자인 품질 PASS.
- **지금 가능 / 이번 변경 / 아직 안 되는 것**: 지금 가능 = Foundation 문서·토큰·DS 내부 게이트·Design Skill. 이번 변경 = 이 설계 문서와 구조도(제안). 아직 안 됨 = 제품 CI 값 비교(RPL-454 차단), Theme 생성, Dev AI 토큰, react-ui Button 등.
- **Owner 결정**: §15의 7개.

### 이번에 바로잡은 사실(이전 초안 정정 포함)

| 항목 | 정정 후 | 근거 |
|---|---|---|
| RPL-148 | **Feature(Epic 아님)**. 부모 없음. Epic은 한 계층 위라 "RPL-148 하위 Epic"은 불가. 디자인 Epic이 필요하면 148의 **상위**로 만들고 Create Governance 승인(코멘트 10873)이 필요 | tech-design §0·§1 U2·U3 |
| RPL-454 차단 | 사유 = **제품 저장소 쓰기 권한**(제품 세션 승인, 코멘트 11274). 기술 문제가 아니다. "Theme 매핑 계약 부재"는 **별도의 기술 선행조건**으로 분리해 둔다 | tech-design §1 U1 |
| Carelog 3px Status Rail | **금지가 아니라 허용 계약**(`docs/04-guidelines.md:71`, `tokens/foundation.tokens.json:904-909`, `docs/05-specs.md:11,140`) | 아래 §6 |
| Finance 36px | 표 행 높이가 아니라 **작은 버튼 높이**(`size.control-small`, `foundation.tokens.json:924`) | |
| Dev AI 파랑 vs 녹색 | 전역 `globals.css:21,39`는 파랑, 실제 라우트는 전부 `.beta-landing`(`AppRouter.tsx`)이라 **화면에서는 녹색**(`product-tokens.css:26,28`). 둘을 섞어 말하지 않는다 | §4.1 |
| `#3182f6` 출처 | `#191f28`·`#8b95a1`·`#4e5968`·`#f04452`와 같은 묶음이지만 **색 코드 일치만으로 외부 복제라고 단정하지 않는다.** 출처 주석은 없음(UNKNOWN) | `globals.css` |

---

## 1. 결정된 방향 요약 [기존 계약 + 제품 결정 반영]

| 항목 | 내용 | 태그 |
|---|---|---|
| 이름 | **Design System 통합 아키텍처 및 제품화 고도화** (V1 폐기·재설계 아님, 메이저 버전 미정) | [제품 결정 반영] |
| 원칙 | 하나의 공통 디자인 철학 / 제품별 브랜드 정체성 / 하나의 공통 UI 구현 체계 / 독립적인 제품 경험 | [기존 계약: 51347457 §8] |
| 품질 기준 | Apple×Toss 수준의 정제·위계·문구·접근성. **복제 금지.** 전문 서비스(Linear·Vercel·TradingView 등)는 **기능·정보구조 참고만**, 시각 스타일 채택 안 함 | [제품 결정 반영] |
| Dev AI | **C안 Refined Identity 기본.** A에서 Forest Green·Deep Green+Lime·차분한 인상·브랜드 메시지를 계승. B에서 타이포·위계·여백·카드/테두리/그림자 최소·간결한 폼·목록·구분선을 흡수. 후보 팔레트(정본 아님): Primary `#216247` · Deep Green `#162E25` · Lime `#E0F4A5` · Paper `#FBFBF8` · Ink `#18221E` · Muted `#56635D`. **파랑 도입 금지** | [제품 결정 반영] |
| Finance·Carelog | 브랜드 색(Finance `#1d64d8`, Carelog `#007974`) **재선정 금지.** 값 변경 없이 구조·소비만 정리 | [제품 결정 반영] |
| Dev AI V0.1 | RPL-519 범위·일정 **불변.** 이 작업은 V0.1 범위를 넓히지도 지연시키지도 않는다 | [제품 결정 반영] |
| 방법 | 일괄 마이그레이션·출시 차단 금지. 근거가 쌓인 것부터 1개씩 | [시니어 제안] |

**계산으로 확인한 후보 팔레트 대비 [계산]**

| 쌍 | 비율 | 판정 | 설계 함의 |
|---|---|---|---|
| 흰 글자 on Primary `#216247` | 7.23 | 4.5 충족 | 주 버튼 글자는 **흰색만** (어두운 글자 2.20 → 금지) |
| Primary on Paper `#FBFBF8` (링크·텍스트 버튼) | 6.98 | 충족 | 텍스트 링크 색으로 사용 가능 |
| Ink `#18221E` on Paper | 15.75 | 충족 | 본문 |
| Muted `#56635D` on Paper | 6.07 | 충족 | 보조 글자 |
| Lime `#E0F4A5` on Deep Green `#162E25` | 12.16 | 충족 | 어두운 밴드 위 Lime 버튼·표식 가능 |
| Ink on Lime | 13.72 | 충족 | Lime 바탕 글자는 Ink/Deep Green |
| **Lime on Paper** | **1.15** | **비텍스트 3:1 미달** | Lime은 Paper 위에서 **단독 신호로 쓸 수 없음**(제목 마커는 "장식, 의미 전달 아님"으로만 허용) |
| **Primary vs Deep Green** | **2.0** | 구분 신호로 부족 | 두 녹색의 차이로 상태·선택을 표현하지 않는다 |

---

## 2. L1~L6 계층 + 지원체계 [시니어 제안, 6계층은 보강 제안]

> 구조도: `arch-layers.png`(`diagrams.html` §1). 계층 이름·번호는 **제안**이다. 기존 Foundation 문서의 용어(Primitive/Semantic/Brand/Density)와 충돌하지 않게 L2 안에 흡수했다.

### 2.1 계층 표

| 계층 | 책임 | 정본 위치 | 의존 방향 | 변경 승인 | 소비 방식 | 공통/제품 독립 |
|---|---|---|---|---|---|---|
| **L1 철학·품질 기준** | 왜·무엇을 지키나(Apple×Toss 기준, 기본 차분 B + 핵심 강조 C, 복제 금지) | Confluence 51347457 §2.3·§8(요약) + `design-system docs/02 §10`, `docs/04 §1`(규범) | 없음(최상위) | Owner | 읽기. 코드로 소비하지 않음 | **공통** |
| **L2 Foundation** | Primitive·Semantic·Mode·Density·Radius·Motion·접근성·반응형 규칙과 토큰 | `design-system tokens/*.tokens.json`, `docs/02·04·05·06`, `docs/rules/*` | L1에 순응 | Owner + 디자인 게이트 통과 | JSON/문서. 제품은 L3 Theme 경유로만 | **공통(값 하나)** |
| **L3 Brand·Theme** | 제품 정체성(색 5토큰, 허용 위치, Density 선택, 표현 강도) → 제품별 CSS 변수 | `tokens/brand.<product>.<mode>.tokens.json` + **Theme 매핑 계약(§7, 신설)** + 제품별 Identity 문서 | L2만 읽음 | **제품 Owner 결정** + L2 게이트 | 생성된 Theme CSS(`[data-product]`) | **제품 독립** (구조는 공통) |
| **L4 공통 React UI** | 접근성·상태·키보드가 보장된 컴포넌트 | `design-system packages/react-ui` (`@ranikun-labs/react-ui`) | L2·L3 변수만 읽음. 제품 이름·업무 로직 의존 금지 | 패키지 PR + 컴포넌트 테스트 + 독립 검수 | npm 패키지(GitHub Packages) + CSS export | **공통** |
| **L5 Patterns** | 컴포넌트 조합·화면 구조 가이드(로딩·오류·빈 상태, 폼, 목록·상세…) | 규범 가이드는 `design-system docs/`, 조합 코드는 중복 근거가 생기면 react-ui, 도메인 흐름은 제품 | L4 위 | 가이드=Owner, 코드=패키지 PR | 문서 + (선택) 조합 컴포넌트 | 구조 공통, **업무 흐름은 제품** |
| **L6 제품 FE·경험** | 업무 로직·화면·제품 용어·라우팅 | 각 제품 저장소 | L3·L4·L5 소비 | 제품 세션/Owner | 제품 코드 | **제품 독립** |
| 지원 **RPF** | 신규 제품 출발점(Starter, Theme 초기화, CI 골격) | `react-product-foundation` | L2~L4를 *소비하도록 안내* | RPF Owner | 복사 출발 → 이후 패키지 소비 | 공통 |
| 지원 **Design Skill** | 작업 때 정본 조회 경로·체크리스트 안내(규범 복사 금지) | `oh-my-ai skills/design` (RPL-444) | L1~L5를 **가리키기만** | 하네스 변경 절차 | 에이전트 호출 | 공통 |
| 지원 **Validator** | 객관 검증(토큰 해시·대비·포커스·금지 패턴) | `design-system verification/`(정본), 제품 CI 연결은 RPL-454 | L2·L3 값 읽음 | Gate 변경=Owner | CI 스텝 | 공통(제품 입력만 다름) |
| 지원 **Design Gate/Review** | 병합 전 판정: 자동 게이트 + 독립 Reviewer + Visual Review | `design-gate.yml`(RPL-507) + 검수 체크리스트(`docs/06`) | Validator 결과 + 사람 판정 | Owner | PR 체크 | 공통 |

**의존 방향 규칙 [필수 구현]**: 화살표는 위(L1)→아래(L6) 한 방향이다. 하위가 상위를 *읽는* 것은 허용, 상위가 하위를 아는 것은 금지(예: react-ui가 `if (product === 'carelog')` 금지, L2가 제품 이름 언급 금지). 현재 `foundation.tokens.json` 설명에 "Carelog LOCK card 12"처럼 제품 문맥이 섞인 곳이 있는데(`:855` 인근) 설명 문구라 영향은 없지만 정리 후보다 [시니어 제안, 후순위].

### 2.2 공통화 vs 제품 독립 경계

| 공통(한 곳에서 소유) | 제품 독립(제품이 소유) |
|---|---|
| 철학, Foundation 토큰 값, 반경·모션·접근성 기준, react-ui 컴포넌트 구조·상태·키보드, Pattern의 *문구 틀과 레이아웃 규칙* | 브랜드 색 5토큰과 허용 위치, 제품 용어, 밀도 선택(Finance Comfortable·Carelog Compact), 업무 로직·도메인 컴포넌트, 인증·OAuth·결제 흐름, 라우팅·내비게이션 구성 |
| **경계 시험(제안)**: "다른 제품이 이 이름·값을 바꿔도 내 화면이 안 깨지는가?" 아니면 공통에 넣지 않는다 | **중복 소유 금지**: 한 컴포넌트를 react-ui와 제품이 동시에 정본으로 갖지 않는다(§8.4, §10) |

**하지 않을 것 [과설계]**: 계층 사이 자동 의존성 그래프 도구, 제품별 포크, 계층마다 별도 저장소.

---

## 3. L2 Foundation — 유지/보강/변경 후보

> 범례: **유지** = 변경 없음 · **보강** = 문서·규칙 추가(값 불변) · **변경 후보** = Owner 결정 시 값·계약이 바뀜. 값 변경은 이 설계에서 *제안만* 한다.

| 영역 | 현행 [실제] | 판정 | 내용 | 태그 |
|---|---|---|---|---|
| **Typography** | 9역할 12~24px, 위계=크기·굵기·명도(`docs/02:77-91`). Pretendard Variable 세 제품 공통 | **유지 + 보강** | (a) B에서 흡수할 "큰 위계 차"는 `page-title` 24→**제품 Theme의 Identity 표현**(랜딩 전용 display)으로 둔다. 업무 화면 9역할은 불변. (b) 숫자 `tabular-nums`를 규칙화(`docs/04:48`에 이미 있음→검사 후보). (c) 랜딩 display는 Foundation 역할이 아니라 **제품 랜딩 표현**이므로 9역할에 추가하지 않는다 | [기존 계약]+[시니어 제안] |
| **Spacing** | 4~48 스케일, 역할별 표(`docs/02:58-70`) | **유지** | B의 "여백으로 구분"은 이 스케일 안에서 해결(섹션 40/32). 스케일 밖 값은 예외 목록(`docs/04:65-84`)에 사유 기록 | [기존 계약] |
| **Radius** | badge 6·control 10·inset 12·card 16·sheet 24·full(`foundation.tokens.json:855-894`), 밀도와 분리(D3) | **유지** | Dev AI 현행 `--radius:1rem`=16과 같음. 새 반경 도입 안 함 | [기존 계약] |
| **Elevation** | 그림자는 Overlay만(`docs/02:13,55`) | **유지(+Dev AI 정리)** | B 흡수와 일치. Dev AI의 `Card shadow-sm`·`Button shadow-xs`는 Foundation 위반이라 **Dev AI가 맞춘다**(정본 변경 아님) | [기존 계약] |
| **Motion** | 120/200/280ms 상한, 이징 키워드, `prefers-reduced-motion`(`docs/rules/motion.md §1.2`) | **유지** | 랜딩 스크롤 모션 등 새 연출은 이 상한 안. 제품 모션 검사는 §12 | [기존 계약] |
| **Iconography** | 기능 4종(뒤로·셰브런·체크·더하기)+탭 아이콘, 장식 금지(`docs/04:12`) | **보강(사유 정리)** | 규칙 자체는 유지. 단 Experience Language가 "상태 글자+아이콘(배경 없음)"을 쓰려면 **상태 아이콘(성공·경고·오류)의 허용 목록** 정의가 필요 — 현재는 위험·오류 경고 아이콘만 예외(`docs/06` D1). 상태 아이콘 허용 모양 목록 추가 = **변경 후보**(Owner) | [제품 결정 필요] |
| **Semantic Color** | 상태색은 브랜드와 독립(D3), 상태 라벨은 텍스트(`docs/02:17`) | **유지(+구분 명시)** | **브랜드 녹색(Dev AI Primary)과 Semantic Success 녹색을 다른 토큰으로 유지**한다(§4.1). Success `#1b6b42`(예시값, 탐색 시안)와 Primary `#216247`은 육안으로 가까워 혼동 위험 → 성공은 "아이콘+글자", 브랜드는 "행동 버튼·링크"로 쓰임을 분리 | [시니어 제안] |
| **Accessibility** | 대비 4.5/3, 포커스 2px+offset 2, 터치 44, 320px 리플로 | **유지 + 한 곳 보강** | Dev AI 입력 테두리 ≈1.35:1(비텍스트 3:1 미달)은 `color.line.control`로 교체해 해결(§7.2). Dev AI Button의 `ring-[3px] ring-ring/50`(shadcn 기본)은 Foundation 포커스(2px + offset 2)와 달라 **교정 대상** | [기존 계약] |
| **Responsive** | 폰 단일열, 768 레일, 1100 사이드, 제품 Host 우선(`docs/02:136`, `docs/rules/responsive-layout.md`) | **유지** | 랜딩 폭 1024 + 글 열 720도 이미 규칙(R1·R3) | [기존 계약] |
| **Density** | Comfortable(Finance)·Compact(Carelog) 제품 고정, 지원 조합 4개(`docs/02:23-33,134`). `control-compact` 설명에 "데스크톱 포인터는 40 허용"(`foundation.tokens.json:922`) | **유지 + 새 축은 [향후 seam]** | Dev AI는 Comfortable 사용 **제안**(지원 조합 표에 행 추가 필요 → 변경 후보, Owner). Finance Data 밀도는 §4.2 | [제품 결정 필요] |

---

## 4. 제품별 Identity

### 4.1 Dev AI — C안 Refined Identity

**(1) 브랜드 녹색 vs Semantic Success 구분 [시니어 제안]**

| 구분 | 브랜드 녹색(Primary `#216247`) | Semantic Success |
|---|---|---|
| 의미 | 행동·선택·현재 위치("이 제품의 손") | 결과 상태("잘 됐다") |
| 토큰 | `color.brand.strong` (L3) | `color.status.success.*` (L2) |
| 표현 | 버튼 채움·링크·포커스·선택 | 글자 + 아이콘(색 단독 금지) |
| 규칙 | 한 화면 Strong 버튼 0~1(`docs/02:97-102`) | 상태 라벨 텍스트 필수(`docs/02:122`) |

**(2) 후보 팔레트의 허용 위치·목적 [제품 결정 필요 — 후보, 정본 아님]**

| 색 | 허용 위치 | 목적 | 금지 |
|---|---|---|---|
| Primary `#216247` | Strong·Subtle 버튼, 텍스트 링크, 포커스, 선택, 현재 위치 | 행동 신호 | 제목 글자색, 배지 배경, 면 장식(§1-1 계승) |
| Deep Green `#162E25` | **하단 베타 밴드 1곳(C4 위치 확장 후보 — Owner 승인 전 제품 비적용. 현행 C4 제안 §6.3-1은 머리 영역만. Foundation 준수안 아님)**, 어두운 영역 바탕, 본문 대비 짝 | 정체성 "무게" 한 곳 | 한 화면 2곳 이상, 카드 바탕 반복 |
| Lime `#E0F4A5` | 밴드 위 버튼, 제목 옆 **작은 마커** | 시각 포인트(장식, 정보 아님) | Paper 위 단독 신호(1.15:1), 상태 표시, 배지 |
| Paper `#FBFBF8` | 페이지 바탕 | 차분한 인상 | — |
| Ink `#18221E` / Muted `#56635D` | 본문 / 보조 | 가독 | Muted를 장식에 사용 |
| **강조색(추가 색) 없음** | — | 색 면적 최소 | 파랑·주황 신규 도입 금지 |

- **제목 크기 주의(후보 분리)**: 랜딩 시안의 Hero 외 h2 38px는 C9(§6.3-3, Hero 제목 1개 한정) **범위 밖**이다. 기존 9역할 준수안(최대 24px)과 예외 확대 후보(38px)를 분리해 두며, Owner 승인 없이 Foundation 예외를 넓히지 않는다. Hero 자간 `-.045em`도 정본 자간 토큰(약 -0.02em 이하)과 맞지 않는 후보다(`landing/landing-notes.md` §6).
- 근거: 탐색 시안 C의 "녹색은 버튼·작은 표식에만, Deep Green은 밴드 1곳, Lime은 마커·밴드 버튼에만"(ds-explore/exploration.md §2). **Lime 마커와 Deep Green 밴드는 Foundation §1-1("제목·배지·장식에 브랜드색 금지")과 충돌**하므로 §6 충돌표 행 3·4에서 처리한다. 허용 범위는 `docs/rules/decoration.md §1`의 "지정 화면(제품 소개)"에 해당하는 **랜딩 한정**으로 두는 것이 가장 작은 변경이다(§5.1).

**(3) 랜딩 브랜드 표현 vs 제품 내부 기능 표현 [시니어 제안]**

| | 랜딩(공개·소개) | 제품 내부(연결·설정·동의·로그인) |
|---|---|---|
| 목적 | 첫 인상·신뢰 | 작업 완료 |
| 색·장식 | Deep Green 밴드 1·Lime 마커 허용(지정 화면 예외) | **Primary 행동색 + 중립만.** Lime·밴드·마커 0 |
| 타이포 | display 위계(큰 제목) 허용 | Foundation 9역할 |
| 구성 | 열린 섹션·구분선·큰 여백 | 카드 최소(묶음에만), 구분선 한 겹 |
| 기준 | `decoration.md` "제품 소개" 전용 화면 | 업무 화면 규칙 그대로 |

**(4) 전역 파랑 정리 방안 — 사용 경로 확인 후 [실제 + 제안]**

| 확인 항목 | 결과 | 근거 |
|---|---|---|
| 전역 파랑 정의 | `--primary`·`--ring` `#3182f6`(라이트 `globals.css:21,39`, 다크 `:55,:72`) | oh-my-ai-fe@53c744c |
| 녹색 덮어쓰기 범위 | `.beta-landing` 안에서만(`product-tokens.css:2,26,28`). 라우터의 **모든** 라우트가 `<BetaLayout/>`(`.beta-landing`) 하위(`AppRouter.tsx`) | |
| 파랑이 보일 수 있는 경로 | ① `.beta-landing` **밖에서 렌더되는 요소** ② 라우트 밖 파일 | |
| ① Portal | **현재 Radix·Dialog·Toaster·`createPortal` 의존 없음**(`git grep` 0건). → 현재 영향 0. 다만 **Dialog·Popover·Toast를 도입하는 순간** body 직하위로 렌더되어 `.beta-landing` 밖 → **파랑이 즉시 노출**된다 | git grep |
| ② 미라우팅 | `AppHomePage`·`SettingsPage`·`PublicHomePage`·`FeaturesPage`·`ItemsPage`(Button·Card 사용)는 라우터에 없음 → 렌더 안 됨. `PageHeader`는 `Button` 사용(미라우팅 페이지에서만 호출 [추정]) | AppRouter.tsx + grep |
| 다크 | 앱에 `.dark` 토글 코드 없음(main.tsx·index.html grep 0건) → 다크는 현재 라이브 표면 아님 [추정] | |
| 라우트 안 공통 컴포넌트 | `Input`·`Textarea`(BetaApplyPage·LoginPage 등)는 `.beta-landing` 안에서 `--ring`을 읽어 **녹색** | |

**제안(정리 순서)**: ① (구조) 전역 `:root`의 `--primary`·`--ring`을 **파랑에서 Theme 토큰 참조로** 바꾼다(값 직접 정의 제거 → `[data-product="devai"]` Theme이 정의). `.beta-landing`의 덮어쓰기는 "임시 브리지"로 두었다가 Theme 전환 후 삭제. ② (시점) **Dev AI 제품에 Dialog 계열을 실제 적용하기 전에 반드시** 완료(Portal 노출 방지). 이 조건은 Dev AI 제품 적용에만 걸린다. 공통 React UI의 Dialog 설계·개발(Phase 3)은 이 정리에 종속시키지 않는다(Owner 승인 2026-12-17, 방향 승인·제안 기록). ③ (검증) 라우트 12개 + 미라우팅 파일 grep으로 "파랑 리터럴 0" 확인, 렌더는 NOT_RUN→Pilot에서 수행. ④ 같은 정리에서 `#191f28`·`#8b95a1`·`#4e5968`·`#f04452` 직접 값도 Semantic 토큰 참조로 치환(출처 단정 없이 "Foundation 토큰이 아닌 리터럴"이라는 이유만 사용). 순서를 지키면 **V0.1 화면에 변화 0**(녹색은 이미 적용 중).

**주의**: `beta-landing.css`에는 한쪽 4px 테두리(`:584,:868,:1032`)·상단 2px 선(`:719,:983`)이 **현재 존재**한다. 한쪽 테두리는 `docs/06` D1-b(카드 테두리 4변 0)와 긴장하지만 이 CSS는 DS 게이트 입력이 아니라서 **기계가 못 잡는 영역**이다(§6 행 2).

### 4.2 Finance — Data 영역 밀도 [제품 결정 필요, 대표 화면 기준 검토]

| 질문 | 답 |
|---|---|
| 현행 [실제] | Comfortable 고정(control 48, row 56). `size.control-small 36`은 **작은 버튼**. Compact는 Carelog 전용(`docs/02:32,134`). 데스크톱 전환은 `@media (min-width:1024px)` |
| 표 현황 | 표는 `FinancialComparisonTable.tsx` **1개**(`min-w-[480px]`, `tabular-nums` 이미 사용). 대표 고밀도 화면이 아직 1개뿐 |
| Foundation이 이미 허용하는 것 | `control-compact` 설명에 "desktop pointer layouts may use 40 as a responsive exception"(`foundation.tokens.json:922`) — 선례는 **Compact에만** 있고 Comfortable엔 없음 |
| 새 밀도 축(`density.data`)이 필요한가 | **지금은 근거 부족.** 데이터 표 화면이 1개이고 행 높이 요구 수치가 미결(36은 버튼 값이라 후보 아님). 지금 만들면 지원 조합 4→5, QA 항목 증가, 터치 44 규칙과 충돌 해소까지 비용만 생김 |
| 추천 | **[향후 seam]**: 이름 `density.data`를 예약하고 규칙 문서에 "도입 조건"만 적는다 — ① 데스크톱 데이터 표 화면 ≥2개 확정(시세/재무/복기 목록 등), ② 목표 행 수 또는 행 높이를 Owner가 숫자로 지정, ③ 터치(pointer: coarse)·키보드 포커스 영역은 44 유지 조건 명시. 조건 충족 시 "영역 단위 variant(`pointer: fine`+표 한정)"로 구현해 **제품 예외가 아닌 확장**으로 한다. 지금 하는 것 = 표 `tabular-nums`·숫자 정렬 규칙 확인뿐 |
| 버리는 것 | 지금 당장 빽빽한 표 |

### 4.3 Carelog — Status Rail

| 질문 | 답 |
|---|---|
| 목적 | 예정/정리 필요/완료 상태를 **글자 라벨 + 3px 레일**로 이중 전달. 색만으로 상태를 전달하지 않는 규칙(`docs/05-specs.md:150`)의 보조 시각 |
| 현행 [실제] | `size.rail=3px`(`foundation.tokens.json:904-909`), 사용 3곳: `AgendaRow`(일정 목록 행마다), `EventDetail`, `CustomerUpcoming`(`carelog-fe@7bd2bac`). 상태→색: planned·warning·neutral(`docs/05-specs.md:140-141`) |
| 반복 문제 | 목록 행마다 반복되면 **색 막대가 세로로 줄지어** 시선을 빼앗고(탐색 시안 Before/After 1번), Compact 행에서 8~16px 간격과 겹쳐 밀도가 높아 보인다. 문서가 "금지"로 쓰는 곳은 **없다**(허용 계약) |
| 대체 표현 후보 | 상태 라벨(글자) + 작은 상태 아이콘(+ 위 §3 상태 아이콘 허용 목록) + 같은 상태는 그룹 헤더로 한 번 |
| 타임라인 예외 | 순서·시간을 잇는 타임라인은 선(2px, `docs/04:70`)을 이미 허용 → **레일을 타임라인에서는 유지**하는 원칙 후보 |
| 제품 계약 변경 후보 | Carelog 제품 의미 계약(`carelog-architecture` `03-screen-specs.md` 등)과 Teal 확정(RPL-468)과는 **별개 축**이다. 변경한다면 (a) Carelog 계약의 "행 레일" 항목, (b) `size.rail` 사용 범위 한정 문구, (c) 타임라인 예외 문구 3곳만. 정본(Foundation)을 "레일 금지"로 바꾸지 않는다 |
| 추천 | **지금 계약 유지.** Carelog 파일럿 단계(Phase 6)에서 "대체 표현" 시안 1세트를 만들어 같은 대표 화면에서 비교한 뒤 **Carelog 세션이** 결정. 가정만으로 계약 변경 금지 [제품 결정 필요] |

---

## 5. Visual Language / Experience Language

### 5.1 Visual Language [시니어 제안 + 기존 계약 대조]

| 요소 | 기준(안) | 근거·기존 계약 | 태그 |
|---|---|---|---|
| 색 목적·강조 우선순위 | 1) 텍스트(Ink) 2) 행동(Primary) 3) 상태(Semantic) 4) 장식(랜딩 한정). **위계는 색보다 크기·굵기·명도** | `docs/04:8` | [기존 계약] |
| 타이포 위계 | 화면당 Key 1~2 영역, `page-title` 1개, `key-value` 1개 이하(`docs/02:153-160`). 랜딩 display는 제품 표현 | | [기존 계약] |
| 여백·정렬 | 관련 8 / 섹션 40(32). 구분은 **여백 → 구분선(1px) → 면** 순으로 시도 | `docs/04:10` | [기존 계약] |
| 섹션 구분 | 열린 섹션(구분선 + 여백)을 기본, 카드는 "의미 있는 묶음"에만 | `docs/04:9` | [기존 계약]+[시니어 제안] |
| Card/Surface | 테두리·그림자 없음, 명도 차이로 구분, 카드 안 카드 금지(inset만 예외) | `docs/02:52,53,56` | [기존 계약] |
| 테두리·그림자 목적 | 테두리=입력 경계(비텍스트 3:1)·선택 상태 안쪽 2px만. 그림자=Overlay만 | `docs/02:52,55` | [기존 계약] |
| 아이콘·배지 | 아이콘 4종+탭. 배지는 **상태에만**, 날짜·출처·개수는 텍스트 메타 | `docs/04:11-12` | [기존 계약] |
| 반응형·밀도 | 폰 단일열, 데스크톱은 재구성, 제품 Host 우선 | `docs/04:55-58` | [기존 계약] |
| 브랜드 vs 기능 표현 | 브랜드 표현(밴드·마커·display)은 **지정 화면(랜딩)에서만**, 기능 화면은 행동색+중립 | `decoration.md §1`을 근거로 확장 | [시니어 제안] |

### 5.2 Experience Language

| 요소 | 기준(안) | 근거 | 태그 |
|---|---|---|---|
| 행동 우선순위 | Strong 0~1 / Subtle 1~2 / Neutral / Text. 위험 행동은 낮은 강도라도 라벨이 결과를 말함 | `docs/02:97-112` | [기존 계약] |
| 한국어 UX Writing | 해요체, 동사형 버튼, 오류=무슨 일→왜→다음 행동, 내부 용어 금지, 결과를 말하는 확인 문구 | `docs/04:15-31`, `docs/rules/ux-writing.md` | [기존 계약] |
| Dev AI 영어 용어 | MCP·OAuth 등은 처음 한 번 쉬운 말 병기 | exploration §1 | [시니어 제안] |
| 입력·검증·오류·재시도 | 필드 아래 오류 문장, 입력 보존, 토스트 단독 금지 | `docs/02:126-127` | [기존 계약] |
| Loading·Empty·Disabled·Success | 라벨 유지+스피너+클릭 막기 / 빈 화면 틀 / Disabled 이유는 옆 메타 / 저장 결과+다음 행동 | `docs/02:112`, `docs/rules/save-outcome-and-next-action.md` | [기존 계약] |
| 위험 행동 확인 | 결과를 말하는 문구, 취소에 보존 결과, 포커스 첫 비파괴 버튼 | `docs/04:22-23`, `docs/05:41` | [기존 계약] |
| Keyboard·Focus·SR | 포커스 2px+offset 2, `aria-live=polite` 결과 알림, 모달 포커스 트랩 | `docs/05:41,150` | [기존 계약] |
| Motion·Reduced Motion | 120/200/280 상한, 감소 모드 투명도만 | `docs/rules/motion.md §1.2` | [기존 계약] |
| 모바일 vs 데스크톱 | 모바일=단일 흐름·하단 고정 Strong 1, 데스크톱=목록\|상세 2칸 | `docs/rules/wide-layout.md` | [기존 계약] |

### 5.3 탐색 시안 Before/After 7항목 분류 — 일괄 금지 승격 금지

> 원칙: 탐색 시안의 After는 **시안**이지 규범이 아니다. 각 항목을 "원칙 / 허용 범위 / 제품별 예외 / 자동 검증 가능?"으로 쪼개 필요한 만큼만 Foundation 문구에 반영한다.

| # | 항목(After) | 원칙(기본) | 허용 범위(예외 허용 조건) | 제품별 예외 | 자동 검증 |
|---|---|---|---|---|---|
| 1 | 카드 왼쪽 레일 제거 → 문구+아이콘+여백 | 기본은 레일 없이 라벨+여백 | **순서·시간 타임라인**은 선/레일 허용 | **Carelog 3px 레일 = 기존 허용 계약 유지**(§4.3) | 부분: 레일 폭 `size.rail` 외 값 검출 가능, "행마다 반복" 판정은 사람 |
| 2 | 행마다 반복 배지 → 같은 상태는 묶어 한 번 | 배지는 상태에만, 반복 시 묶기 | 상태가 행 단위로 의미 있으면 개별 표시 | 제품 의미 계약이 우선 | 불가(의미 판정) → 사람 |
| 3 | 진한 테두리·그림자·카드 중첩 → 구분선 한 겹+여백 | 카드 테두리·그림자 0, 카드 중첩 금지 | 선택 행 안쪽 2px, inset 1단 | **Dev AI는 현행 위반 → 맞춤**(정본 변경 아님) | **자동**(D1-a·b, 카드 중첩은 부분) — 단 **Dev AI CSS는 게이트 입력 밖** |
| 4 | 대문자 머리글 지브라 표 → 제목+설명 목록 | 모바일은 목록형 | **데스크톱 데이터 표는 표 유지**(밀도 규칙 필요, §4.2) | Finance Data 영역 | 불가 → 사람 |
| 5 | 장식 아이콘 제거 | 4종+탭 외 금지 | 위험·오류 경고, (제안) 상태 아이콘 허용 목록 | 랜딩 지정 화면은 `decoration.md` | **자동**(D1-c) |
| 6 | 전부 굵게 → 위계 1개 | `key-value` 1개, Key 1~2 영역 | 랜딩 display | 제품 랜딩 | 부분(K1 영역 세기 일부 자동) |
| 7 | 강조색 남발 → 한 곳 | Strong 0~1, 브랜드색은 행동에만 | 랜딩 밴드·마커(지정 화면) | Dev AI 랜딩 | 부분(Strong 개수) |

→ **금지 문구를 새로 만드는 항목은 0개.** 변경은 모두 "허용 범위·예외 변형" 쪽이다.

---

## 6. Foundation 충돌표

> 읽는 법: **충돌 = 새 방향(C안 + 공통 철학)이 *기존 계약 문구*와 어긋나는가.** 제품 구현이 계약을 어기는 경우(Dev AI 카드 그림자 등)는 "충돌"이 아니라 **구현 미준수**로 따로 표기한다. 정본(Foundation)을 바꾸기 전에 *구현을 맞추는 쪽이 싸지 않은지*를 먼저 본다.
> 사전 사실: 자동 게이트 D1·T1 등은 **design-system 안의 `preview/screens/`와 CSS를 검사**한다(`verification/interaction-test.js:644-668`). **제품 소스는 보지 않는다.** 그래서 "자동 검사 영향"은 *DS 게이트 영향*과 *제품 CI에 연결했을 때 영향*을 구분한다.

### 6.1 계약·구현·방향·충돌

| # | 항목 | 기존 계약·근거(`design-system@feadbae`) | 현재 제품 구현 [실제] | 새 방향(C안) | 충돌 |
|---|---|---|---|---|---|
| C1 | 카드 테두리·그림자 | `docs/02-foundation.md:52`(카드 테두리·그림자 없음), `:55`(그림자는 Overlay만), `docs/04-guidelines.md:9`, `docs/06-qa-checklist.md:27` D1-a·b(예외 0, `interaction-test.js:506-507`) | Finance·Carelog 준수. **Dev AI**: Card `border shadow-sm`(`card.tsx`), Button `shadow-xs`(`button.tsx`) | B 흡수: 카드·테두리·그림자 최소 | **없음(방향=계약).** Dev AI **구현 미준수** |
| C2 | 한쪽 테두리·상단선 | 명문 허용·금지 **없음**. `docs/rules/decoration.md:127-129`는 비규범 후보이며 원문 미확인(UNKNOWN). D1-b는 카드 4변 0px만 판정 | Dev AI `beta-landing.css:584,868,1032`(`border-left: 4px`), `:719,983`(`border-top: 2px`) | C안은 구분선 한 겹·최소 표현 | **회색지대.** 계약에 없음 → D1-b가 *카드에서* 잡을 수 있음 |
| C3 | 카드 중첩 | `docs/02:56` 금지, `:53` inset 1단 예외 | 미확인(Dev AI 중첩 여부 NOT_RUN) | 열린 섹션이라 중첩 줄어듦 | **없음** |
| C4 | 브랜드 색 사용 범위 | `docs/04:8` 행동·선택에만, 제목·배지·장식 금지, **장식 그래픽의 브랜드색은 `decoration.md §3`(`:48` "프로모션·제품 소개에서만 허용")** 지정 화면만 | Dev AI 랜딩에 녹색 텍스트·한쪽 선·밴드. Finance·Carelog는 행동색 중심 | Primary=행동·링크, **Deep Green 하단 밴드 1곳**, Lime 마커·밴드 버튼 | **부분 충돌.** "마커"는 decoration.md 지정 화면(제품 소개) 안이면 이미 허용. **Deep Green 면(밴드)이 "장식 그래픽"인지 계약에 정의 없음** |
| C5 | Lime 제목 마커 | `docs/04:8` "제목…에는 쓰지 않아"(제목 글자색 의미), `decoration.md §1.1` 장식 화면당 1개 | `product-tokens.css:6`, `beta-landing.css:520,570,779`(Lime 버튼·아웃라인) | 제목 옆 작은 Lime 마커 | **부분 충돌.** 마커 개수·위치가 §1.1(화면당 장식 1개 이하)과 부딪힐 수 있음 |
| C6 | 장식 아이콘 | `docs/04:12`, `decoration.md:46`, D1-c(허용 목록 외 FAIL, `interaction-test.js:509`) | Dev AI는 DS 게이트 밖 | 상태는 "글자+아이콘(배경 없음)" | **충돌.** 상태 아이콘(성공·경고·오류)은 허용 목록에 없음(경고만 예외) |
| C7 | 상태 배지 | `docs/04:11` 배지는 상태에만 | 세 제품 사용(Carelog 반복 배지 등) | 점/글자+아이콘으로 배지 축소 | **없음.** 방향이 계약을 더 엄격히 따름 |
| C8 | Status Rail | **허용 계약**: `docs/04:71`, `foundation.tokens.json:904-909`, `docs/05-specs.md:11,140` | Carelog 3곳(`AgendaRow`·`EventDetail`·`CustomerUpcoming`) | 행 레일 제거, 타임라인 예외 | **없음(금지 아님).** 제품 계약 변경 사안 |
| C9 | Typography | `docs/02:77-91` 9역할 12~24px, `docs/02:73`·`docs/04:65-84` 스케일 밖 값은 예외 사유 기록 | 세 제품 Pretendard, Dev AI 랜딩 54~56px display | 큰 위계 차(56~64px, 자간 -0.045em) | **부분 충돌.** 랜딩 display는 9역할 밖. **절차는 이미 있음**(스케일 밖 값=예외 목록) |
| C10 | Radius | `foundation.tokens.json:855-894`(6/10/12/16/24/full), `docs/02:13` 밀도와 분리 | 세 제품 card16/control10. Dev AI `--radius:1rem` | 변경 없음 | **없음** |
| C11 | Focus Ring | `docs/02:112` "2px `color.focus`, offset 2", `docs/05:21`, `docs/06` | Finance·Carelog 전역 `:focus-visible`(Finance `button.tsx:12` 주석). **Dev AI Button `focus-visible:ring-[3px] ring-ring/50`**, 랜딩 Lime 아웃라인(어두운 밴드 위 약 12:1, `beta-landing.css:496`) | 간결·일관 | **구현 미준수(Dev AI)** + **어두운 면 위 포커스 색 변형은 계약에 없음** |
| C12 | Comfortable·Compact | `docs/02:23-33`(지원 조합 4개), `:134`(제품 고정), `foundation.tokens.json:922` | Finance 48, Carelog 44, **Dev AI 46**(`button.tsx` h-[46px]) — 어느 쪽도 아님 | Dev AI=Comfortable 제안 | **충돌.** Dev AI 조합이 지원 목록에 없음 |
| C13 | Data Density | `docs/02:32`(Finance Compact 미지원), `foundation.tokens.json:922`(Compact 데스크톱 40 허용) | Finance 표 1개 | 고밀도 표 필요성 제기 | **충돌 가능(미실현).** 표 1개라 지금은 시급하지 않음(§4.2) |

### 6.2 제안·검사·위험·결정

| # | 유지·변경 제안 / 제품별 예외 | 자동 검사 영향 | 회귀 위험 | Owner 결정 |
|---|---|---|---|---|
| C1 | **Foundation 변경 없음.** Dev AI가 Theme 전환 때 `Card`·`Button` 그림자·테두리 제거(react-ui Card로 대체) | DS 게이트: 없음. 제품 CI 연결 시(RPL-454 이후) Dev AI FAIL → **Dev AI를 먼저 맞추고 연결** | 중: 랜딩 시각 변화. 카드 제거 후 구분선·여백으로 대체 확인 필요 | 불필요 |
| C2 | **정본에 한쪽 테두리 허용을 추가하지 않는다.** 원문 확인(NOT_RUN) 전까지 비규범 유지. Dev AI는 C안에서 "구분선 한 겹"으로 대체하고 4px 한쪽선 제거 | D1-b는 `.card`만 판정, 제품 CSS는 입력 밖 → **현재 기계가 못 잡음.** 제품 CI 연결 시 grep 후보(`border-left:\s*[2-9]px`) 경고 | 낮음 | 불필요(변경 없음) |
| C3 | 유지 | 부분(inset 제외 카드 판정은 있으나 중첩 판정 코드 존재는 미확인) | — | 불필요 |
| C4 | **"브랜드 면(band)" 정의 추가(제안·미승인)**: 제품 소개 지정 화면에서만 Deep Green 면 1곳 허용, 업무 화면 0. 판단 기준·적용 제한은 §6.3-1. `decoration.md`에 "브랜드 면" 한 줄 정의(§3 확장) — **새 금지·새 토큰 없음**. Deep Green은 후보 색이며 정본 승인 전 제품 적용 금지 | `decoration.md` 검증은 D3 사람 판정. 자동 영향 0 | 중: 문구가 느슨하면 A안(전면 녹색)으로 회귀 → "화면당 1곳·랜딩 한정"을 명시 | **예(D3)**. 기존 `decoration.md:48` 예외보다 넓은 부분은 §6.3-1의 "Owner 결정 필요"로 분리 |
| C5 | Lime은 **마커·밴드 위 버튼만**, Paper 위 단독 신호 금지(1.15:1), 개수는 §1.1 "장식 화면당 1개 이하"에 마커를 *포함해 센다* | D3 사람. 대비 검사: Lime on Paper는 텍스트 아님 → 자동 미검출 | 중 | 예(D3와 함께) |
| C6 | **상태 아이콘(성공·경고·오류 3종) 허용 — 제안·미승인.** 기능 아이콘 검사 경로와 장식 에셋 검사 경로를 분리한다(§6.3-2). 전역 허용 목록에 단순 추가하지 않는다. 화면 README 예외로는 FAIL이 안 풀린다(`docs/06:27`) | **게이트 변경**: `interaction-test.js:509`의 D1-c 판정에 조건부 경로 추가 → 고위험 게이트 변경(독립 검수 끝까지). 기존 장식 에셋 검증(`:525`~)은 약화하지 않음 | 중 | **예(D3)**. 성공·오류 추가는 `docs/04:12` 계약 개정(Owner 승인) |
| C7 | 유지 | 없음 | 낮음 | 불필요 |
| C8 | **계약 유지.** 변경이 필요하면 Carelog 계약 3곳만(§4.3). Foundation에 "금지" 문구 신설 금지 | 레일 폭 `size.rail`만 | 중: Carelog 의미 계약(예정/정리 필요 구분) 회귀 | **Carelog 세션 결정**(D5) |
| C9 | **랜딩 Hero 제목 한정 예외(제안·미승인).** `docs/04 §5`에 사유 1행 + `literal-exceptions.json`에 **제한된 where**로 값 등록. 값·화면·selector·CSS 속성 범위는 §6.3-3. 9역할은 불변, 삭제된 display 역할은 복원하지 않음 | **T1 리터럴 검사**: 예외 등록 없으면 FAIL. 등록 = 게이트 데이터 변경(`where:any` 금지) | 낮음 | 예(D3). 54~64px는 Owner 승인 전 후보 값 |
| C10 | 유지 | 없음 | 없음 | 불필요 |
| C11 | Dev AI Button의 `ring-[3px]/50`을 전역 `:focus-visible`로 통일(react-ui Button에서 해결). **어두운 면 위 포커스 색(`color.focus` on-dark 변형)**은 Brand 토큰에 1개 추가 후보 — 필요 입증(랜딩 밴드 1곳) 전엔 `product-tokens.css`의 Lime 아웃라인을 "제품 값(후보)"로 유지 | `focus.test.ts`류(Finance 보유) 확장 후보 | 중: 포커스는 접근성 | **예**: on-dark 변형을 토큰화할지 (Phase 2 결정, 지금 불필요) |
| C12 | 지원 조합에 **"Dev AI Light Comfortable" 1행 추가(제안·미승인)**. 밀도 값은 Finance Comfortable과 동일 사용, control 48. Dark는 미지원 유지(Dev AI에 다크 토글 없음). 발효 순서와 동반 갱신은 §6.3-4 | `density` 토큰 변경 없음 → 해시 baseline 불변. 발효 시 QA 조합 목록·FG-1 갱신 | 중: 46→48 높이 변화 | **예(D2·D3)** |
| C13 | **지금 변경 없음**, 도입 조건만 문서화 [향후 seam] | 없음 | — | 후속(트리거 충족 시) |

### 6.3 R3 검수 지적 반영 — D3 4건의 적용 범위와 검사 경계 (제안·미승인)

이 절은 모두 제안이다. 정본(`docs/*`, tokens, `verification/*`, `.github/*`)은 바뀌지 않는다.
D3는 단순 문구 변경이 아니다(N-R3-02).
C4·C6·C9·C12는 각각 따로 Owner 승인을 받는다.
각 건은 구현과 검증도 따로 한다. 한 건의 승인이 다른 건을 승인하지 않는다.

**1. C4 브랜드 면 (m-R3-01)**

판단 기준은 세 갈래다.

| 구분 | 기준 | 적용 규칙 |
|---|---|---|
| 기능 배경 면 | 입력·목록·카드처럼 정보를 담는 면. 의미가 면 색에 의존하지 않음 | 장식이 아님. `docs/02`·`docs/04` 토큰 규칙만 적용 |
| 브랜드 표현 면(제안) | 제품 소개 화면에서 브랜드 인상만 담당하는 큰 색 면(예: Deep Green 하단 밴드) | 아래 제한을 모두 적용 |
| 순수 장식 | 그래픽·도형 등 정보가 없는 그림 | 기존 `decoration.md` 그대로 |

브랜드 표현 면에는 기존 장식 제한을 그대로 적용하는 것을 제안한다.
- 개수: 한 화면 장식 1개 이하에 포함해 센다(`docs/rules/decoration.md:30`). 별도 1개를 더 주지 않는다.
- 위치: 제품 소개 전용 화면에서만 쓴다(`docs/rules/decoration.md:20`는 머리 영역 1개). 하단 밴드는 이 위치 규정과 다르다.
- 높이: 화면 높이의 1/3 이하(`docs/rules/decoration.md:32`).
- 색: 새 색 금지(`docs/rules/decoration.md:47`). 상태색은 장식에 쓰지 않음(`:49`).
- Deep Green·Lime 등 후보 색은 정본 승인 전 제품에 적용하지 않는다.

**Owner 결정 필요 (기존 예외보다 넓어지는 부분)**
- 현재 예외는 `decoration.md:48`의 "브랜드 색은 프로모션·제품 소개에서만 허용"이다. 이 예외는 장식 그래픽의 색을 다룬다.
- 큰 색 면을 "장식 그래픽"으로 볼지는 계약에 정의가 없다. 포함하면 예외가 넓어진다.
- 위치가 머리 영역(`:20`)에서 하단 밴드로 넓어진다. 이것도 Owner 결정이다.
- 둘 다 승인 전에는 제품 소개 머리 영역 1개 안에서만 허용되는 것으로 읽는다.

**2. C6 상태 아이콘 (m-R3-02)**

현재 검사 경로는 둘이다. 서로 섞지 않는다.
- 기능 아이콘 경로: `verification/interaction-test.js:509`의 D1-c. 렌더된 svg를 기하 모양 허용 목록으로 판정한다. 목록 밖 모양은 FAIL이다.
- 장식 에셋 경로: `verification/interaction-test.js:525`부터. `verification/decoration-assets.json` 승인 id, 허용 화면, `data-ds-state` 블록, aria-hidden, 렌더 지문, 블록당 1개를 모두 본다.

제안은 상태 아이콘을 위한 **조건부 경로**다.
- 기존 D1-c 전역 허용 목록(기능 아이콘 4종 모양)에 단순 추가하지 않는다. 어디서나 통과하는 경로를 만들지 않는다.
- 모양: 성공=체크 원형, 경고=삼각형 느낌표, 오류=원형 느낌표(안)을 후보로 둔다. 정확한 기하는 Owner 승인 때 확정한다.
- 허용 맥락: 상태 라벨 글자 바로 옆, 지정된 상태 블록 안, 화면에 등록된 경우에만. 화면·블록 조건 없는 통과는 FAIL을 유지한다.
- 상태 의미는 텍스트로도 전달한다. 아이콘만으로 상태를 말하지 않는다.
- 현행 계약(`docs/04-guidelines.md:12`)은 경고 아이콘 1종만 예외다. 성공·오류 추가는 계약 개정이며 Owner 승인이 필요하다.
- 기존 장식 에셋 검증 조건(`:525`~의 (a)~(f))은 약화하지 않는다.
- 신규 범용 Registry는 만들지 않는다. 기존 검사 파일의 조건 확장 또는 기존 목록 파일의 항목 추가로만 설계한다.
- 이 변경은 게이트 변경이다. 독립 검수를 끝까지 반복한다.

**3. C9 랜딩 타이포그래피 (m-R3-03)**

- 대상: Dev AI 랜딩의 Hero 제목 1개만(제품 소개 화면).
- 값: 54~64px는 **Owner 승인 전 후보 값**이다. 확정 전에는 등록하지 않는다.
- CSS 속성: `font-size`(자간·줄 높이는 이 예외 대상이 아님. 필요하면 별도 판단).
- 등록 위치: `verification/literal-exceptions.json`에 `where`는 `screens:style-block`처럼 제한된 값으로 쓰고 landing 화면 파일·selector를 붙인다. `where:any`는 전역 예외라서 쓰지 않는다.
- `docs/04-guidelines.md` §5(`:65`)에 사유 1행을 추가한다(제안).
- 공통 Typography 9역할은 유지한다. 삭제된 display 역할(`docs/08-change-inventory.md:27`)은 복원하지 않는다.
- 랜딩 외 화면에서 같은 값이 나오면 FAIL을 유지한다.

**4. C12 지원 조합 (m-R3-04)**

우선안은 후보 등록 후 정본 발효 순서다.
- Phase 1: Dev AI Light Comfortable을 **후보**로 등록한다(정본 `docs/02:23`은 그대로).
- Phase 2: 후보 상태에서 Brand Token·조합을 검증한다.
- Phase 5(Pilot): Owner 승인 후에만 지원 조합을 **정본으로 발효**한다.
- Dev AI Brand Token(`brand.devai.*`) 승인과 지원 조합 발효는 같은 시점으로 맞춘다.
- 발효 시 함께 갱신한다: `docs/02-foundation.md:23`의 "4개 제한"(D2), `docs/10-followups.md:40`의 FG-1, 관련 검사·QA 조합 목록·문서.
- 기존 Density Token 값은 바꾸지 않는다. 조합 1행만 추가한다.

**5. Validator·CI 경고 모드 경계 (m-R3-05)**

- 경고 모드는 **신규 제품 검사**(생성물 일치·헤더 버전·리터럴)에만 적용한다.
- DS 저장소의 기존 필수 Gate(`design-gate.yml`, `manifest-integrity.yml` 등)는 유지한다. 경고로 낮추지 않는다.
- 차단 승격 조건(제안): 관측 기간 동안 오탐률이 기준 이하이고, 허용 목록 갱신 절차가 있다. 기간·오탐률 수치는 Owner가 정한다.
- 결정권자: Owner. 제품 저장소 적용은 해당 제품 세션의 쓰기 승인도 필요하다.
- 복구 기준: 승격 뒤 오탐이 기준을 넘거나 제품 배포를 막으면 경고 모드로 되돌린다. 원인 수정 뒤 다시 승격한다.
- 기존 Governance와 CI를 재사용한다. 신규 Hook·Registry·범용 검사 엔진은 만들지 않는다.

**6. 생성물 해시와 실제 적용값 (N-R3-01)**

- 생성물 해시 일치는 "정본 JSON에서 만든 파일이 같다"는 뜻이다.
- 제품 화면에 실제로 적용된 값(computed value)이 같다는 뜻이 아니다.
- Pilot(Phase 5)에서 대표 토큰의 최종 적용값을 렌더된 화면에서 확인한다. 현재 NOT_RUN이다.

**요약**: 정본(Foundation) 값·토큰을 바꿔야 하는 충돌은 **없다.** 필요한 정본 변경은(모두 제안·미승인, 상세 §6.3) ① `decoration.md`의 "브랜드 면" 정의 1줄(C4), ② 상태 아이콘 3종 허용(C6, 게이트 데이터), ③ 지원 조합 1행(C12), ④ 스케일 밖 값 예외 1행(C9). 나머지는 Dev AI 구현을 계약에 맞추는 일이다. 이 4개는 모두 **게이트·보호 규칙에 걸리는 변경**이라 독립 검수 대상이다.

---

## 7. Token·Theme

> 구조도: `token-flow.png`(`diagrams.html` §2).

### 7.1 계층·소유자·이름·참조 규칙

| 층 | 무엇 | 정본 위치·소유자 | 이름 | 참조 규칙 | 변경 승인 | 현재 |
|---|---|---|---|---|---|---|
| Primitive | palette·space·radius·size·font·shadow·motion | `tokens/foundation.tokens.json`(110개 값), Owner | `분류.속성[.수식어]` (`docs/02:38-45`) | 컴포넌트가 직접 참조 **금지**(`docs/02:16`) | Owner + 게이트 | 있음 |
| Semantic | 모드별 의미(bg·surface·text·line·status) | `semantic.{light,dark}.tokens.json`(각 32) | `color.<역할>.<변형>` | Primitive 참조. `status.*`는 브랜드 팔레트 참조 금지(D3) | Owner | 있음 |
| **Brand(Theme)** | 제품별 5토큰: `strong·deep·subtle·on-strong·focus` | `brand.<product>.<mode>.tokens.json`(각 5), **제품 Owner 결정** | `color.brand.*`, `color.focus` | Semantic·Primitive 참조 | **제품 Owner + L2 게이트(대비)** | finance·carelog-a/b만. **devai 없음** |
| Density | 타이포 역할 9·레이아웃 | `density.{comfortable,compact}.tokens.json`(각 17) | `typography.*`, `layout.*` | | Owner | 있음 |
| **Theme CSS(생성물)** | 위를 해석한 제품별 CSS 변수 묶음 | **design-system 저장소에 생성·커밋**(제안), 제품은 소비 | `--color-text-secondary` 식 점→하이픈(`docs/02:44`) + shadcn 별칭 | 생성기가 유일한 쓰기 주체 | 생성 스크립트 PR = 게이트 변경 | **없음**(제품이 손 복사) |
| Component Token | 컴포넌트 전용 변수(`--button-h`) | — | | | | **[과설계]** 아래 |
| CSS/React | 제품 `globals.css`, react-ui | 제품 FE / react-ui | | Theme CSS를 **import**(복사 아님) | 제품 세션 | 제품별 손 복사 |

**해석 순서(기존 유지)**: `foundation → semantic.<mode> → brand.<product>.<mode> → density.<density>` (`docs/02:23`). 지원 조합은 4개→(제안) Dev AI Light Comfortable 추가로 **5개**.

### 7.2 shadcn 변수 ↔ Foundation 매핑 표 [필수 구현]

| shadcn 변수 | Foundation 토큰 | 층 | Dev AI 현재 값 [실제] | 비고 |
|---|---|---|---|---|
| `--background` | `color.bg.page` | L2 | 흰색(oklch 1 0 0) | C안 Paper `#FBFBF8`은 **Theme 후보**로 승격(Brand가 아닌 bg 변경 → 제품 Theme의 *page 바탕 변형*이 필요한지 결정, §7.5) |
| `--foreground` | `color.text.strong` | L2 | `#191f28` 리터럴 | |
| `--card` / `--popover` | `color.surface.card` / `.overlay` | L2 | 흰색 | 카드는 테두리 없이 면으로 구분 |
| `--primary` | `color.brand.strong` | L3 | **파랑** `#3182f6`(`globals.css:21`) → `.beta-landing`에서 녹색 | **정리 대상(§4.1)** |
| `--primary-foreground` | `color.brand.on-strong` | L3 | 흰색 | 4.5:1 검사 |
| `--ring` | `color.focus` | L3 | 파랑(`:39`) → 녹색 | |
| `--secondary`·`--muted`·`--accent` | `color.surface.inset` | L2 | 같은 값 3개(oklch 0.96) | 같은 값이면 한 변수로 합칠지는 선택 |
| `--muted-foreground` | `color.text.secondary` | L2 | `#8b95a1`(대비 3.04:1 미달) | **교체로 개선**(계산) |
| `--border` | `color.line.divider` | L2 | oklch 0.9 | 구분선용 |
| `--input` | `color.line.control` | L2 | oklch 0.9 ≈1.35:1 | **비텍스트 3:1 → 이 토큰으로 개선** |
| `--destructive` | `color.status.danger.solid` | L2 | `#f04452` | |
| `--radius*` | `radius.card`16·`control`10·`badge`6 | L1 | `1rem` | 동일 |
| (shadcn에 없는 의미) | `color.brand.deep`·`.subtle`, `color.text.tertiary`, `color.status.*`, `size.control-*`, `size.rail` | — | — | **Foundation 이름 그대로** 노출(shadcn 별칭을 억지로 만들지 않음) |

### 7.3 브랜드색·의미색 분리, Light/Dark, Density 범위

- **분리 규칙 [기존 계약]**: `color.status.*`는 brand/palette.blue·cyan·teal을 참조하지 않는다(`docs/02:17`). Dev AI의 녹색 Primary와 Success는 **다른 토큰·다른 쓰임**(§4.1).
- **Light/Dark**: Theme는 `mode × product`로 생성한다. **Dev AI Dark는 지원 조합에 넣지 않는다**(라이브 다크 없음 [추정], 대비 미검증). 미지원 조합 요청 시 **생성기가 실패(오류)** — 조용한 기본값 금지.
- **Density 범위**: Theme 1개 = 밀도 1개(제품 고정, `docs/02:134`). 사용자 밀도 전환 기능 없음. `density.data`는 [향후 seam].
- **Theme 누락·미지원 조합 처리 [필수 구현]**: (a) `brand.<product>.<mode>` 파일 5토큰 중 1개라도 없으면 생성 FAIL, (b) 대비 검사(`on-strong` 4.5, `focus` 3.0) 미달이면 FAIL, (c) 지원 조합 표에 없는 `product×mode×density` 요청은 FAIL. 제품 앱은 **런타임 폴백 없이** 빌드 때 실패시킨다.

### 7.4 버전: Foundation 계약 vs 패키지 SemVer — 분리 [시니어 제안]

| 축 | 무엇의 버전 | 위치 | 올리는 조건 |
|---|---|---|---|
| Foundation 계약 버전 | 토큰·규범 의미(현재 v1.1.8, `VERSION`) | design-system `VERSION`, 토큰 `$description` | 규범·토큰 값/의미 변경 |
| react-ui SemVer | 코드 API(게시본 0.3.0, 2026-12-22) | `packages/react-ui/package.json` | 컴포넌트 API·동작 변경 |
| Theme 계약 호환성 | "이 react-ui가 요구하는 Foundation 최소 버전" | react-ui `package.json`의 `ranikun.foundation` 메타 필드(제안) 또는 CHANGELOG 표 | react-ui가 새 토큰을 읽을 때 |
| 제품 표기 | 제품이 쓰는 값 | 제품 `globals.css` 헤더 `foundation: vX.Y.Z · theme: <product>@<sha8>` | 생성기가 자동 기록 |

- **현재 Drift 사례 [실제]**: Finance 헤더 "v1.0.0"(정본 v1.1.8), Carelog `design-foundation.lock.json`의 `foundationVersion` "1.0.0"·소스 SHA `7dd9590`(`design-foundation-drift.test.ts`가 SHA를 고정 중). 둘 다 **정본이 앞서도 제품이 모르는 구조**의 증거.
- **제품 Theme 호환성**: react-ui 새 버전이 Foundation v1.2 토큰을 요구하면 → 제품이 v1.2 Theme CSS를 아직 안 쓰는 경우 빌드 때 `ranikun.foundation` 비교로 경고(생성기가 쓴 헤더와 대조). 처음엔 **경고만**, 안정화 후 차단.
- **변경 영향 분석 [필수 구현]**: 토큰 1개 변경 시 `영향 = 그 토큰을 참조하는 Theme 변수 × 제품 3 × 모드`를 생성기가 목록으로 출력(PR 설명용). 비용: 생성기 100줄 안에서 가능(참조 그래프는 이미 JSON에 있음).

### 7.5 연결 방식 비교 — 정량 근거 [실제 + 계산]

**수작업 비용의 실제 크기**

| 지표 | Finance | Carelog | Dev AI | 근거 |
|---|---|---|---|---|
| `globals.css` 줄 수 | 566 | 690 | 118 (+`product-tokens.css` 29, `beta-landing.css` 1126) | origin/dev |
| CSS 변수 선언 수 | 154 | 223 | 70 (+21, +36) | |
| 그중 Foundation 파생(`--color/space/radius/size/font/typography/layout/motion/shadow-`) | **58** | **80** | 0(shadcn 이름 + 리터럴) | grep |
| 하드코딩 hex | 74 | 85 | 14(+12, +26) | grep |
| 복사·사본 UI 파일 | 14 | 10(7 verbatim·2 derived·1 package, lock 파일) | 5 | `design-foundation.lock.json` |
| 정본 토큰 값 수 | foundation 110 + semantic 32×2 + brand 5×2×(제품수) + density 17×2 = **228**(Carelog-b·Finance 포함 합산) | | | JSON 집계 |

- 결론 1: 이미 **복사본이 2곳(138개 변수) + 세 번째 시작 전**이다. "제품이 아직 없을 때의 작은 수작업"이 아니다.
- 결론 2: 어긋남은 이미 발생했다 — 제품 헤더 v1.0.0 vs 정본 v1.1.8(Finance), lock 1.0.0 vs v1.1.8(Carelog). Carelog는 이를 **자체 SHA 고정 테스트**로 막고 있다(제품마다 다른 임시 방식).
- 결론 3: 토큰 하나(예: `color.text.secondary`)를 바꾸면 **2제품 × 2모드 = 4곳 이상을 사람이 고쳐야** 하고 Dev AI는 아예 해당 안 됨.

| 방식 | 요지 | 장점 | 비용·위험 | 시각 회귀 |
|---|---|---|---|---|
| **A. 수작업 + Drift 검사** | 현재 구조 유지, 기대값 맵을 읽어 제품 CSS와 비교(RPL-454 재정의) | 변경 최소 | 복사 138곳 유지 + **검사기가 제품마다 다른 CSS 구조(Dev AI oklch, Carelog 별칭, Finance 셸 혼합)를 파싱**해야 함 → 검사기가 "생성기만큼 복잡"해짐. 기대값 맵·매핑표는 어차피 필요 | 없음 |
| **B. 작은 CSS 생성 스크립트** | 9개 JSON → `theme.<product>.<mode>.css` 생성(약 100~150줄, Node/Python, 의존성 0). 결과를 **정본 저장소에 커밋**, `tokens-baseline.json` 류 해시로 "생성물이 JSON과 일치" 검사 | 복사 제거, 버전·sha 자동 표기, 변경 영향 목록 출력, 검사기 불필요(=생성물 비교) | 제품 CSS 구조 흡수 설계 필요, **출력이 현행과 다르면 조용한 화면 변화** → 수용 기준 "Finance·Carelog 현행 값과 변수 단위 동일"을 먼저 통과시키고 제품 전환은 Phase 6 | 중(수용 기준으로 통제) |
| **C. 패키지 CSS export** | B의 생성물을 react-ui 패키지 `exports`(`./themes/finance.css`)로 배포, 제품은 `@import` | 제품 코드에 값 0, 한 번에 갱신 | 패키지 릴리즈 주기에 Theme가 묶임(Theme 변경=패키지 릴리즈), GitHub Packages 인증·CI 의존, 제품이 부분 업그레이드할 때 버전 불일치 | 중 |

**추천 1개: B(작은 생성 스크립트).** 이유: ① A도 매핑표·기대값 맵을 만들어야 하므로 선행 비용은 B와 같고, ② B는 *검사기가 필요 없게* 만든다(생성물 = 정본의 함수), ③ C는 B 위에 얹는 **전달 경로**일 뿐이라 B가 증명된 뒤에 고른다. 버리는 것: "지금 당장 복사 제거 + 즉시 제품 반영" — 제품 전환은 Phase 6에서 단계적으로. **Style Dictionary [과설계]**: DTCG 2025.10 지원 NOT_VERIFIED, 출력이 CSS 1종뿐이라 도구 도입 근거 없음. 필요 입증 조건: 출력 플랫폼 ≥2(CSS+네이티브) 또는 변환 규칙이 100줄을 초과. **Component Token [과설계]**: 현재 컴포넌트 0.1.0은 Card 하나. 컴포넌트가 ≥5개이고 같은 변수를 3곳 이상에서 재정의할 때까지 Semantic을 직접 읽는다.

**Paper `#FBFBF8` 바탕 문제 [제품 결정 필요]**: 현재 Brand는 5토큰이라 페이지 바탕색을 제품이 바꿀 길이 없다(`color.bg.page`는 Semantic). C안의 Paper를 쓰려면 (i) Dev AI `bg.page`를 Brand 확장 토큰 `color.brand.page`로 받거나 (ii) Semantic `bg.page` 값을 그대로 쓰고 Paper는 **랜딩 한정 제품 값**으로 둔다. 추천 (ii): 업무 화면은 Foundation `bg.page`, 랜딩 `.beta-landing` 범위만 Paper. 토큰 구조를 늘리지 않는다.

---

## 8. react-ui

### 8.1 P0 — 소비 계약 [필수 구현]

> 초기 0.1.0 기록(현재 게시본은 0.3.0, 2026-12-22): Card 6종 + `cn` + `source.css`(@source 한 줄), `exports`는 `.`·`./source.css`뿐, CSS 토큰 export 없음. `source.css`는 의도적으로 "토큰·리셋 정의 없음 — 제품이 Brand·Density·Theme를 소유"라고 선언한다(`packages/react-ui/source.css`). 이 선언이 **Dev AI 문제의 뿌리**다.

| P0 항목 | 현재 | 목표 계약 | 검증 |
|---|---|---|---|
| Foundation CSS·유틸리티 의존 | Card가 `rounded-card`·`bg-inset`·`type-content-title`·`type-supporting`·`text-text-secondary`를 쓰는데 정의는 제품 `globals.css`에만(Finance:167,198,244 / Carelog:238,246). **Dev AI 없음** | 이 이름들의 **정의 주체를 Theme CSS(생성물)로 이동**. react-ui는 "필요한 CSS 변수 목록"을 `README`와 `exports`에 선언 | Dev AI 샘플 페이지에서 Card가 Carelog와 같은 클래스로 렌더(§16 검수 항목) |
| Theme 적용 | 제품별 `[data-product]` 없음, Dev AI는 `.beta-landing` 덮어쓰기 | `<html data-product data-mode data-density>` 3속성(`docs/02:35`)로 Theme CSS 적용 | 속성 누락 시 개발 빌드 경고 |
| CSS export/import | 없음 | 제품 CSS 한 줄: `@import "@ranikun-labs/react-ui/theme/<product>.css"` + `@import "@ranikun-labs/react-ui/source.css"` (C 방식은 Phase 2 결정, 그 전엔 복사본 import) | 제품 빌드 통과 |
| Tailwind `@source` | `source.css`가 `./dist/*.js` 등록(Tailwind v4) | 유지. Tailwind v3 제품이 생기면 별도 안내(현재 세 제품 모두 v4 [추정: 확인 NOT_RUN]) | |
| React·버전 호환 | peer `react ^19.2`, `@types/react ^19.2` | 유지. 제품 React 버전 매트릭스를 README에 | 세 제품 `package.json` 확인 |
| 제품별 설치·빌드·렌더 검증 | Finance·Carelog 고정 소비(`0.1.0`, 2026-12-22 제품 origin/dev 기준. DS 게시본은 0.3.0). Dev AI 없음. RPL-165 인증 설치·Smoke **NOT_RUN** | 각 제품 CI에 "설치→빌드→컴포넌트 1개 렌더(Smoke)" | RPL-165 AC |
| GitHub Packages 인증·CI | `npm.pkg.github.com`, `react-ui.yml`·`react-ui-publish.yml` | 제품 CI의 `NODE_AUTH_TOKEN` 읽기 권한 방식 문서화(비밀값은 기재하지 않음) | 실제 게시본 조회 NOT_RUN(UNKNOWN) |
| 책임 경계 | 문서상 합의(CODEOWNERS 없음) | 소유 강제는 [시니어 제안, 후순위]: CODEOWNERS/보호 규칙 | |

### 8.2 P1 후보 — 실제 중복 근거로 우선순위 [시니어 제안]

> 규칙: **저장소별 사본·차이표가 있는 것부터 1개씩.** 일괄 도입 금지(`confluence-draft §6`).

| 순위 | 컴포넌트 | 중복 근거(`origin/dev` 파일) | 판단 |
|---|---|---|---|
| 1 | **Button** | Finance(70줄)·Carelog(79줄)·Dev AI(49줄) 3곳, **서로 다름**(Finance h-12·포커스 전역 / Dev AI h-[46px]·ring 3px·shadow-xs) | **P1 첫 번째.** 차이표 근거 확실. 상태 값 통일이 Owner 결정(D-4 후속) |
| 2 | **EmptyState**(패턴 성격) | 3곳 `components/common/EmptyState.tsx` | 컴포넌트보다 **Pattern**(§9). 문구 틀이 규칙(`ux-writing.md`)이라 공통 가치 큼 |
| 3 | **Badge** | 3곳 | Foundation "상태에만" 규칙이 구현에 박힘. 반복 배지 축소와 함께 |
| 4 | **Input/TextField(+Textarea)** | Finance `text-field`·Carelog `text-field`·Dev AI `input`·`textarea` | 3곳. 입력 테두리 3:1 문제(Dev AI)가 여기서 해결 |
| 5 | Notice·FieldMessage·ErrorState | Finance·Carelog 2곳씩 | 2/3. 오류 문구 틀(`ux-writing.md §2`)과 묶어서 |
| 6 | Dialog·ConfirmDialog | Finance만(`dialog`·`confirm-dialog`) | 1/3이지만 **접근성 위험이 큼**(포커스 트랩·Portal·ESC). Radix 판단 필요. 공통 컴포넌트 설계·개발은 Dev AI 전역 파랑 정리에 종속시키지 않음. **Dev AI 제품의 실제 Dialog 적용만** 전역 파랑 정리(§4.1)·검증 완료 **이후**(Phase 5) |
| 7 | SectionHeader·InfoRow·SelectChip | Finance·Carelog 2곳 | 도메인 색이 짙음 → 후순위 |
| — | **Select·Switch·Tabs·Tooltip·Alert·Skeleton·Table primitives** | Select/Switch/Tabs/Tooltip: **사본 0**. Skeleton: Finance `PageSkeleton`·Carelog `AgendaSkeleton`(도메인 모양). Table: Finance `FinancialComparisonTable` 1개 | **[과설계 → 근거 생길 때까지 보류].** "shadcn에 있으니까"는 근거가 아님 |
| — | Checkbox | Finance만 | 1/3, 보류 |

### 8.3 컴포넌트 계약 틀 [필수 구현 — 템플릿]

각 컴포넌트는 아래를 문서(README 표) + 테스트로 닫는다.

| 계약 | 내용 | 예(Button) |
|---|---|---|
| Variant | 의미(행동 위계) | Strong·Subtle·Neutral·Text·Danger (`docs/02:97-102`) |
| Size | 터치 44 보장 | default/sm(시각 36 + 투명 터치 확장 `docs/04:83`)/icon 44 |
| State | default·hover·focus-visible·disabled·loading·error | 포커스 2px+offset 2, loading=라벨 유지+스피너+클릭 막기 |
| A11y | 역할·이름·상태·키보드 | `aria-disabled` 시 포커스 유지, 아이콘 전용은 `aria-label` |
| Theme | CSS 변수만 읽음, **브랜드 색 하드코딩 금지** | `bg-[#216247]` 같은 리터럴 → T1이 FAIL(`literal-exceptions.json`) |
| Composition | `asChild`/슬롯 여부, children 구조 | |
| 의존 | **제품 이름·로직 의존 금지** | `if (product === …)` 금지(코드 검사 후보) |

### 8.4 중복 소유 금지 [필수 구현]
컴포넌트는 react-ui로 이동한 시점에 제품 사본을 **삭제**한다(교체 PR에서). 이동 중 두 곳이 정본이 되는 기간을 PR 1개로 한정. Carelog의 `design-foundation.lock.json`(verbatim/derived) 방식은 **이행 기간 안전망**으로만 쓰고 장기 구조로 두지 않는다.

---

## 9. Patterns

| 패턴 | 유형 | 공통으로 두는 것 | 제품이 소유 | 근거·비고 |
|---|---|---|---|---|
| 로그인·가입·인증 | **가이드 + 조합 Pattern** | 필드·오류·비밀번호 표시 규칙, 간결한 폼 | 인증 방식·가입 심사·정책 | **인증·세션·보안 계약은 재정의하지 않는다** |
| OAuth 연결·동의 | **가이드** | 요청 앱·권한 표시 구조(의미는 Identity/OAuth 도메인이, 표현은 Product+Design System 계약이 소유. 허용·미허용 범위·보안 경고·필수 동의는 전체 표시, `content/content-system.md` §3.3·§7.2, `content/responsive-content-layout.md` §3.6), 서버 검증값 없으면 허용 비활성(Dev AI `OAuthPages.tsx` 현행 원칙) | OAuth 스코프·동의 정책 | **보안 계약 불변.** 시각·문구만 |
| 설정·계정 | 조합 Pattern | 항목 행·토글 구조 | 항목·권한 | |
| 폼·검증 | **컴포넌트(TextField·FieldMessage) + 가이드** | 라벨·오류 문장 위치(무슨 일/왜/다음 행동), 입력 보존 | 필드·검증 규칙 | `docs/02:126` |
| 목록·상세 | 조합 Pattern | 행 구조, 선택 상태, 폰=새 화면/데스크톱=2칸 | 행 내용 | `docs/02:123`, `wide-layout.md` |
| 검색·필터 | 가이드 | 필터 칩·빈 결과 문구 | 필터 기준 | |
| 데이터 테이블 | **가이드(+[향후 seam])** | 헤더·숫자 정렬(`tabular-nums`)·단위 | 열 구성·해석 | 표 1개 → 컴포넌트화 근거 없음 |
| 확인 Dialog | 컴포넌트(Dialog) + 문구 틀 | 결과를 말하는 문구·포커스 규칙 | 확인 대상 | `docs/04:22`, `docs/05:41` |
| Loading·Empty·Error | **조합 Pattern(우선)** | 문구 틀·레이아웃 | 원인·복구 행동 | 3중 복사 → 첫 Pattern |
| 알림 | 규칙(정식) | 떠 있는 알림 규칙 | 내용 | `docs/rules/motion.md §1.6` |
| 모바일 내비·데스크톱 레이아웃 | 가이드 | 구간 권고 | **제품 Host 우선** | `docs/02:136` |

**구분 기준**: *컴포넌트* = 접근성·상태·키보드를 코드로 보장해야 하는 것 / *조합 Pattern* = 컴포넌트 조합 + 문구 틀(코드 공유는 중복 근거 후) / *가이드* = 문서·체크리스트만. 모바일 카드 일괄 통일 금지(`confluence-draft §8`).

---

## 10. RPF(react-product-foundation) 역할

| 항목 | 현재 [실제] | 설계(안) |
|---|---|---|
| 출발점 | Vite+React Starter(`c0aa5db`), `components/ui/{badge,button,card}` **사본**, Theme 코드 **없음**, `theme-runtime-design.md`(설계만), CODEOWNERS 없음, CI `pr-verify.yml` | 신규 제품 시작 시 **react-ui 소비 + Theme 생성물 import**로 시작. Starter 사본 UI는 제거 |
| 패키지 소비법 | Dev AI는 Starter에서 **복사**해 출발한 흔적(`package` 의존 없음 [추정]) | `package.json`에 react-ui 의존, `.npmrc`(인증 방식만 안내) |
| Theme 초기화 | 없음 | `data-product/mode/density` 3속성을 `index.html`에서 설정, Theme CSS 1줄 import |
| 디렉터리·스타일 구조 | Starter 구조 | `styles/theme.css`(생성 import) / `styles/app.css`(제품 고유)로 **생성물과 제품 CSS 분리** — 이것이 Drift를 구조적으로 줄이는 핵심 |
| a11y·반응형 기본값 | 일부 | 포커스·320px·`prefers-reduced-motion` 기본 |
| 디자인 CI 연결 | 없음 | RPL-454 이후 제품 CI 스텝 템플릿 제공 |
| **신규 제품 Brand Theme 등록 절차** | 없음 | ① `brand.<product>.{light,dark}` 5토큰 작성 ② 대비 검사 통과 ③ 지원 조합 표에 행 추가 ④ 생성기 실행 ⑤ Identity 문서(§4 틀) 작성 — **Owner 승인 후** 병합 |

**Starter 복사 후 Drift 감소 설계 [시니어 제안]**: (1) 생성물(`theme.css`)과 제품 CSS를 *파일로* 분리, (2) 생성물 헤더에 `foundation:`·`theme sha8` 자동 기록, (3) 제품 CI가 헤더 vs 정본 VERSION 비교(경고→차단), (4) UI 컴포넌트는 **복사하지 않고 import**. 복사 허용은 "아직 react-ui에 없는 컴포넌트"뿐이며 이 경우 `source:` 헤더 주석 + Carelog식 lock은 선택. RPF에 **새 플랫폼·도구를 넣지 않는다.**

---

## 11. Design Skill · AI Design Engineering

| 책임 | 소유 | 하는 일 | 하지 않는 일 |
|---|---|---|---|
| Design Skill(`oh-my-ai skills/design`, RPL-444) | 하네스 | **정본 조회 경로 안내**, 체크리스트 호출, 근거 형식(`references/evidence.md`) | 규범 본문 **복사 금지**(경로만), 코드 강제 |
| Foundation | design-system | 규범·토큰 정본 | |
| React UI | react-ui | 구현·접근성·상태 | 제품 색·업무 결정 |
| Theme | 제품 Owner + 생성기 | 값 매핑 | 컴포넌트 구조 변경 |
| Validator | design-system(정본) / 제품 CI(소비) | 객관 검증 | 미적 판단 |
| CI Gate | CI | Validator 실행·차단 | |
| Visual Review | 사람·독립 Reviewer | 인상·밀도·톤 | 반복 규칙 재검사 |

- **정본 조회 경로**: Skill → `design-system AI_START_HERE.md` §2 읽는 순서 → `docs/02`>`docs/rules/`>`docs/04`(`docs/rules/README.md:읽는 순서`) → `tokens/`. 이 순서를 Skill이 **복사하지 않고 링크**한다.
- **신규 Hook·Skill·Validator는 근거 있을 때만 [과설계 방지]**: 근거 = (a) 같은 실수가 3회 이상 반복, (b) 사람이 반복 판정하는 객관 항목. 지금 새로 만들 것은 없다. 기존 `scripts/design-evidence-check.mjs`(경고 전용)는 유지. 경고 모드는 신규 제품 검사에만 적용하고 기존 필수 Gate는 낮추지 않는다(§6.3-5).
- **AI Native Design Engineering(Confluence 42500098)과의 관계**: 그 문서는 *연구·전략 후보(승인 계약 아님)*다. 이 상세 설계는 그 §4 구조·§6 로드맵을 **구체 계약으로 좁히는** 문서이며, 충돌 시 승인된 Foundation이 우선한다. 42500098의 "B+C 디자인 언어"는 이번 탐색의 A/B/C와 **다른 개념**이라 이름을 섞지 않는다.

---

## 12. Validator · Gate

> 구조도: `skill-validator-flow.png`(`diagrams.html` §3). **자동 PASS ≠ 디자인 품질 PASS.** 자동 게이트는 "객관 규칙을 어기지 않았다"만 증명한다. 인상·위계·톤·의미는 사람·독립 Reviewer가 판정한다(`docs/06` D1 "의미·필요성 판정은 사람").

### 12.1 분류

| 분류 | 항목 | 현재 | 비고 |
|---|---|---|---|
| **자동 차단 후보** | ① 토큰 값 지문 일치(정본 자기 회귀) | **있음**(`check.py`+`tokens-baseline.json`, RPL-507 `design-gate.yml`) | DS 내부 |
| | ② Theme 생성물 = JSON 일치(해시) | 신규(Phase 2) | 생성기 도입의 결과 |
| | ③ 지원 조합 밖·Brand 5토큰 누락·대비 미달(`on-strong` 4.5, `focus` 3, 입력 경계 3) | 대비는 DS에 **있음**(`contrast-matrix.md`), 제품은 Finance·Carelog `contrast.test.ts` 보유 | Dev AI 없음 |
| | ④ 제품 CSS가 생성물을 **수정 없이 import**하는지(파일 해시) | 신규(Phase 4) | |
| | ⑤ Dev AI에 파랑 리터럴 0 | 신규, Dev AI 한정 | 방향 결정(파랑 금지) 가드 |
| | ⑥ 터치 44·포커스 2px+offset 2(렌더) | DS 미리보기에는 있음(`interaction-test.js`), 제품은 Finance `focus.test.ts` | 제품 렌더 필요 |
| **경고 후보**(오탐 여지 → 먼저 경고) | 한쪽 테두리 `border-left:\s*[2-9]px`, 제품 CSS의 hex 리터럴(T1 확장), 카드 그림자·테두리(D1-a·b 제품 렌더), 가드 없는 `animate-*`(`motion.md §3 C1`), 헤더 버전 vs `VERSION` 불일치, Lime 사용 위치 grep, 영어 금지어 | 일부 있음(motion C1·금지어), 나머지 신규 | 경고 → 오탐률 확인 후 차단 승격 |
| **사람·독립 Reviewer** | 배지·아이콘이 의미를 전하는가, 카드가 필요한가, 브랜드 면 "화면당 1곳", Lime 마커 개수·위치(§4.1), 위계·여백·정렬의 정제도, 인상·톤, UX 문구 말투(U1·U3·U4), 랜딩 vs 기능 표현 구분 | 사람 | **자동화하지 않는다** |

### 12.2 해시 기반 vs 제품 값 비교 — 무엇이 다른가

| | `tokens-baseline.json`(현행) | 제품 값 비교(RPL-454 목표) |
|---|---|---|
| 질문 | "정본 토큰 파일이 **의도 없이 바뀌지 않았나**" | "제품 CSS가 정본에서 **파생된 값과 같나**" |
| 입력 | 정본 JSON 11개의 sha256·값 지문 | **제품 저장소의 CSS**(+생성 규칙) |
| 놓치는 것 | 제품이 어긋나도 모름(제품 소스를 안 봄) | — |
| 생성기 도입 후 | 그대로 유지(입력=정본) | "값 비교"가 **"생성물 해시 + import 무수정"으로 단순화**(제품 CSS를 파싱할 필요 없음) |
| 권한 | DS 저장소(쓰기 가능) | **제품 저장소 쓰기 → 제품 세션 승인 필요** |

### 12.3 RPL-454 — 두 차단을 분리한다

| 구분 | 내용 | 해소 방식 | 담당 |
|---|---|---|---|
| **권한 차단**(Jira가 말한 사유) | 제품 저장소에 쓰려면 제품 세션 승인(코멘트 11274) | 각 제품 세션에 승인 요청 기록(이 문서가 대신 승인하지 않음) | Owner·제품 세션 |
| **기술 선행조건**(별개) | ① Theme 매핑 계약 부재 ② RPL-454가 `tokens-baseline.json` 해시 기준이라 "제품 값 ↔ 정본 비교"와 다름 → 재정의 필요 | Phase 2 산출물(매핑표·생성기)로 해소 | DS 저장소 작업 |
→ 권한이 풀려도 기술 선행조건이 남고, 기술이 준비돼도 권한이 막는다. **두 일을 같은 티켓 상태("차단")로 뭉개지 않는다.**

### 12.4 Storybook · Visual Regression — 비용 비교 후 결정 [추정 포함]

| 항목 | Storybook | Visual Regression(스냅샷) |
|---|---|---|
| 해결하는 것 | 컴포넌트 상태·variant를 사람이 한곳에서 검토 | 의도 없는 시각 변화 검출 |
| 구축 | 중(의존성·빌드·Tailwind v4/Theme 연동) | 중~큼(기준 이미지·서버·폰트 고정) |
| 유지 | 중(스토리 파일 컴포넌트마다) | **큼**: 폰트·OS 차이 flaky. 한국어 폰트 렌더 차이는 이미 확인된 위험(이 환경은 Noto CJK, 실제 Pretendard/SD Gothic 차이 UNKNOWN) |
| 현재 대체재 | react-ui vitest + DS 미리보기 + Playwright 캡처 스크립트 | 같음 |
| 근거 충족? | react-ui 컴포넌트 **1개(Card)** → 아니오 | 시각 회귀 사고 기록 없음 → 아니오 |
| **결정(추천)** | **[향후 seam]** 트리거: react-ui 컴포넌트 ≥5개 | **[향후 seam]** 트리거: 시각 회귀 사고 ≥2건 또는 Pilot에서 수동 비교 비용이 임계 초과 |
| 지금 하는 것 | 컴포넌트 계약 테스트 + Pilot에서 캡처 비교(수동) | |

---

## 13. Confluence · Git 문서 배치안 (쓰기 아님)

**배분 원칙(36470785 §10 재사용)**: Confluence = 목표·의도·시각 자료·결정 근거·Git 링크(복제 금지) / Git = 승인된 계약·토큰·구현·검증 / Jira = 범위·AC·의존성·상태.

### 13.1 Confluence

| 페이지 | 조치 | 이유 |
|---|---|---|
| 51347457 철학·성장 전략·엔지니어링 원칙 (v2) | **보강**: §2.3·§8에 "디자인 철학 4원칙 + 허브 링크" 몇 줄 | 철학 정본의 Projection. 새 철학 페이지 불필요 |
| 42500098 AI Native Design Engineering (v2) | **보강 최소**: 상단에 "승인 구조는 허브 참조, 이 문서는 연구 후보" 안내 1줄. **허브로 쓰지 않음** | 상태("연구 후보, 승인 계약 아님")를 섞으면 독자가 승인 여부를 오해 |
| 36470785 PKG-WM-01 (v3) | §05 "Design System 신규 Epic 후보" 행의 **상태 갱신**(RPL-148=Feature, Epic 생성 여부) | Jira 매핑의 출처 |
| 53641259 Finance 화면별 UX (v2) | **링크만**(보강 없음) | 제품 UX 문서 |
| 54427649 Dev AI 운영 반영 및 Design v2 종결 | **이름 구분 한 줄**: "이 페이지는 Dev AI 화면 릴리즈 기록이며 Design System 작업과 다르다" | 혼동 방지. 본문 변경 없음 |
| **신규 허브 1개**: "Design System 통합 아키텍처(허브)" | **상위 = 목표·철학·구조(arch-layers.png)·현황·링크만** | 중복 방지(상위에 상세 금지) |
| 신규 하위 4개 | (1) 상세 설계(이 문서 요약판) (2) Product Identity(Dev AI·Finance·Carelog) (3) Token·Theme 계약 *요약*(정본=Git 링크) (4) Phase·Jira 로드맵(roadmap.png) | 결정 로그(§6 충돌표, §15 결정)는 (1) 안 |

- **부모·권한**: 54427649의 부모만 확인(Dev AI Goal-driven Agent Harness 52658177). 나머지 4개 페이지의 부모·편집 권한·승인 절차는 **UNKNOWN**. 허브의 부모는 RLAB 스페이스 루트 아래를 제안하되 확정 못 함.
- **트레이드오프**: 허브 신설 = 새 페이지 1개 증가(남발 우려). 42500098 하위 배치 = 페이지 수 0 증가이지만 *연구/승인 상태 혼재*. 나라면 허브 신설(상태가 더 큰 비용) — **Owner 확인(D7)**.

### 13.2 첨부(본문·PNG·HTML 분리)

| 종류 | 위치 | 상태 |
|---|---|---|
| 네이티브 본문 | Confluence 페이지 본문(표·텍스트) | 표준 |
| PNG 구조도 4장 | 페이지 첨부 → 본문에 삽입. 도구 `createConfluenceAttachment`/`listConfluenceAttachments` **존재 확인**(tech-design U11), 54427649 첨부 0건 | **실행 안 함(쓰기 금지)**. 업로드는 Owner 승인 후 |
| `diagrams.html`(구조도 원본) | Atlassian Artifacts 업로드 후 링크 | 도구 존재 확인(`createArtifactsUpload`/`publishArtifact`), **업로드 여부는 Owner에게 묻는 규칙**. **Confluence에서 HTML이 "실행"되는지는 UNKNOWN(추측 안 함)** → PNG를 정본 시각 자료로, HTML은 보조 링크로만 |

### 13.3 Git 정본(design-system 저장소)

| 경로(제안) | 내용 | 상태 |
|---|---|---|
| `docs/11-integration-architecture.md` | L1~L6·소비 계약·의존 방향(§2, §8.1) | 신규(번호 시리즈 01~10 다음). `docs/`에 11 없음 확인 |
| `tokens/theme-contract.md` | §7.1~7.3 매핑표·누락 처리·버전 규칙 | 신규(기존 `tokens/README.md`와 분리, 링크) |
| `docs/04`, `docs/rules/decoration.md`, `docs/02`(지원 조합 1행) | C4·C6·C9·C12 **정확한 문구 개정**(§6) | 개정 PR. `MANIFEST.sha256` 재생성 필요(`docs/rules/README.md` 규칙) |
| `scripts/` 또는 `tools/theme-gen.*` | 생성기(Phase 2) | 신규 |
| Product Identity | **Git 복사 금지**(제품 값은 `tokens/brand.*`, 설명은 Confluence) — `decoration.md §7`이 "제품 값은 제품 저장소, 이 저장소에 복사하면 두 곳의 정본" 원칙을 이미 명시 | |

**내부 계획 문서 취급**: 이 설계서는 로드맵·전략 성격이므로 **공개 저장소에 그대로 커밋하지 않는다**(하네스 문서 정책). Git에는 승인된 *계약*만 들어간다.

---

## 14. Jira · 로드맵

> 구조도: `roadmap.png`(`diagrams.html` §4). 크기(S/M/L)는 **[추정]**이다. 날짜는 정하지 않는다.
> 기존 티켓 사실: RPL-148(Feature, 부모 없음, "할 일", 코드는 진행) · RPL-165(Carelog 소비, 부모 RPL-46, 인증 설치·Smoke NOT_RUN) · RPL-444(Design Skill, 코드 merge·Jira "할 일") · RPL-454(권한 차단) · RPL-468·507(완료) · RPL-519(Dev AI V0.1, 범위 확장 금지) · RPL-146(Finance 리디자인, 기능, 부모 없음) · RPL-232(접근성 CI, 부모 RPL-230).

| Phase | 이름 | Primary Issue (재사용/보강/신규 후보) | 완료 조건 | 선행 | 위험 | 검증 | 다음 단계 진입 |
|---|---|---|---|---|---|---|---|
| **1** | 철학·계약 정합화 | **RPL-148 범위 보강**(상태 정리 요청, Feature 유지) · **신규 후보 A**: 디자인 Epic(RPL-148·146의 **상위**, Create Governance 승인 필요) | ① D1·D3 Owner 결정 기록 ② 충돌표 문구 개정 PR 병합은 C4·C6·C9만(제안·미승인). C12는 Dev AI Light Comfortable **후보 등록**만 하고 공식 지원 조합 발효(`docs/02:23` D2 개정)는 Phase 1 완료 조건이 아님(§6.3-4) ③ `tokens-baseline` **불변** 확인 ④ Apple×Toss 기준·이름 정합 문구 반영 | Owner 승인 | **중**(게이트·보호 규칙 변경) | `run-gate.sh` + 독립 검수(게이트 변경은 끝까지) + MANIFEST 재생성 | 개정 병합 + 게이트 PASS |
| **2** | Token·Theme·React UI 소비 계약 | **신규 후보 B**: Theme 매핑 계약+생성기 · **RPL-165 범위 보강**(소비 계약 P0) · RPL-454 **기술 선행 분리**(§12.3) | ① 매핑표 병합 ② 생성기가 Finance·Carelog **현행 값과 변수 단위 동일** 출력(해시 일치는 적용값 일치가 아님. Pilot에서 computed value 확인, §6.3-6) ③ react-ui P0 5항 문서·구현 ④ **Dev AI 샘플에서 Card 렌더**(미승인 후보 Theme로 검증. 공식 지원 조합 발효가 아님, 제안, §6.3-4) ⑤ 버전 표기 규칙 | P1 + D4 | **중** | 생성물 vs 제품 변수 diff 0, vitest, 샘플 렌더(현재 NOT_RUN) | 수용 기준 통과 + 소비 계약 병합 |
| **3** | 컴포넌트·Pattern 확장 | **신규 후보 C~F**(컴포넌트·Pattern 1개당 1): Button → Badge → Input → EmptyState → Notice. **RPL-165 연결** | 각: 사본 차이표 + 계약(§8.3) + 테스트 + 제품 1곳 소비 + 사본 삭제 | P2 | 낮음~중 | 컴포넌트 테스트, 독립 검수 | 컴포넌트별 수용 기준 통과. Dialog 설계·개발은 Dev AI 파랑 정리에 종속되지 않음. **Dev AI 제품의 Dialog 적용만** Phase 5 전역 파랑 정리·검증 완료 이후(§4.1) |
| **4** | Skill·Validator·CI 보강 | **RPL-444 범위 보강** · **RPL-454 범위 보강**(재정의) · RPL-232 재사용(접근성 CI) · RPL-507 기준선 | ① Skill이 새 경로 안내(복사 없이) ② **신규** 제품 CI 스텝(생성물 일치·헤더 버전·파랑 리터럴)만 **경고 모드**. DS 기존 필수 Gate 유지 ③ 오탐률·관측 기간 확인 후 차단 승격(결정권자 Owner, 오탐 시 경고로 복구, §6.3-5) | P2 + **제품 세션 쓰기 승인(권한)** | 중 | 제품 CI dry-run | 경고→차단 승격 기준 충족 |
| **5** | Dev AI Pilot | **신규 후보 G**(RPL-519와 **relates만**, V0.1 범위 불변) | ① `brand.devai.*` 토큰 병합(후보→정본)과 **Dev AI Light Comfortable 공식 지원 조합 발효를 같은 변경 단위로 묶음**(제안·미승인). 완료 조건: `docs/02:23` D2, FG-1(`docs/10:40`), 관련 검사, QA 조합 목록 동시 갱신(§6.3-4) ② 5화면(랜딩·로그인·연결·동의·설정) C안 적용 ③ 전역 파랑 제거 ④ 대비·포커스·모바일 390 검사 ⑤ 독립 Visual Review PASS | P2, P3(Button·Input), D2·D6, **RPL-519 릴리즈 판단 이후**(병행은 Owner 별도 승인, `beta-landing.css` 동시 수정 금지) | **높음**(공개 랜딩) | 렌더 캡처 비교 + 독립 Review | Pilot PASS + Owner |
| **6** | Finance·Carelog 점진 | **RPL-146 재사용**(Finance) · **RPL-165 재사용**(Carelog) — 각 제품 세션 승인 | 컴포넌트 **1개씩** 사본 삭제, Theme를 **생성물 import**로 전환(값 동일, 회귀 0). Rail·Data 밀도는 **조건부**(§4.2·4.3 트리거 충족 시) | P3~P5 | **높음** | 제품별 독립 PR, 현행 값 동일 diff | 제품별 독립 |
| **7** | 신규 제품 표준 | **신규 후보 H**(RPF) | Starter가 react-ui+Theme로 시작, Brand 등록 절차 문서·리허설(실제 신규 제품이 생길 때) | P2·P3 일부 | 낮음 | 신규 제품에서 1회 | — |

**원칙**: 출시 차단 일괄 마이그레이션 금지(제품별·컴포넌트별 독립 PR). Dev AI V0.1(RPL-519) 범위·일정 불변.

### 14.1 기존 티켓 후보 T1~T8 재분류 (그대로 쓰지 않음)

| 기존 | 재분류 | 이유 |
|---|---|---|
| T1 디자인 Epic | **P1 신규 후보 A**(Governance 경유, 완료 이슈 이동 없음) | 유지하되 Phase 1 소속 |
| T2 Theme 매핑 계약 | **P2 신규 후보 B**에 **생성기와 합침** | 매핑표만 따로 두면 검사기가 필요해짐(§7.5) |
| T3 react-ui 소비 선행 | **P2, RPL-165 범위 보강**으로 흡수(신규 아님) | 소유가 RPL-165 소비 축 |
| T4 RPL-454 재정의 | **P4 범위 보강 + 권한 요청 분리**(2건) | §12.3 |
| T5 Dev AI 브랜드 정본 | **P5의 일부**(값은 Owner 결정 D2 후 토큰화) | 결정은 D2, 토큰 병합은 Pilot |
| T6 Finance 밀도 | **[향후 seam]로 하향**(티켓 없음, 트리거 충족 시 P6 조건부) | 표 1개, 근거 부족 |
| T7 레일·한쪽 테두리 | **분할**: 문구 정합=P1, Carelog 계약 결정=P6(Carelog 세션) | 한쪽 테두리는 정본 변경 없음 |
| T8 Button 등 확장 | **P3 컴포넌트당 1** | 일괄 아님 |

---

## 15. Owner 결정 항목 (7개, 각 추천 1개)

> D1~D7과 Content CT1~CT6, 미확정 후보의 통합표는 `owner-decisions.md`다(이 절의 내용은 그대로).

| ID | 결정 (질문 하나에 결정 하나) | 추천 | 버리는 것 |
|---|---|---|---|
| **D1** | **Jira 구조**: 디자인 Epic을 RPL-148·146의 **상위**로 신설 요청(Create Governance 경유)할 것인가 | **승인** — 단 요청만, 완료 이슈는 이동하지 않음 | Epic 없이 Feature 6개 병렬 유지(추적성↓) |
| **D2** | **Dev AI Identity 후보 팔레트**(Primary `#216247`·Deep Green·Lime·Paper·Ink·Muted)와 허용 위치(§4.1 표)를 **후보 토큰으로 승격**하는 범위 | **승인(후보 상태 유지, 정본 병합은 Pilot에서)** — Lime은 Paper 위 단독 금지, Deep Green 화면당 1곳 | 팔레트 전면 재선정 |
| **D3** | **Foundation 개정 방식**: "금지 승격" 없이 4개 문구만 개정(브랜드 면 정의·상태 아이콘 3종·랜딩 display 예외·Dev AI 조합) | **승인** — 토큰 값 변경 0, 게이트 데이터 변경은 독립 검수. **4건은 각각 개별 승인·구현 검증**(§6.3, 단순 문구 변경 아님) | 일괄 규칙 재작성, 새 금지 신설 |
| **D4** | **Token·Theme 연결**: 작은 CSS 생성 스크립트(B) 채택, 제품 전환은 Phase 6 | **승인** — Style Dictionary·Component Token 보류 | 수작업+Drift 유지(A) |
| **D5** | **Carelog Status Rail**: 계약 **유지**하고, 대체 표현 비교 시안은 Phase 6에서 Carelog 세션이 결정 | **승인(유지)** | 지금 계약 변경 |
| **D6** | **Dev AI 전역 파랑 정리**를 Pilot(Phase 5)에서 수행. 공통 Dialog 설계·개발(Phase 3)은 이에 종속시키지 않고, **Dev AI 제품의 실제 Dialog 적용만** 파랑 정리·검증 완료 이후로 제한 | **조건부 승인(Owner 2026-12-17, 방향 승인)** | V0.1 안에서 정리(범위 확장) |
| **D7** | **Phase 1~2 착수 + Confluence 허브 신설·Git 신규 문서 2개 반영** 승인 | **승인(1~2만).** Pilot 이후는 별도 | 전 Phase 일괄 승인 |

*(Finance Data 밀도 `density.data`는 결정 대상이 아니라 **[향후 seam]이며 트리거 조건만 기록**했다.)*

---

## 16. 독립 검수 요청 범위

- **검수 대상(고정)**: 이 문서 + `diagrams.html` + PNG 4장. HEAD SHA 개념이 없으므로 파일 sha256을 반환 보고에 적는다.
- **확인 요청 항목**
  1. §6 충돌표: 파일:줄 근거가 `design-system@feadbae` 원문과 일치하는가, "충돌 vs 구현 미준수" 구분이 맞는가.
  2. §4.1 전역 파랑 경로 결론(Portal 의존 0, 라우트 전부 `.beta-landing`, 미라우팅 5개 파일) — 확인 방법(`git grep`)이 재현되는가.
  3. §7.5 정량 수치(58/80/138, 줄 수, hex 수)가 재현되는가 — §18 명령.
  4. 태그 분류 적정성(특히 [과설계]·[향후 seam] 판정, Finance `density.data` 하향).
  5. **게이트·보호 규칙 변경 식별**: C6(D1-c 허용 목록)·C9(`literal-exceptions.json`)·`MANIFEST.sha256` — 게이트 변경으로 다룬 것이 맞는가.
  6. 인증·OAuth·결제 **보안 계약을 재정의하지 않았는가**(§9).
  7. Dev AI V0.1(RPL-519) 범위 불변, Finance·Carelog 브랜드 색 재선정 없음.
- **범위 밖**: 시각 취향 평가, 구현 코드, 안전 경계를 넘지 않는 공격적 우회 시나리오.

---

## 17. 미검증 · UNKNOWN · NOT_RUN

| 항목 | 상태 | 확인 방법 |
|---|---|---|
| 제품 앱 실제 렌더(현행·C안) | **NOT_RUN** | Pilot에서 Playwright 캡처 |
| Dev AI 파랑이 화면에서 보이는 경로 | 코드 근거만(렌더 NOT_RUN) | Portal 도입 전 렌더 확인 |
| 한쪽 테두리 출처(`decoration.md:127-129`) | **UNKNOWN**(원문 미확인) | Owner에게 원문 요청 |
| `#3182f6`의 출처 | **UNKNOWN**(색 코드 일치만으로 외부 복제 단정 안 함) | 작성자 확인 |
| `@ranikun-labs/react-ui` 게시본 실제 조회·RPL-165 인증 설치·Smoke | **NOT_RUN** | `npm view`(인증 필요) |
| design-system 브랜치 보호·필수 체크(RPL-499), CODEOWNERS 부재 의미 | UNKNOWN(REST 미조회) | `gh api` 조회 |
| Confluence 5개 페이지 중 4개의 부모·편집 권한·승인 절차 | UNKNOWN | 페이지 정보 조회 |
| Jira Epic 생성 권한·Create Governance 현재 유효 여부 | UNKNOWN(코멘트 10873 기준) | Owner·Governance |
| Confluence에서 HTML 첨부 실행 여부 | **UNKNOWN**(추측 안 함) | Owner 확인 |
| DTCG 2025.10·Style Dictionary 지원 | NOT_VERIFIED | 필요 입증 후 |
| Tailwind v4 전 제품 사용 | UNKNOWN(`@source` 동작으로 추정) | 제품 `package.json` |
| 실제 한국어 폰트(Pretendard/SD Gothic) 줄바꿈·굵기 | UNKNOWN | 실기기 |
| Dev AI 다크 모드 | 라이브 아님 [추정], 대비 미검증 | |
| 카드 중첩 자동 검사 존재 | UNKNOWN(D1-a·b·c만 확인) | `interaction-test.js` 전체 확인 |
| 이 문서 전체 | **독립 검수 전**(작성자 자체 점검만) | §16 |

## 18. 재현 명령(읽기 전용)

```bash
# 정본(design-system@feadbae)
git -C <design-system 로컬 clone> show feadbae:docs/02-foundation.md | cat -n | sed -n 47,56p
git -C <design-system 로컬 clone> show feadbae:tokens/foundation.tokens.json | sed -n 855,942p
# 제품 변수 수(origin/dev)
for d in finance-harness-fe carelog-fe; do git -C <로컬 clone>/$d show origin/dev:src/styles/globals.css \
  | grep -cE '^\s*--(color|space|radius|size|font|typography|layout|motion|shadow)-'; done   # 58, 80
# Dev AI Portal 의존·라우트
git -C <oh-my-ai-fe 로컬 clone> grep -nE "createPortal|radix|Dialog|Toaster" origin/dev -- src package.json   # 0건
git -C <oh-my-ai-fe 로컬 clone> show origin/dev:src/app/AppRouter.tsx
```
