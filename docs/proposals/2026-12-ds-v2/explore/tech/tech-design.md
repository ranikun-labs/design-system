# Design System 기술 설계 메모 (읽기 전용 조사, 계약 아님)

> 상태: **초안·결정 대기.** Git·Jira·Confluence에 쓰지 않았다. 조사일 2026-12-17. 비밀값 없음.
> 표기: **[실제]** 읽은 값(저장소@SHA:경로) · **[제안]** 승인 필요 · **[추정]** 근거가 간접 · **[결정 대기]** Owner 디자인 방향 승인 전.
> 앞선 조사(`ds-v2/confluence-draft.md`, `brand-art-direction.md`)는 재사용했고, 그 안의 UNKNOWN만 새로 확인했다.

## 0. 결론 (30초)

- **Jira 구조 가정 하나가 틀렸다.** RPL-148은 Epic이 아니라 **기능(Feature, 계층 0)**이고 부모가 없다. Epic은 계층 1이라 **RPL-148 하위 Epic은 만들 수 없다.** Design System Epic은 "신규 Epic 후보"로 Confluence 36470785에만 있고 Jira에는 없다. 만든다면 RPL-148의 **상위**가 된다(Parent 변경).
- **RPL-454의 실제 차단 사유(코멘트 11274, 2026-12-09)**: "제품 저장소 쓰기는 각 제품 세션의 승인이 필요하다." 기술 사유가 아니라 **작업 권한(소유 세션) 문제**다. 이전 초안의 "매핑 계약 부재" 추정은 *추가 선행 조건*으로 유지하되 Jira가 말한 사유는 아니다. 또 RPL-454는 기준이 `tokens-baseline.json`(해시 지문)이라 "기대값 맵" 설계와 다르다 → 재정의 필요.
- **Dev AI 파랑 `#3182f6`은 사실상 Toss 팔레트 리터럴이다**(`#191f28`, `#8b95a1`, `#4e5968`, `#f04452`와 같은 묶음). "Toss 색 복제 금지" 원칙과 부딪힌다. 단 현재 라우트는 전부 `.beta-landing` 안이라 화면에는 **녹색 `#216247`이 이미 `--primary`로 덮어쓴다**(dev 53c744c). 파랑은 Portal·미라우팅 Starter 페이지에서만 남을 수 있다 [추정].
- **react-ui 0.1.0 Card는 Dev AI에서 그대로 못 쓴다.** `rounded-card`, `bg-inset`, `type-content-title` 등 Foundation 유틸리티를 각 제품 `globals.css`가 정의해야 하는데 Finance·Carelog만 정의한다. Dev AI Card는 border+shadow-sm로 Foundation 규칙(테두리·그림자 없음)과도 다르다.
- **Theme 매핑 계약이 없다.** design-system에 `brand.devai.*` 토큰 파일이 없다(finance, carelog-a/b만). 계약 정의가 Drift 검사보다 먼저다(§1).

## 1. 해소된 UNKNOWN / 남은 UNKNOWN

