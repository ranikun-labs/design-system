# Responsive Content Layout — 반응형 글 배치 계약 (설계 초안)

> **상태: 설계 초안(제안·후보).** 정본(`docs/01~10`, `docs/rules/`, `tokens/`, `packages/`)을 바꾸지 않는다. 구현·병합·게시·제품 적용 아님.
> 작성일 2026-12-21. 상위 문서: `content-system.md` §8(이 문서로 이전됨), `owner-decisions.md`.
> 근거 표기: **[실제]** 저장소·브라우저에서 읽은 값 · **[측정]** `responsive/RESULTS.md`의 실측 · **[후보]** 실측 확정 전 수치 · **UNKNOWN / NOT_RUN** 확인 못함·실행 안 함.
> 모든 수치는 후보다. 확정 근거는 실제 렌더 측정뿐이다. 측정 범위는 시스템 한국어 대체 글꼴(번들 Pretendard)·Chromium 한 엔진이며, 실기기·Safari·Firefox·사용자 설정 확대는 NOT_RUN이다.

---

## 0. 30초 요약

- **해결할 문제**: 화면 폭이 320~1440으로 달라지면 같은 제목이 마지막 줄에 글자 한두 개만 남거나(고립), 한국어 어절 중간에서 끊기고(음절 분할), 긴 문장이 말줄임으로 잘린다. 지금 react-ui 전 컴포넌트는 `overflow-wrap: anywhere`로 "어디서든 끊기"를 쓴다([실제], r2 인벤토리). 어절 보존과 충돌한다.
- **결정(추천 1개)**: 제목·본문은 `word-break: keep-all` + `overflow-wrap: break-word`, 동적 값(URL·식별자·사용자 입력)만 `overflow-wrap: anywhere`. 제목에 `text-wrap: balance`, 본문에 `text-wrap: pretty`. 말줄임은 시스템 문구에 쓰지 않는다.
  - 버리는 것: 한 줄에 다 들어가게 하려고 글자를 줄이는 방식(폰트 축소)과 "줄 수 완벽 제어".
  - 숨은 비용: `balance`/`pretty`는 Firefox·구형 iOS에서 무시된다(§5). CSS만으로 고립을 막을 수 없으므로 **카피 수정이 1순위**다.
- **Before/After 측정 요약**: `responsive/RESULTS.md` 참조. 자동 측정은 "마지막 줄 2자 이하", "가로 넘침", "말줄임 사용"만 판정한다. 의미 단위·균형·강조는 사람이 본다.
- **지금 가능 / 이번 변경 / 아직 안 되는 것**
  - 지금 가능: 시안 HTML에서 Before/After 비교, 자동 측정 재실행(`measure.js`).
  - 이번 변경: 이 문서와 시안·측정 스크립트(내부 초안 브랜치).
  - 아직 안 됨: react-ui 유틸 추가·`wrap-anywhere` 교체(릴리즈 Gate), 제품 문구 수정, 실기기·Safari·Firefox 측정, Design Skill 모듈 실제 등록.

---

## 1. 10개 전략 [제안]

| # | 전략 | 한 줄 규칙 | 적용 층 | 상태 |
|---|---|---|---|---|
| S1 | Semantic Line Break(의미 단위 줄바꿈) | 줄은 어절·구 단위로 끊긴다. 조사·어미는 앞 어절에 붙는다. 의미 묶음 span은 flex/grid 컨테이너의 직계 자식으로 두지 않는다(텍스트 전용 래퍼 안에 둔다, 5차 Finance 결함) | 카피 + keep-all + 마크업 | [제안] |
| S2 | Balanced Wrapping(균형 줄바꿈) | 2~3줄 제목은 줄 길이를 고르게 한다 | `text-wrap: balance`(제목) | [제안] |
| S3 | Orphan Prevention(고립 방지) | 마지막 줄 1~2자(한국어)·1단어(영어)를 만들지 않는다 | 1순위 카피, 2순위 `pretty`, 3순위 nbsp(제목 한정) | [제안] |
| S4 | Responsive Copy(폭별 문구) | 기본은 단일 문구. 실측으로 안 풀릴 때만 `<key>.short` 형제 키 1개(제품 소유) | 제품 i18n | [제안, 제품 결정] |
| S5 | Fluid Typography(유동 크기) | Hero·Display 역할만 `clamp()` 후보. 본문·버튼·라벨은 고정 | 토큰 | [후보, UNKNOWN 지원] |
| S6 | Text Budget(글자·줄 예산) | 패턴별 권장 글자 수·최대 줄 수. 경고 기준이지 판정 기준이 아니다 | 계약 문서 | [제안] |
| S7 | Content Width(글 열 폭) | 읽기 폭 상한 720. 320~430은 콘텐츠 폭 전체 | 레이아웃 토큰 | [기존 계약 R4 재사용] |
| S8 | Emphasis(강조) | 한 문장에 강조 1곳. 굵기 또는 색 중 하나. 문장 앞쪽 | 카피·Typography | [제안] |
| S9 | Locale-aware(로케일 인식) | `lang`을 화면 언어와 맞춘다. 영어는 단어 경계, 한국어는 어절 경계 | 마크업·CSS | [제안] |
| S10 | Visual Text QA(시각 텍스트 검수) | 7개 폭 렌더 + 자동 검사 + 사람 시각 검수를 분리 | 검증 | [제안] |