| # | 이전 UNKNOWN | 결과 | 근거 |
|---|---|---|---|
| U1 | RPL-454 차단 사유 원문 | **해소** — 제품 저장소 쓰기에 제품 세션 승인 필요. 상태 "할 일", Blocks 링크 없음, 코멘트 1건 | Jira RPL-454 코멘트 11274 |
| U2 | RPL-148 계층 | **해소** — 기능(계층 0), parent 없음, subtasks 0, 상태 "할 일", 코멘트 9건 | Jira RPL-148 |
| U3 | 디자인 Epic 존재 | **해소** — 디자인 전용 Epic 없음. RPL-165→RPL-46(Carelog MVP Epic), RPL-444→RPL-112(Personal AI Epic), RPL-519→RPL-422(Platform V2 Epic). RPL-146·RPL-148·RPL-454·RPL-507은 부모 없음 | Jira search |
| U4 | Confluence 4~5 페이지 현재 내용 | **해소** — §6 표 | getConfluenceContent outline |
| U5 | 디자인 시스템 전용 Confluence 페이지 | **해소: 없음.** 제목·본문 검색 31건 중 전용 페이지 없음(RLAB 스페이스 단일). 관련 본문은 42500098, 36470785 §05, 51347457 §8, 45481985 등에 흩어져 있음 | searchConfluence CQL 2종 |
| U6 | RPF 현황 | **해소** — main `c0aa5db`(2026-11-25), Starter 템플릿(Button·Badge·Card 사본, Theme 코드 **없음**, CODEOWNERS 없음, CI 1개 `pr-verify.yml`). Theme 런타임은 설계 문서만 | RPF origin/main |
| U7 | Dev AI 색 출처 | **해소** — §2 | oh-my-ai-fe@53c744c |
| U8 | react-ui 소유권·Card 의존 | **해소** — §3 | design-system@feadbae |
| U9 | Skill·Validator 위치 | **해소** — §4 | oh-my-ai@1c1feb9 |
| U10 | Foundation 금지 표현 원문 | **해소** — §5 | design-system@feadbae |
| U11 | PNG·HTML 첨부 가능 | **부분 해소** — 도구는 존재(`createConfluenceAttachment`, `listConfluenceAttachments`, `createArtifactsUpload`/`publishArtifact`). 54427649의 첨부 0건. **실행 안 함(쓰기 금지)** | discover, executeRead |
| 남음 | Confluence 5개 페이지 각 부모 중 54427649 외 4개의 부모, 페이지 권한·승인 절차 | UNKNOWN | 54427649만 조회(부모: Dev AI Goal-driven Agent Harness 52658177) |
| 남음 | Jira 설정에 Epic 생성 권한·Create Governance 승인 경로 현재 유효 여부 | UNKNOWN. RPL-148 코멘트 10873: "Epic 계층 정합화는 Create Governance 승인 절차 필요해 보류" | |
| 남음 | design-system GitHub 브랜치 보호·필수 체크(RPL-499) 실제 값, CODEOWNERS 부재의 의미 | UNKNOWN(API 미조회). 로컬 트리에는 CODEOWNERS 없음 | |
| 남음 | `@ranikun-labs/react-ui` 실제 게시 여부 | 0.1.0은 Finance·Carelog `package.json`에 고정 소비 중. 게시본 직접 조회 NOT_RUN. RPL-165 완료 조건(인증 설치·배포·Smoke)은 NOT_RUN | RPL-165 코멘트 11594 |
| 남음 | DTCG 2025.10 형식·Style Dictionary 지원 | NOT_VERIFIED(이전과 동일) | |
| 남음 | 제품 앱 실제 렌더 비교 | NOT_RUN(이 작업은 읽기 전용) | |

## 2. Dev AI 파랑·녹색의 실제 정의와 사용 (oh-my-ai-fe origin/dev `53c744c`, 로컬 `claude/devai-bplus` `76172e7` 포함)

| 값 | 정의 위치 | 사용·영향 |
|---|---|---|
| `#3182f6` | `src/styles/globals.css:21` `--primary`, `:39` `--ring`(라이트) · `:55`, `:72`(다크) | 공통 `Button`(`default`·`ghost`·`link`)과 포커스 링이 읽는다. **전역 정의는 이 4줄뿐.** |
| `--primary: var(--product-green)` 덮어쓰기 | `src/styles/product-tokens.css:26` `--primary`, `:28` `--ring`, `:22` `--beta-accent` (`.beta-landing` 범위) | `src/app/AppRouter.tsx`의 모든 라우트가 `<BetaLayout/>`(= `.beta-landing`)에 속한다 → **현재 라우트 화면의 Button은 녹색**. |
| `#216247` (`--product-green`) | `product-tokens.css:4` ("후보, 미승인" 주석 `:1`) | `beta-landing.css` 40여 곳(`:576,:584,:673,:709,:719,:837,:868,…`) — 한쪽 4px 테두리(`border-left: 4px solid`, `:584,:868,:1032`), 상단 2px 선(`:719,:983`), 텍스트색 |
| `#e0f4a5` (`--product-lime`) | `product-tokens.css:6` | `.beta-btn-lime`(`beta-landing.css:520`, 사용처 `BetaLandingPage.tsx:212`), 포커스 아웃라인 `:496`(어두운 배경 위 ≈12:1 주석), `:570,:779` |
| 기타 후보 | `product-tokens.css:3-12` paper `#f6f6f1`, dark `#162e25`, ink `#172520`, muted `#53645c`, line `#dce3dc`, band `#eef2ea` | `--beta-*` 별칭으로 연결 |
| "Forest Green"이라는 이름 | 코드에 **없음**(`--product-green`). 이름은 Owner 표현 | — |
| Toss 계열 리터럴 | `globals.css`의 `--foreground #191f28`, `--muted-foreground #8b95a1`, `--text-secondary #4e5968`, `--destructive #f04452` | Foundation 토큰이 아니라 직접 값 → 방향 결정 때 함께 정리 대상 |

- `claude/devai-bplus`(`76172e7`)는 같은 구조이며 `beta-landing.css`만 크게 바뀐다(35파일, +1646/−525). 색 정의 위치는 dev와 같다. 로컬 `origin/dev`가 오래돼 `product-tokens.css` diff가 +5로 보였지만 dev 53c744c에는 이미 반영돼 있다(실제 차이 없음).
- 미라우팅 파일: `src/pages/SettingsPage.tsx`(Button 사용)는 라우터에 없다. 즉 **파랑이 실제로 보이는 경로는 없다** [추정, 렌더 NOT_RUN].
- design-system에는 Dev AI 전용 `brand.devai.*` 파일이 없다(`tokens/`에는 finance, carelog-a/b만).

## 3. react-product-foundation · react-ui 현황

**RPF** `origin/main` `c0aa5db`(2026-11-25): Vite+React Starter. `components/ui/{badge,button,card}.tsx`(사본), `styles/globals.css`, `docs/conventions/theme-runtime-design.md`(설계만, 구현 없음), `docs/golden-path/2026-11-assessment.md`, CI `pr-verify.yml`. 소비: Dev AI `oh-my-ai-fe`가 Starter에서 시작한 흔적(`components/ui`, 같은 `theme-runtime-design.md`)이 있다. 제품이 RPF를 의존성으로 가져오는 것이 아니라 **복사 출발점**이다 [추정: package 의존 없음].

**react-ui** `design-system@feadbae`(main) `packages/react-ui`: `0.1.0`, Card 6종 + `cn` + `source.css`(@source 한 줄), 기준 Foundation v1.0.0, 레지스트리 `npm.pkg.github.com`, peer react ^19.2. CI `react-ui.yml`, `react-ui-publish.yml`. dev(`a36a8b2`)는 main의 조상(main이 앞섬).
- **소유권:** 파일 소유는 design-system(RPL-148 책임표: "토큰·규범·QA, 공통 React UI 구현체/패키지"). **CODEOWNERS 없음**(두 저장소 모두). 소유는 문서상 합의이지 강제가 아니다.
- **소비:** Finance `package.json:39` `"@ranikun-labs/react-ui": "0.1.0"`(`JournalDetailPage.tsx` 등), Carelog `package.json:38`(`components/ui/card.tsx`). Dev AI 소비 **없음**.
- **Card가 Finance 전용 클래스에 의존하는가:** Finance 전용은 아니다. 코드는 Finance `card.tsx` 본문 그대로(`card.tsx:1` upstream 주석)이고 쓰는 클래스(`rounded-card`, `rounded-inset`, `bg-inset`, `type-content-title`, `type-supporting`, `text-text-secondary`)는 **Foundation 이름**이다. 그러나 이 유틸리티는 제품 `globals.css`가 정의해야 한다. Finance(`globals.css:167,198,244`)와 Carelog(`:238,246`)는 정의, **Dev AI는 `rounded-card`·`bg-inset`·`type-*` 모두 없음.** → "제품 이름 비의존"은 만족, "Theme 변수 계약 선행"은 불만족.
- Dev AI 로컬 Card(`components/ui/card.tsx`): `border-border rounded-lg border shadow-sm` — Foundation 규칙과 반대.

## 4. Design Skill · Validator 지도

| 항목 | 위치 | 비고 |
|---|---|---|
| Design Skill | `oh-my-ai@1c1feb9 skills/design/SKILL.md` + `references/{ux-writing,graphic,motion,media,tools,evidence,verdict-format,exploration-log,case-index,pilot-io}.md`, `evals/cases.json`, `agents/openai.yaml` | RPL-444(Jira는 "할 일"이지만 코드는 merge, 코멘트 11500 "완료 처리 보류"). 규범은 복사하지 않고 design-system 경로만 가리킨다 |
| 역량 지도 | `docs/harness/capability-map.md` (8개 영역) | Design Foundation 행: "정본 v1.1.8, oh-my-ai는 경로만 참조" |
| 증거 검사(경고 전용) | `scripts/design-evidence-check.mjs`, `scripts/test-design-evidence-check.mjs`, 브랜치 `feat/RPL-444-design-evidence-check` | 근거 파일·sha256·DS 버전 표기만 확인. 미적 판단 아님 |
| 정본 Validator(DS 내부) | `design-system verification/{run-gate.sh, check.py, interaction-test.js, tokens-baseline.json, contrast-exceptions.json, literal-exceptions.json}` | CI `design-gate.yml`(RPL-507). 제품 소스는 보지 않는다 |
| 제품 대상 Validator | **없음** | RPL-454 범위 |
| 색 정책 검사 | D1-a·b·c(카드 그림자·테두리 0, 허용 밖 아이콘) 자동, 의미 판정은 사람 | `docs/06-qa-checklist.md` D1 |

## 5. Foundation "절대 금지"성 표현 원문 위치 (design-system@feadbae, VERSION v1.1.8)