### 1.1 S3 고립 방지 — 해결 순서
1. **카피 수정**(1순위): 두 어절이 한 줄에 남지 않도록 문장을 줄이거나 어절 수를 조정한다. 측정으로 확인.
2. **`text-wrap: pretty`**(2순위, 본문·긴 제목): 마지막 줄을 조정한다. Chromium 117+·Safari 26+만 효과가 있고 Firefox는 무시한다.
3. **nbsp(U+00A0)**(3순위, 제목 한정·문구 단계에서만): 마지막 두 어절 사이에 넣는다. DOM 텍스트를 바꾸므로 검색·복사에 영향이 있다. 본문·버튼·동적 값에는 쓰지 않는다.
   - **한계(측정 확인)**: nbsp로 묶은 두 어절이 한 줄에 못 들어가면 브라우저가 그 자리에서 끊는다. 200% 확대(320)에서 "유지하기로 했어요"가 묶이지 않고 "했어요"만 남았다(RESULTS.md §2). nbsp는 짧은 구에만 유효하다.
- 금지: `<br>` 강제 줄바꿈 남용(번역·폭 변화에 취약), 글자 간격(`letter-spacing`) 조정으로 줄 수 맞추기(WCAG 1.4.12 위반 소지).

---

## 2. 구현 수단 책임 분리 [제안]

| 층 | 책임 | 하지 않는 것 |
|---|---|---|
| Typography Token(L1/L2) | 역할별 크기·행간·굵기·자간. Hero/Display 역할만 fluid 후보 `clamp(<rem 최소>, <rem+vw>, <rem 최대>)`. 최소는 rem(200% 확대 보장, WCAG F94 회피) | 본문·버튼·라벨 fluid 금지 |
| CSS Utility(react-ui theme-bridge `@utility`) | `text-title`: `word-break: keep-all; overflow-wrap: break-word; text-wrap: balance` / `text-prose`: `keep-all; overflow-wrap: break-word; text-wrap: pretty` / `text-dynamic`: `overflow-wrap: anywhere`(동적 값 슬롯만) | 말줄임·고정 높이 유틸 제공 안 함 |
| Content Contract(문서) | 패턴별 Text Budget·줄 수·정렬·여백·강조·초과 시 우선순위 | 실제 문구 |
| 공통 컴포넌트(react-ui) | StateView/StatusNotice/Dialog 제목·설명에 위 유틸 적용. 한국어 접근 문자열은 prop화(`string-a11y-fixes.md` S-1) | 제품 문구 하드코딩 |
| Design Skill 모듈 | `references/copywriting.md`(+ 반응형 텍스트 검수 절차)를 기존 Skill에 모듈로 추가. §8 절차 | 독립 Skill 신설, 규칙 발명 |
| 제품 | 실제 문구, ko/en, `.short` 변형(필요 시), 폭 분기 | DS 규칙 변경 |
| 자동 검사 | 가로 넘침, 제목 마지막 줄 ≤2자(한국어)/1단어(영어), 말줄임·line-clamp 사용 여부, 최소 글자 크기, 320·200% reflow | 의미 단위·강조·자연스러움 판정 |
| 시각 검수(사람) | 의미 단위 줄바꿈, 균형감, 강조 위치, CTA 자연스러움, 브랜드 톤 | — |

### 2.1 keep-all vs wrap-anywhere 충돌 해결 [제안]
- **현재 실제**: `preview/ds.css:7–9`의 `.ds` 루트는 `word-break: keep-all; overflow-wrap: anywhere`. react-ui 여러 컴포넌트는 `wrap-anywhere`(badge, dialog 제목·설명, input, state-view, status-notice 등, [실제 r2 인벤토리]). 그래서 한국어 어절이 끊기고 min-content가 과도하게 줄어든다.
- **추천**: 제목·본문은 `keep-all + overflow-wrap: break-word`. `anywhere`는 동적 값 슬롯(URL·식별자·사용자 입력·계좌·주소 같은 공백 없는 값)에만 쓴다.
- **근거**: `break-word`는 min-content가 가장 긴 단어 폭을 유지해 어절 보존과 넘침 방지를 둘 다 한다. `anywhere`는 음절 단위 분할을 허용한다([r1 §2], MDN overflow-wrap 설명).
- **버리는 것**: 공백 없는 긴 영문을 모든 칸에서 자동 분할하던 안전장치. 대신 동적 슬롯에는 `text-dynamic`을 명시해 되돌린다.
- **숨은 비용**: react-ui 기본값이 바뀌므로 소비 제품의 줄 수·높이가 바뀐다. **react-ui 변경은 기존 릴리즈 Gate**(코드·게시 별도 승인). 제품 Writer가 측정으로 확인해야 한다.