| 표현 | 원문 | 성격 |
|---|---|---|
| 카드 테두리·그림자 없음 | `docs/04-guidelines.md:9` §1-2 "테두리와 그림자 없이 바탕과의 명도 차이로 구분해" · `docs/02-foundation.md:52` · `docs/06` D1-a·b 자동 | 규칙 + **자동 검사**(코드로 강제) |
| 그림자는 Overlay만 | `docs/02-foundation.md:13,55` | 규칙 |
| 카드 안 카드 금지 | `docs/02-foundation.md:56` | 규칙 |
| 브랜드색은 행동·선택에만. 제목·배지·장식 금지 | `docs/04-guidelines.md:8` §1-1 | 규칙 |
| 배지는 상태에만 | `docs/04-guidelines.md:11` §1-4 | 규칙 |
| 장식 아이콘 금지(4종 외) | `docs/04-guidelines.md:12` §1-5, `docs/rules/decoration.md:46` | 규칙 + 자동 |
| 안내 문장 섹션당 1개 | `docs/04-guidelines.md:13` §1-6 | 규칙 |
| 상태 레일 3px(`size.rail`) | `docs/04-guidelines.md:71`, `tokens/foundation.tokens.json:904-909`, `docs/05-specs.md:11,140` | **Carelog 계약 유지** 문구. 금지가 아니라 **허용된 표현** |
| Compact는 Carelog 전용, Finance Compact 미지원 | `docs/02-foundation.md:32,134` | 지원 조합 4개만 |
| 한쪽 테두리 | `docs/rules/decoration.md:127-129` | **원문 미확인**(출처 UNKNOWN, 검증 NOT_RUN), D1-b와 긴장 |
| 서문 | `docs/04-guidelines.md:3` "모든 규칙은 기본 원칙 + 합리적 예외… 예외는 그 화면 README에 사유" | **"절대 규칙"이 아니라 예외 허용이 원칙.** 원칙 §1-0은 "원칙, 절대 규칙 아님"(`docs/02:104`) |

시사점 [제안]: Owner가 레일을 기본에서 빼려면 **정본을 금지로 바꿀 필요는 없다.** 레일은 이미 "Carelog 계약"이다. 바꿔야 할 것은 (a) Carelog 계약(carelog-architecture, RPL-468이 확정한 Teal과 별개) (b) `size.rail` 사용 범위 한정 (c) 타임라인 예외 문구다. 반대로 Dev AI의 한쪽 4px 테두리는 현재 D1-b 대상 밖(`beta-landing.css`가 DS 게이트 입력이 아님)이라 **기계가 못 잡는 위반**이다.

## 6. Confluence 현재 구조 (모두 스페이스 RLAB, 읽기만)

| ID | 제목 | 버전 | 디자인 관련 절 | 판단 |
|---|---|---|---|---|
| 51347457 | Ranikun Labs — 제품 철학, 성장 전략 및 엔지니어링 원칙 | v2 (2026-12-11) | §2.3 Brand Philosophy, §8.1~8.2 공통화·제품 독립성 | **철학 문서의 정본 Projection.** 디자인 철학은 §2.3·§8 보강으로 충분. 새 최상위 철학 페이지 불필요 |
| 36470785 | PKG-WM-01 목표 중심 Jira 업무 관리 전략 | v3 (2026-11-25) | §05 "Design System — 신규 Epic 후보"(RPL-148 포함 Feature 6개) | **Epic 계층 계획의 근거 문서.** Jira 매핑의 출처 |
| 53641259 | Finance — 화면별 기능 및 UX 상세 설계 | v2 (2026-12-15) | §7 공통 UX 상태 계약, 컴포넌트 매핑 NOT_RUN | Finance 제품 UX. 디자인 시스템 페이지 아님 |
| 54427649 | Dev AI 홈페이지 운영 반영 및 Design v2 종결 (2026-12-16) | v1 | §4 Design v2 종결 | **릴리즈 기록 페이지**(Dev AI 하위, 첨부 0). 디자인 시스템 문서가 아니다. 이름 혼동 방지 문구만 필요 |
| 42500098 | AI Native Design Engineering — 외부 기술 흡수와 디자인 시스템 발전 전략 | v2 (2026-11-24) | 전체(§4 구조, §5 B+C 디자인 언어, §6 로드맵) | **디자인 시스템 전략 연구의 사실상 본체.** "연구 후보, 승인 계약 아님" 상태 |

주의: 42500098 §5 "B+C"는 이번 Design Exploration의 **A·B·C와 다른 개념**(표현 문법 B/C)이다. 이름 충돌 방지 필요.

## 7. Token·Theme 매핑 계약 초안 (Drift 검사보다 먼저) [제안, 값은 결정 대기]

### 7.1 계층·소유자·이름 규칙