### 2.2 브라우저 범위와 fallback [r1 근거]

| 기능 | 지원(출처: caniuse 페이지, MDN, WebKit 글; 2026-12-21 조회 기준) | 미지원 시 | 판단 |
|---|---|---|---|
| `text-wrap: balance` | Chrome/Edge 114, Firefox 121, Safari 17.5, iOS Safari 17.5 | 무시 → 일반 줄바꿈 | 레이아웃 안 깨짐 |
| `text-wrap: pretty` | Chrome/Edge 117, Safari·iOS Safari 26.0. **Firefox 미지원** | 무시 | 엔진별 품질 차이 생김 |
| balance 줄 수 제한 | MDN: Chromium 6줄, Firefox 10줄 이하만 적용 / WebKit 글: Chromium 4줄. **두 출처 충돌** | — | 제목은 3줄 이하로 설계하면 어느 쪽이든 무관. 실제 엔진별 측정 필요(NOT_RUN) |
| `word-break: keep-all` | MDN: CJK에서 어절 단위 줄바꿈 의미. 한국어 어절 보존 동작은 MDN 본문에 명시 없음 | — | **추론**. 측정으로 확인(§6) |
| `overflow-wrap: break-word` / `anywhere` | Baseline widely available(2018-10 이후) | — | 사용 가능 |
| `clamp()` | **UNKNOWN**(MDN 조회 실패) | 폴백 px 선언 선행 | 폴백 필수 |
| 컨테이너 쿼리 단위 `cqi` | **UNKNOWN** | 뷰포트 기준 fallback 필수 | 카드·사이드 패널 후보만 |
| Capacitor 8 WebView | iOS 15 / Android API 24는 **2차 출처 가정값**. WKWebView·System WebView 최소 버전 **UNKNOWN** | — | iOS 15~16 WKWebView는 balance·pretty를 무시할 가능성이 높다는 추론 → fallback이 정상 동작해야 한다 |
| `hyphens: auto` | Baseline widely available(2023-09). `lang` 필요 | 하이픈 없이 공백 기준 | 한국어 본문에는 쓰지 않음(한국어 사전 의존) |

- **원칙**: 모든 개선 CSS는 "무시돼도 레이아웃이 깨지지 않는다"를 전제한다. 고립 방지를 CSS에만 의존하지 않는다.
- **fallback 확인 방법**: `text-wrap` 없이 같은 문구를 렌더한 Before 열이 곧 fallback 결과다. 시안의 Before가 이 역할을 한다.

---

## 3. 패턴별 계약 [후보]

### 3.1 공통 폭 정의
- 검증 폭: **320 / 360 / 390 / 430 / 768 / 1024 / 1440** (CSS px). 정본 QA 375·1440(R5)과 draft 360·768·1280은 이 목록으로 통일한다. 정본 문서 변경은 Owner Gate.
- 실제 콘텐츠 폭(gutter 16 기준 — 모바일, 768 이상은 gutter 24):

| 뷰포트 | gutter | 콘텐츠 폭 | 비고 |
|---|---|---|---|
| 320 | 16 | **288** | 최소 폭. WCAG 1.4.10 기준 |
| 360 | 16 | **328** | 스트레스 폭 |
| 390 | 16 | **358** | 기준 기기 폭 |
| 430 | 16 | **398** | 큰 폰 |
| 768 | 24 | **720** | 글 열 상한 720(R4) |
| 1024 | 24 | **720** | 글 열 상한. 바깥 최대 1024(`max-w-5xl`) |
| 1440 | 24 | **720** | 글 열 상한 |

- 근거: gutter 16 `--layout-page-gutter`([실제] `preview/tokens.css`). 768 이상 24는 [후보]. 720 상한은 `responsive-layout.md` R4([실제]). 실제 제품 패딩은 Carelog 20/32(인증 화면 `px-5 sm:px-8`, [실제 r2]) → 제품 값으로 바뀌면 폭이 줄어든다. **제품 CSS에서 재확인 필요**.
- 측정 시안은 720 글 열을 고정 콘텐츠 폭으로 쓴다(`responsive/index.html`).

### 3.2 타이포 역할(기존 `type-*` 재사용) [실제 토큰 값]

| 역할 | comfortable 크기/행간 | 굵기 | 자간 | compact 크기/행간 | 쓰는 패턴 |
|---|---|---|---|---|---|
| page-title | 24/32 | 700 | -0.48px | 22/30 | Page Title, Hero(폴백) |
| section-title | 18/26 | 700 | -0.18px | 18/26 | Section Title, Dialog 제목. Error·Empty 제목은 현재 react-ui 값 content-title(16/24 w600)이며 section-title 적용은 [제안] |
| content-title | 16/24 | 600 | 0 | 15/22 | Card 제목, Notice 제목 |
| body | 15/24 | 400 | 0 | 14/21 | Dialog 본문, Empty·Error 설명, CTA 라벨 기준 |
| supporting | 14/20 | 400 | 0 | 13/19 | Card 설명, Notice 본문 |
| label | 13/18 | 600 | 0 | 12/17 | 보조 라벨, 상태 라벨 |

- 역할 토큰은 `preview/tokens.css`의 `--type-*-size/line/weight/tracking`과 같은 값이다([실제]). react-ui `@utility type-*`(theme-bridge)도 같은 변수를 읽는다(r2).
- **Hero·Display 역할은 토큰에 없다** [신규 제안]. 이번 시안은 page-title 역할을 폴백으로 쓰고, fluid 후보는 §3.3에 둔다.

### 3.3 Hero fluid 후보 [후보, UNKNOWN 지원]
- 제안: `font-size: clamp(1.5rem, 1.1rem + 2vw, 2.25rem)` → 24px(최소, 320 근처)에서 36px(최대, 약 920px 이상) 사이 선형 증가. 최소를 rem으로 두어 200% 텍스트 확대에서도 최소값이 같이 커진다.
- 폴백: `font-size: 24px;` 선행 선언 → `clamp()` 미지원 엔진은 24px 고정.
- 상태: **clamp 브라우저 지원 UNKNOWN**. 본문·버튼·라벨에는 쓰지 않는다. 적용 전 시안에서 320/1440 측정 필요(시안은 Hero Before/After에서 px 고정 대비 fluid를 보여주지 않는다. NOT_RUN).

### 3.4 패턴 표 A — 역할·정렬·간격 [후보]

| 패턴 | Typography Role | 정렬 | 제목–설명 여백 | 강조 |
|---|---|---|---|---|
| Hero | page-title 폴백 / Hero fluid 후보 | 시작 정렬(§4 기준, 중앙 정렬 없음) | 제목→설명 12px(`--layout-title-gap` comfortable) | 제목 한 곳 또는 키워드 1개(굵기 또는 색 중 하나) |
| Banner | section-title(제목) + supporting(설명) | 시작 정렬, 아이콘 있으면 왼쪽 | 8px | 강조 0~1곳 |
| Page Title | page-title (`h1`) | 시작 정렬 | 제목→부제 8px, 제목→첫 섹션 40px(`--layout-section-gap`) | 없음(제목 자체가 강조) |
| Section Title | section-title (`h2`) | 시작 정렬 | 제목→내용 12px | 없음 |
| Card | content-title(제목) + supporting(설명) | 시작 정렬 | 제목→설명 4~8px [후보] | 제목 1개 |
| CTA | 버튼 라벨(react-ui Button md = body 굵기 600, 현재 `h-(--layout-control-height)` 고정 높이) | 버튼 안 가운데(버튼 라벨 기준, 문단 정렬 아님) | 제목/설명과 CTA 사이 16~24px | 주 CTA 1개(solid), 보조는 ghost |
| Dialog | section-title(제목) + body(설명) | 시작 정렬 | 제목→설명 8px, 설명→버튼 24px | 파괴적 행동은 색으로만 구분하지 않고 문구로 |
| Empty | 현재 content-title(제목, react-ui 값) / [제안] section-title + body(설명) | 시작 정렬 | 제목→설명 8px, 설명→행동 16px | 첫 행동 1개 |
| Error | 현재 content-title(제목, react-ui 값) / [제안] section-title + body(설명) | 시작 정렬 | 제목→설명 8px, 설명→다시 시도 16px | 다시 시도 1개 |
| Notice(+) | content-title(제목, 선택) + supporting(본문) | 시작 정렬, 아이콘 왼쪽 | 4px | 아이콘+문구(색만으로 상태 금지) |

- 주의: **react-ui Button md는 고정 높이**다(origin/main `button.tsx:21`, `h-(--layout-control-height)`). 2줄 라벨은 높이를 넘는다. 시안 CTA Before는 이 고정 높이(`height: var(--layout-control-height, 48px)`)를 재현하며, 200%에서 세로 넘침 8건으로 측정됐다(RESULTS.md §2). **재현 차이**: 실제 react-ui Button은 `break-keep`(`button.tsx:52`)을 쓰므로, 시안 Before의 줄바꿈 방식(wrap-anywhere)은 실제와 다르다. 높이 재현만 실제와 같다. CTA 라벨은 1줄 전제 + 긴 라벨 금지(글자 예산)이며, 높이 자동 전환은 react-ui 릴리즈 Gate다.

### 3.5 패턴 표 B — 글자·줄 예산과 1→2줄 전환 [후보, 측정 전]

권장값은 경고 기준이다. 판정은 §6 측정 결과로 한다. "한 줄 글자 수"는 Pretendard 15px 기준 1em≈15px, 한글 1글자≈1em 가정[추정]이다.