| 층 | 무엇 | 소유(정본 위치) | 이름 규칙 | 값 변경 승인 | 현재 [실제] |
|---|---|---|---|---|---|
| L1 Foundation | Primitive(palette·space·radius·size·font·motion) | design-system `tokens/foundation.tokens.json` | `group.step` (`radius.card`, `size.rail`) | Owner + 게이트 | 존재 |
| L2 Semantic | 모드별 의미(bg·surface·text·line·status) | `tokens/semantic.{light,dark}.tokens.json` | `color.<역할>.<변형>` | Owner | 존재 |
| L3 Product Theme | 제품 브랜드 5개(strong·on-strong·deep·subtle·focus) + 밀도 | `tokens/brand.<product>.{mode}` + `density.*` | `color.brand.*`, `color.focus` | **제품 Owner 결정** | finance·carelog만. **devai 없음** |
| L4 Component Token | 컴포넌트가 읽는 이름(Button 높이, 포커스 링 등) | react-ui 패키지(`source.css`/컴포넌트) | `--<comp>-<prop>` | 패키지 변경 PR | 없음(0.1.0은 Card만) |
| L5 CSS/React | 제품 `globals.css`의 변수와 `@theme` | 제품 FE | shadcn 변수 + Foundation 유틸리티 | 제품 세션 | 손으로 복사(세 제품 모양이 다름) |

해석 순서(현행 유지): foundation → semantic.mode → brand.product.mode → density. **버전 표기**: 패키지 SemVer와 Foundation 계약 버전을 별도 축으로 쓰고(CHANGELOG 이미 그렇게 기록), 제품 `globals.css` 헤더에 `foundation: vX.Y.Z` / `theme: <product>@<brand 토큰 sha8>`을 적는다(현재 제품 헤더는 v1.0.0, 정본은 v1.1.8).

### 7.2 shadcn 변수 ↔ Foundation 토큰 매핑표 (초안)

| shadcn 변수 | Foundation 토큰 | 층 | 메모 |
|---|---|---|---|
| `--background` | `color.bg.page` | L2 | |
| `--foreground` | `color.text.strong` | L2 | Dev AI는 현재 `#191f28` 리터럴 |
| `--card` | `color.surface.card` | L2 | 카드는 테두리 없이 이 면으로 구분 |
| `--popover` | `color.surface.overlay` | L2 | 그림자는 `shadow.overlay`만 |
| `--primary` | `color.brand.strong` | L3 | **제품별 값. 결정 대기(Dev AI)** |
| `--primary-foreground` | `color.brand.on-strong` | L3 | 대비 4.5:1 검사 대상 |
| `--ring` | `color.focus` | L3 | 2px + offset 2px |
| `--secondary`, `--muted`, `--accent` | `color.surface.inset` | L2 | 중립 면 3개가 같은 값이면 하나로 합칠지는 [결정 대기] |
| `--muted-foreground` | `color.text.secondary` | L2 | 보조 글자(4.5:1) |
| `--border` | `color.line.divider` | L2 | 장식용 구분선 |
| `--input` | `color.line.control` | L2 | **입력 경계는 비텍스트 3:1.** Dev AI 현재 ≈1.35:1(oklch 0.9) → 이 토큰으로 교체 시 개선 |
| `--destructive` | `color.status.danger.solid` | L2 | 문구용은 `status.danger.fg/bg` |
| `--radius`·`--radius-lg/md/sm` | `radius.card`(16)·`radius.control`(10)·`radius.badge` | L1 | 현재 `--radius:1rem` 동일 |
| (shadcn에 없음) | `color.brand.deep`, `color.brand.subtle`, `color.text.tertiary`, `color.status.*`, `size.control-*`, `size.rail` | — | 추가 변수 정의 필요. shadcn이 이름을 안 주는 의미는 **Foundation 이름 그대로** 노출 |

### 7.3 계약 규칙 (제안)
1. 컴포넌트는 L2~L4만 읽는다. 리터럴 hex 금지(예외 목록 `literal-exceptions.json` 재사용).
2. 한 제품 = 한 `[data-product]` 범위. 현재 Dev AI의 `.beta-landing` 덮어쓰기는 **임시 브리지**로 간주하고, 방향 결정 후 `[data-product="devai"]` 단일 Theme 파일로 수렴.
3. Theme 파일은 **생성물이 아니라 이 표의 구현체**로 먼저 둔다. 값 출처는 토큰 JSON 경로+sha.
4. Dev AI 신규 값(녹색 계열, 중립, 반경, 밀도)은 **Owner 방향 결정 후에만** `brand.devai.*` 토큰으로 승격. 승격 전 값은 "후보" 표시 유지.