| 패턴 | 모바일(≤430, 콘텐츠 288~398) | 태블릿(768, 720) | 웹(1024·1440, 720 글 열) | 허용 예외 | 1→2줄 전환 기준 |
|---|---|---|---|---|---|
| Hero | 제목 ≤24자, 2~3줄 / 설명 ≤80자, 3~4줄 | 제목 ≤32자, 2줄 / 설명 ≤100자, 3줄 | 제목 ≤36자, 2줄 / 설명 ≤120자, 3줄 | 브랜드·제품명(고유명사) 길이 예외 | 제목이 한 줄 폭 초과 시 2줄. 2줄 끝 2자 이하면 카피 수정 |
| Banner | 제목 ≤20자, 1~2줄 / 설명 ≤60자, 2줄 | 제목 ≤30자, 1줄 / 설명 ≤90자, 2줄 | 동일 | 링크 텍스트 예외 | 설명이 2줄 넘으면 설명을 줄이거나 행동 링크로 이동 |
| Page Title | ≤20자, 2줄 이하 | ≤30자, 1~2줄 | ≤36자, 1~2줄 | 제품명 예외 | 1줄 폭(예: 288px에서 한글 약 12~14자, [추정]) 초과 시 2줄. 2줄 마지막 줄 3자 이하면 카피 수정 |
| Section Title | ≤18자, 1~2줄 | ≤24자, 1줄 | ≤28자, 1줄 | 없음 | 1줄 초과 시 2줄 허용. 3줄 금지 |
| Card(제목) | ≤16자, 2줄 이하 | ≤20자, 1~2줄 | 동일 | 고유명사 예외 | 2줄 초과 금지(말줄임 대신 카피 축약) |
| Card(설명) | ≤60자, 3줄 이하 | ≤80자, 3줄 | 동일 | — | 3줄 초과 → 카피 축약(상세에서 전체) |
| CTA(주 행동, ko) | ≤8자, 1줄 | ≤8자, 1줄 | ≤10자, 1줄 | 비활성형 "· 준비 중" 보조 문구만 ≤14자 2줄 허용([추정], §6 렌더로 판정) | 1줄 초과 금지(고정 높이 때문에 §3.4 주의) |
| CTA(주 행동, en) | ≤18자, 1줄 | ≤22자, 1줄 | ≤22자, 1줄 | 긴 라벨 2줄은 react-ui Button 높이 자동 전환(react-ui 릴리즈 Gate) 후에만 허용. 그 전에는 1줄 전제(§3.4). 고정 높이 금지 | 2줄 초과 금지 |
| Dialog(제목) | ≤20자, 1~2줄 | ≤24자, 1줄 | 동일 | — | 2줄 허용, 3줄 금지 |
| Dialog(본문) | ≤60자, 4줄 이하 | ≤90자, 3줄 | 동일 | **보안·권한·동의 정보는 길이 예외(삭제 금지, §5)** | 4줄 넘으면 본문 정보 재배치(목록화) |
| Empty(제목) | ≤16자, 1~2줄(정본 §2) | ≤24자, 1줄 | 동일 | — | 2줄 허용 |
| Empty(설명) | ≤30자, 2줄(정본 §2) | ≤60자, 2줄 | 동일 | 첫 행동 문장 예외 | 3줄 초과 → 축약 |
| Error(제목) | ≤20자, 1~2줄 | ≤24자, 1줄 | 동일 | — | 2줄 허용 |
| Error(설명) | ≤40자, 3줄(불러오기 실패 ≤30자, 정본 §2) | ≤80자, 2~3줄 | 동일 | 다음 행동 문장 예외(삭제 금지) | 3줄 초과 금지 |
| Notice(본문) | ≤60자, 3줄 | ≤90자, 2~3줄 | 동일 | 보안 경고 예외(§5) | 3줄 초과 → 상세 링크 |

- 근거 상한: `docs/rules/ux-writing.md` §2(375·15px 기준)가 **정본**이다. 모바일 열(288~398, 375 포함)은 정본 값과 같게 맞췄다(2026-12-21 Owner 결정: 정본 유지). 768 이상 열의 확장 값만 후보다. 정본 반영은 Owner Gate다. 글자 수 상한은 모든 화면·언어에 기계적으로 적용하지 않는다. 영어와 동적 문자열은 렌더 판정으로 본다. 실측 근거로 정본 개선이 필요하면 근거와 변경안을 따로 제시한다. 측정값은 이 결정으로 바뀌지 않았다.
- 영어: 권장 글자 수를 두지 않는다. 한국어보다 **폭·줄 수**로 판정한다. 영어 확장률은 한국어 대비 +40~100%를 가정[추정]하고 §6 측정 항목에 넣는다.

---

### 3.6 옛 content-system §8.2 슬롯 정책 이전분 [제안 — 추정값, 실제 렌더 판정]

이전 전 `content-system.md` §8.2(커밋 70e61f8 기준)의 행을 이 계약으로 옮겼다. 글자 수는 경고 기준이고 통과 판정은 §6 렌더로 한다.

| 슬롯 | 언어 | 권장(경고) | 줄바꿈 | 말줄임 | 전체 표시 필수 |
|---|---|---|---|---|---|
| title(h1) 영어 | en | 360 ≤36자 3줄 / 768 ≤50자 2줄 / 1024+ ≤60자 2줄 | 허용 | 금지 | 예 |
| lead | ko | 360 ≤60자 4줄 / 768 ≤90자 3줄 | 허용 | 금지 | 예 |
| lead | en | 360 ≤120자 4줄 / 768 ≤170자 | 허용 | 금지 | 예 |
| status | ko | "현재 상태/다음 행동" 각 ≤30자(360), ≤40자(768 이상), 2줄 | 허용 | 금지 | 예(실제 상태를 가리면 안 됨) |
| status | en | 각 ≤60자(360), ≤80자(768 이상) | 허용 | 금지 | 예 |
| field.label | ko/en | ≤12자 / ≤24자 | 허용(위쪽 배치, 1~2줄) | 금지 | 예 |
| field.error / notice | ko | 제목 20자 + 설명 30~40자(`ux-writing` §2) | 허용 | 금지 | 예. 보안·권한·동의·오류 정보는 삭제·말줄임 금지 |
| meta(날짜) | ko | `date-display.md` 형식 고정 | **날짜 중간 줄바꿈 금지**(`nowrap`) | 금지 | 예 |
| 숫자 + 단위 | any | — | **값과 단위 사이 줄바꿈 금지**(`nowrap` 또는 nbsp) | — | 예 |
| 코드·주소(서버 주소 등) | any | — | 별도 code 블록, 줄바꿈 허용 | — | 값이 있을 때만 복사 버튼 |
| dynamic: 요청 앱 이름 | any | 임의 | 허용(`overflow-wrap: anywhere`) | 금지(무엇을 허용하는지 보여야 함) | 예 |
| dynamic: 허용·미허용 권한 목록(OAuth) | any | 임의 | 허용 | 금지, 전체 표시 | 예 |
| dynamic: 목록 행의 연결 이름(보조 줄) | any | 1줄 | 금지 | 허용(끝 말줄임 + 상세·접근 이름에 전체) | 상세에서 전체 |
| table.cell | any | — | 허용 | 식별 값만 허용 | 상태 값은 예 |
| notice: 보안 경고 / consent: 필수 동의 | ko/en | notice 정책과 같음 | 허용 | 금지, 전체 표시 | 예 |

## 4. 강조·정렬·Locale 규칙 [제안]

- **강조(S8)**: 한 문장에 1곳. 굵기(600~700) 또는 색(`--color-text-strong`) 중 하나. 문장 앞쪽 어절에 둔다. 문장 중간 강조는 읽기 흐름을 끊는다. 강조는 장식이 아니라 상태·행동 신호에만 쓴다.
- **정렬**: 시작 정렬로 통일한다(Hero 포함, Empty 포함). 가운데 정렬은 쓰지 않는다. 버튼 안 라벨만 가운데. 긴 문단은 가운데 정렬 금지(줄 시작 위치가 흔들려 읽기 어렵다).
- **Locale(S9)**: `<html lang>`을 화면 언어와 맞춘다(Finance `I18nContext.test.tsx:55-67` 선례, [실제 r2]). 영어는 단어 경계, 한국어는 어절 경계. 영어 제목에 nbsp는 쓰지 않는다(마지막 두 단어 고립 방지는 `text-wrap: balance`와 카피 수정으로).

---

> **측정으로 드러난 미해결 항목(After에도 남음)**: 200%(320 폭)에서 Dialog 행동 버튼 2개를 가로로 두면 각 버튼이 약 100px이 되어 가로 넘침이 난다(RESULTS.md §2). **계약 보강 후보: 행동 버튼은 폭이 좁거나 확대 시 세로로 쌓는다**(추천 1개). 영어 제목의 마지막 1단어 고립(S-10)과 Dialog 영어 제목에서 문장부호 "?"만 줄 머리에 남는 고립(S-12)도 200%에서 남는다. 이 항목(S-9·S-10·S-12)은 `string-a11y-fixes.md`의 개선 항목으로 올렸다.

## 5. 초과 시 우선순위와 금지 [정본 owner 지정 + 제안]

### 5.1 우선순위 (Owner 지정 순서 그대로)
1. **카피 의미·길이** — 문장을 줄인다(의미를 지키는 범위에서).
2. **가용 폭·레이아웃** — 열 배치, 여백, 콘텐츠 폭 한도 안에서 재배치.
3. **의미 단위 줄바꿈·균형** — S1·S2 (keep-all, balance, pretty).
4. **허용 토큰 범위 조정** — 역할 토큰의 허용된 값 범위 안에서만(예: 제목 1단계 축소 — 역할 표의 compact 값).
5. **반응형 String Variant** — `<key>.short` 형제 키 1개(제품 소유, 최대 1변형).
6. **실제 렌더 검수** — 7개 폭·200% 확인, 사람이 최종 판정.