### 7.4 연결 방식 비교 (이전 결론 유지, 보강)
- 과도기 **A 수작업+Drift**: 위 §7.2 표가 먼저 있어야 비교 대상(변수명↔토큰)이 정해진다. RPL-454 기존 설계(`tokens-baseline.json` 해시)는 "정본이 안 바뀌었나"만 보고 "제품 값이 정본과 같은가"는 못 본다 → 재정의 필요.
- 최종형 후보 **B 작은 생성 스크립트 → 제품 import**: 수작업 복사 제거. 최종 아키텍처로 **고정하지 않는다**(반복 Drift 3회 또는 3번째 제품 가입 등 근거가 쌓일 때 결정).
- **C Style Dictionary**: DTCG 지원 NOT_VERIFIED. 필요성 입증 전 보류.

## 8. Finance 고밀도 영역 — 독립 밀도 규칙 후보 (36px는 후보일 뿐)

사실 [실제]: Finance = Comfortable 고정(`control 48`, `row-comfortable 56`), Compact는 Carelog 전용(`control 44`, `row-compact 52`), `size.control-small 36`은 **작은 버튼**이지 표 행 높이가 아니다. Finance 표는 현재 `FinancialComparisonTable.tsx` 1개(`min-w-[480px]`). 데스크톱 레이아웃은 `@media (min-width:1024px)`에서 전환(`globals.css:394,477`).

| 후보 | 내용 | 장점 | 비용·위험 | 비고 |
|---|---|---|---|---|
| R0 현행 유지 | 표 행도 Comfortable 56 | 규칙 변경 0 | 시세·재무 표에서 한 화면 행 수 부족 | 기준선 |
| R1 **밀도 축 추가: Data** | 세 번째 밀도 `density.data`를 **데스크톱(pointer:fine) 표·시세 영역에 한정**. 행 높이 후보 36/40/44(미정), 타이포 `supporting`·`meta` 중심, 숫자 `tabular-nums` | "Finance=Comfortable 고정" 규칙을 깨지 않고 **영역 단위**로 확장. 예외 하나가 아니라 변형(variant)이라 §품질 기준 "예외보다 확장"에 부합 | 터치 44px 접근성 규칙과 충돌 가능 → `pointer: fine` + 키보드 포커스 영역은 44 이상 유지 등 조건 필요. 지원 조합 4개→5개(QA 항목 증가) | **추천 후보** |
| R2 제품 예외 | Finance 표만 `td` 높이 직접 지정 | 빠름 | 제품 예외 복사, Drift 검사 대상 밖, 다른 제품 재사용 불가 | 비추천 |
| R3 Compact 허용 | Finance도 Compact | 기존 토큰 재사용 | 전 영역이 Compact가 되어 Comfortable 철학 훼손 | 비추천 |

미결정 [결정 대기]: 행 높이 값(36은 후보), 모바일에서는 R1 해제(Comfortable 복귀) 여부, 차트 색 규칙, 숫자 정렬·단위 표기. 터치 최소 `size.touch-min 44`는 모바일에서 불변.

## 9. 기술 아키텍처 변경 필요 항목

| 구분 | 항목 | 근거 | 방향 결정 의존 |
|---|---|---|---|
| **필수** | M1. Theme 매핑 계약(§7) 문서+표를 Git 정본으로 | 계약 부재, RPL-454 선행 | 구조는 독립, `devai` 값은 의존 |
| **필수** | M2. RPL-454를 "제품 값↔정본 비교"로 재정의하고 **제품 세션 승인 경로** 확보 | 차단 사유 U1 | 독립 |
| **필수** | M3. Dev AI 브랜드·중립 정본 결정과 `brand.devai.*` 토큰 신설 | `brand.devai` 부재, `#3182f6`/`#216247` 이중 | **의존(Owner 방향)** |
| **필수** | M4. react-ui가 요구하는 Foundation 유틸리티를 패키지가 제공(`source.css` 확장 또는 토큰 CSS export) | Dev AI에서 Card 사용 불가 | 독립 |
| **필수** | M5. 버전 표기 정합(제품 헤더 v1.0.0 → 정본 v1.1.8) | 표기 Drift | 독립 |
| 선택 | S1. react-ui Button·Badge·Input 확장(사본 차이표 근거 후 1개씩) | 사본 4곳 | **의존**(스타일 확정 뒤) |
| 선택 | S2. `density.data`(§8 R1) | Finance 고밀도 | 부분 의존 |
| 선택 | S3. CODEOWNERS 또는 보호 규칙으로 react-ui 소유 강제 | 소유가 문서 합의뿐 | 독립 |
| 선택 | S4. Dev AI `.beta-landing` 덮어쓰기를 `[data-product]` Theme로 수렴 | 임시 브리지 | **의존** |
| 선택 | S5. 상태 레일·한쪽 테두리 정책(허용 범위·예외 문구)과 D1 검사 범위 | §5 시사점 | **의존** |
| 선택 | S6. 제품 대상 시각 스냅샷·접근성 CI | RPL-232 | 독립 |
| 과설계 | O1. shadcn 전체 일괄 설치, O2. Style Dictionary 선도입, O3. 새 Hook/Gate/플랫폼, O4. 미적 판단의 CI 강제, O5. 제품별 예외 컴포넌트 복사, O6. Dev AI V0.1(RPL-519) 범위 확대·지연, O7. 방향 미결 상태의 Foundation 토큰 변경·발효 | | |

**원칙:** 방향 결정 전에는 **구조(M1·M2·M4·M5)만** 진행 가능하고 **값(M3·S1·S4·S5)은 대기**한다. Dev AI V0.1(RPL-519, 코멘트 11663 기준 dev=53c744c, 기능 OFF)과 섞지 않는다.

## 10. 문서 배치 계획 — Confluence / Git / Jira

**배분 원칙(36470785 §10 재사용):** Confluence=기획·의도·시각 자료·결정 근거·Git 링크(복제 금지) / Git=승인된 계약·토큰·구현·검증 / Jira=범위·AC·의존성·상태.

| # | 문서 | Confluence | Git(승인 후) | 방향 의존 |
|---|---|---|---|---|
| 1 | Ranikun Labs 디자인 철학·품질 원칙 | **기존 보강** 51347457 §2.3·§8 + 42500098 §1 | `design-system docs/04-guidelines.md`(원칙 §1) 보강 제안 → PR | 일부(Apple·Toss 기준 문구는 방향 무관) |
| 2 | Visual Language 상세 | **신규 하위 페이지**(부모: 42500098 또는 새 "Design System" 허브) — 시각 비교 PNG·결정 근거 | `docs/02-foundation.md`·토큰 JSON | **결정 대기** |
| 3 | Experience Language 상세 | 신규 하위 페이지 | `docs/rules/ux-writing.md`, `docs/rules/*` | 일부(UX Writing은 방향 무관) |
| 4 | Product Brand Identity 공통 계약 | 신규 하위 페이지(템플릿) | `docs/` 신규 1파일(`brand-contract.md` 후보) + `tokens/brand.*` | 구조 독립, 값 대기 |
| 5 | Design Quality·Review Criteria | 42500098 §7 Pilot AC 보강 | `docs/06-qa-checklist.md`(44항목) 변경 제안 | 독립 |
| 6 | Dev AI Brand & Art Direction | 신규 하위 페이지 | `tokens/brand.devai.*`, `docs/` | **결정 대기** |
| 7 | Finance Brand & Art Direction | 53641259와 **연결**(중복 방지: UX는 거기, 브랜드는 신규) | `tokens/brand.finance.*`, `density.data` 제안 | §8 일부 대기 |
| 8 | Carelog Brand & Art Direction | 신규 하위 페이지, 정본은 `carelog-architecture contracts/carelog-brand-color.md`(4e777ac) 링크 | 변경 없음(RPL-468 반영 완료) | 레일 정책만 대기 |
| 9 | 통합 아키텍처 | 42500098 §4·§6 보강 | `design-system` 신규 ADR 1개 | 독립 |
| 10 | Foundation·Token·Theme 계약 | 요약만(링크) | **Git 단독**: §7 표 → `docs/` + `tokens/README.md` | 구조 독립 |
| 11 | 공통 React UI·Patterns | 요약만 | `packages/react-ui/README.md`, 패턴 문서 | S1 의존 |
| 12 | React Product Foundation | 42500098 §4 + RPF `docs/golden-path` 링크 | RPF `docs/conventions/theme-runtime-design.md` | 독립 |
| 13 | Design Skill·Validator·QA·CI | 요약 링크 | `oh-my-ai skills/design`, `design-system verification/`, 제품 CI | 독립 |
| 14 | 제품별 점진 적용 계획 | 요약 | Jira가 정본(AC·의존성). Git에는 두지 않음 | 순서만 재확인 |

신규 페이지는 **허브 1개 + 하위**(상위 페이지는 목표·링크만)로 한정하고, 중복을 막기 위해 42500098을 허브 후보로 먼저 검토한다(이미 디자인 시스템 전략 본체). 첨부(PNG·HTML)는 `createConfluenceAttachment`로 가능하지만 **업로드는 Owner 승인 후**. HTML은 Atlassian Artifacts 업로드 여부를 Owner에게 묻는 규칙이 있다.

## 11. Jira 재사용 매핑