### 5.2 금지
- 무조건 폰트 축소(본문·버튼·라벨 포함) — 가독성과 WCAG 1.4.4 위반 소지.
- 말줄임(`text-overflow: ellipsis`, `line-clamp`) — **시스템이 쓴 문구·제목·설명·CTA에 금지**. 허용: 사용자·서버가 만든 **목록 행의 보조 식별 값**(§3.6 "동적 값" 행과 같다). 말줄임 값은 전체 텍스트를 접근 가능한 이름이나 상세에 둔다.
- 고정 높이(`height` 고정 값 + 글 포함) — 200% 확대·번역에서 잘린다(WCAG 1.4.4 F69 실패 유형, [r1 §3]). `min-height`만 허용.
- `<br>` 강제 줄바꿈 남용(번역·폭 변화에 취약). 한 패턴에 1곳 정도의 의도된 줄바꿈만 허용.
- 자간·단어 간격으로 줄 수 맞추기(WCAG 1.4.12 F104 소지).
- **보안·법적 고지·동의·오류 문구는 길이 때문에 의미를 삭제하지 않는다**(§3.5 예외 칸, `content/content-system.md` §8의 "길이 상한과 필수 정보" 원칙). 줄 수가 늘어도 레이아웃으로 수용한다.

---

## 6. 자동 검사와 사람 검사 분리 [제안]

### 6.1 자동 검사(차단 후보 A / 경고 B)

| 항목 | 기준(후보) | 구분 |
|---|---|---|
| 가로 넘침 | 요소 `scrollWidth > clientWidth + 1`, 페이지 `scrollWidth > viewport` 0건 | A(차단 후보) |
| 제목 마지막 줄 고립 | 한국어 ≤2자, 영어 1단어 — 제목 계열(Hero·Page·Section·Card 제목·Dialog 제목) | A 후보, 측정으로 오탐률 확인 후 승격(CT5) |
| 말줄임·line-clamp 사용 | 시스템 문구 요소에서 0건(동적 목록 행 예외 목록) | A 후보 |
| 320 reflow | 320 폭 가로 스크롤 0 | A |
| 200% 텍스트 확대 | 같은 항목을 텍스트 2배에서 재검사(§6.3 방법) | A(측정 방법 확정 후) |
| 최소 글자 크기 | 본문 ≥14px, 보조 ≥12px(라벨) — 기존 토큰 최소값 | A |
| 긴 문장 줄 수 초과 | 패턴 예산 초과 | B(경고) |
| 한국어 2줄 이상 중 마지막 줄 3자 이하 | 본문·설명 | B(경고) |
| 영어 +40~100% 초과 | 번역 전 pseudo 값 | B |

### 6.2 사람 검사(시각 검수, NOT_RUN by AI)
- 의미 단위로 끊겼는가(조사·어미가 다음 줄 맨 앞에 오지 않는가).
- 줄 길이 균형이 자연스러운가(제목 2줄의 시각적 무게).
- 강조 위치가 문장 앞쪽인가, 강조가 한 곳인가.
- CTA 라벨이 동사이고 자연스러운가(U3, `ux-writing` §1).
- 보안·동의 문구가 잘리지 않고 전부 읽히는가.
- 브랜드 톤과 Voice 일관성(content-system §4).

### 6.3 측정 방법 [실측에 쓴 방법]
- 엔진: Playwright Chromium(사전 설치 버전, `responsive/measure.js`). 한 번 실행.
- 폭: 320/360/390/430/768/1024/1440. 200%: 320 폭에서 **텍스트 전용 확대**로 시뮬레이션 — 모든 텍스트 요소의 computed `font-size`와 `line-height`를 2배로 인라인 적용(px 고정 토큰 대응). 이것은 브라우저 확대(zoom, 레이아웃 폭 변화)와 다르다. 실제 사용자 설정 확대는 NOT_RUN.
- 줄 수·마지막 줄: 문자 단위 `Range.getClientRects()`로 줄 top을 묶어 계산.
- 스크린샷: 320·768·1440 full page(dsf 2), 나머지 폭 dsf 1, 200%는 320 dsf 1.

---

## 7. 구현 계층 정리 — 제품 Writer와 react-ui 책임 [제안]

| 항목 | react-ui(DS, 릴리즈 Gate) | 제품(제품 Writer) | 검증 |
|---|---|---|---|
| `text-title`·`text-prose`·`text-dynamic` 유틸 | theme-bridge `@utility` 추가 | 적용 | 측정 시안과 같은 렌더 |
| `wrap-anywhere` 기본값 | 제목·본문에서 제거, 동적 슬롯만 유지 | 영향 확인 | 줄 수 Before/After |
| 말줄임 | 금지 원칙 문서화 | 제목 `truncate` 제거(`string-a11y-fixes.md` S-7) | 자동 검사 A |
| 한국어 접근 문자열 | `statusLabel` prop, 기본값 유지 | 제품 문구 주입 | 제품 en 화면에서 확인 |
| Hero fluid | 토큰 추가 전 미적용 | 채택 여부 결정 | 320/1440 실측 |
| `.short` 변형 | — | 필요 시 1개 | 키 테스트 |
| 폭 분기 | — | 제품 레이아웃 | 7폭 |

### 7.1 적용 순서의 이유, 중단·롤백 조건, 숨은 비용 [제안]