| 키 | 역할 | 조치 제안 |
|---|---|---|
| RPL-148 | 정본 저장소·Foundation 등록(기능). 코드는 진행됐으나 Jira "할 일". 코멘트 9건에 이후 작업 이력 | 상태 정리 요청. **하위 Epic 불가.** Epic을 만든다면 상위 |
| RPL-165 | Carelog 공통 React UI 소비(부모 RPL-46) | Phase 4 첫 소비자. 완료 조건 일부 NOT_RUN |
| RPL-444 | Design Skill(부모 RPL-112) | 새 계약 반영 시 갱신 |
| RPL-454 | 값 차이 검사(차단: 제품 세션 승인) | 범위 재정의 + 제품 세션 승인 요청 |
| RPL-468 | Carelog Teal 정본 반영 | **완료.** 링크만 |
| RPL-507 | 디자인 게이트 PR CI | **완료.** 기준선 |
| RPL-519 | Dev AI V0.1 FE(부모 RPL-422) | **범위 확장 금지.** 링크만. 동의 화면 후속 N-R2-01(코멘트 11663) 유지 |
| 관련 | RPL-146 Finance 리디자인(기능, 부모 없음), RPL-232 접근성 CI(부모 RPL-230), RPL-453 장식 규칙(완료), RPL-438·439(완료) | 링크 |

계층 사실: RPL 계층 = Epic(1) > 기능·작업·스토리 등(0) > 하위 작업(−1). RPL-148·RPL-146은 부모 없는 기능. 계획은 36470785 §05(Design System 신규 Epic 후보, Feature 6개).

## 12. 신규 Jira 후보 — 티켓 요청 표 (**생성하지 않음**, 독립 완료 조건이 있는 것만)

| # | 제목(안) | 유형 | 완료 조건(독립) | 부모·연결 | 선행 | 방향 의존 |
|---|---|---|---|---|---|---|
| T1 | Design System Epic 신설 및 RPL-148·146 부모 지정 | Epic | Epic 존재, 기존 기능 2건 이상 Parent 지정, 완료 이슈 이동 없음 | 36470785 §05. **Create Governance 승인 필요**(RPL-148 코멘트 10873) | Owner 승인 | 없음 |
| T2 | Foundation↔shadcn Theme 매핑 계약 문서화 | 작업 | §7.2 표가 Git 정본에 병합, 독립 검수 1회, 값 변경 0 | RPL-148 | 없음 | 구조만 독립 |
| T3 | react-ui 소비 선행조건: Foundation 유틸리티 제공 방식 결정·구현 | 작업 | Dev AI 샘플에서 Card 렌더가 Carelog와 같은 토큰 클래스로 동작(코드 변경은 별도 승인) | RPL-165 | T2 | 독립 |
| T4 | RPL-454 재정의 + 제품 세션 승인 경로 | (기존 수정) | 코멘트/AC 수정 요청, 제품 세션 담당 지정 | RPL-454 | T2 | 독립 |
| T5 | Dev AI 브랜드 정본 결정 및 `brand.devai.*` 토큰 신설 | 작업 | Owner 결정 기록, 토큰 파일+대비 검사 통과 | RPL-148 relates. **RPL-519와 분리(V0.1 범위 밖)** | **디자인 방향 승인** | **의존** |
| T6 | Finance 고밀도 영역 밀도 규칙(R1) 결정 | Research | Owner 결정, 지원 조합·QA 항목 영향표 | RPL-146 relates | 방향 | 부분 의존 |
| T7 | 상태 레일·한쪽 테두리 정책 정리 | 작업 | Foundation 문구+D1 검사 범위 변경안, Carelog 계약 영향 확인 | RPL-148 | **방향 승인** | **의존** |
| T8 | react-ui Button 등 확장(사본 차이표 근거) | 작업 | 차이표 + 컴포넌트 1개 + 상태·접근성 테스트 | RPL-165 | T3, T5 | **의존** |

중복 점검: RPL-438·439·468·477·479·498·503·507은 완료 또는 범위 다름. 제품 값 비교는 RPL-454가 이미 보유(T4는 수정). 각 후보는 Owner 승인 전 생성 안 함.

## 13. 한계
- 읽기 전용: Jira·Confluence 쓰기 없음, 앱 렌더·테스트·CI 실행 없음(NOT_RUN).
- Confluence 부모 구조는 54427649만 확인. Epic 쿼리는 `issuetype = Epic`이 0건이어서(한국어 유형명 "에픽") 부모 필드로 Epic을 역추적했다. 전수 Epic 목록은 아니다.
- Dev AI 파랑이 화면에서 보이는지는 코드 근거 추정이다(렌더 NOT_RUN).
- Toss 계열이라는 판단은 hex 값 일치에 근거한 추정이며, 출처 문서는 확인하지 못했다.