- **순서의 이유**: react-ui는 제품 적용보다 먼저 와야 제품이 같은 유틸을 쓴다. 단, 게시 승인은 별도다.
- **중단**: 측정에서 Before보다 고립이 늘면 해당 패턴 적용을 멈춘다.
- **롤백**: react-ui 변경으로 소비 제품 높이가 바뀌면 그 제품은 이전 버전 유지(PR 단위 롤백).
- **숨은 비용**: 폭 통일(320~1440 7폭)은 측정 시간이 늘어난다. 자동 측정 1회는 수 초지만 사람 시각 검수가 병목이다.
- **숨은 비용**: 줄바꿈 계약은 번역 확장률에 따라 다시 측정해야 한다.

---

## 8. Copywriting 절차 — Design Skill 모듈 [문서 전용, 등록 안 함]

> 이 절은 **문서 절차만** 쓴다. oh-my-ai의 Skill 파일은 수정하지 않는다. 적용하려면 Design Skill에 `references/copywriting.md`를 추가하는 별도 PR이 필요하다(oh-my-ai 쪽 Owner 승인·게이트 경로). 독립 Skill은 만들지 않는다(main-design-brief §2).

AI(또는 작성자)가 화면 문구를 만들거나 고칠 때 따르는 순서:

1. **정본 읽기**: `docs/rules/ux-writing.md`(§1 말투·§2 상한·§3 금지어), `responsive-content-layout.md`(이 문서 §3·§5), `content-system.md` §7(슬롯), 제품 정책(`docs/product-policy.md` 류 — 제품 정본이 이긴다).
2. **패턴 확인**: Hero·Banner·Page Title·Section Title·Card·CTA·Dialog·Empty·Error·Notice 중 하나를 고른다.
3. **예산 확인**: §3.5의 폭별 글자·줄 수를 먼저 적는다(경고 기준).
4. **초안 작성**: 목적 → 행동 → 상태 순. 한 문장 한 생각. 말투는 해요체. 금지어 확인.
5. **의미 단위 줄바꿈 점검**: 어절 경계에 끊길 자리를 표시(사람 검수 항목에 넘긴다). 조사·어미가 줄 머리에 오지 않는지 확인.
6. **7폭 렌더**: `responsive/measure.js`를 그 화면에 적용하거나 같은 기준으로 320·360·390·430·768·1024·1440에서 본다. 320 200%도 본다.
7. **자동 검사 결과 확인**: 가로 넘침, 제목 마지막 줄, 말줄임 사용, 최소 글자 크기.
8. **사람 시각 검수 항목 남기기**: §6.2 항목을 체크리스트로 PR 본문에 넣는다.
9. **판정 기록**: "자동 PASS"와 "콘텐츠 품질 PASS(사람)"를 두 줄로 나눠 적는다. 자동 PASS만으로 품질 PASS라고 쓰지 않는다.
10. **구분 표기**: 측정하지 않은 항목은 NOT_RUN, 확인 못 한 값은 UNKNOWN.

---

## 9. 미검증·UNKNOWN·NOT_RUN

- **NOT_RUN(Banner·Notice 시안 미측정 포함)**: 실제 Pretendard 설치 환경(번들 woff2 사용, 시스템 대체 글꼴 미포함), Safari·Firefox 렌더, iOS·Android 실기기, Capacitor WebView, 사용자 설정 글자 크기(브라우저 확대), 스크린리더, 영어 실제 번역 길이, Hero clamp 실제 적용, react-ui 실제 Button(break-keep)의 2줄 렌더(시안은 높이만 재현), 독립 검수.
- **UNKNOWN**: clamp 지원 버전, `cqi` 지원 버전, `balance` 줄 수 제한의 엔진별 실제값(MDN 6/10 vs WebKit 4), Capacitor WebView 최소 버전, keep-all의 한국어 어절 동작 근거(MDN 본문 미확인, 측정으로만 확인).
- **추정**: 한글 1em·영문 0.5em, 1줄 글자 수(§3.5), 영어 +40~100% 확장률, 768 이상 gutter 24, 제품 패딩 값.
- 외부 출처: `responsive/` 시안은 외부 사이트 캡처·외부 브랜드 문구를 쓰지 않는다. 예시 값은 모두 가상이다.

### 출처 (r1 조사 기준, 2026-12-21)
- MDN text-wrap-style: https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style
- MDN word-break: https://developer.mozilla.org/en-US/docs/Web/CSS/word-break
- MDN overflow-wrap: https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap
- MDN line-break: https://developer.mozilla.org/en-US/docs/Web/CSS/line-break
- MDN hyphens: https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens
- caniuse text-wrap-balance: https://caniuse.com/wf-text-wrap-balance
- caniuse text-wrap-pretty: https://caniuse.com/wf-text-wrap-pretty
- WebKit 글(balance·pretty, 2025-04-08): https://webkit.org/?p=16547
- WCAG 1.4.4 Resize Text: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- WCAG 1.4.10 Reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- WCAG 1.4.12 Text Spacing: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
