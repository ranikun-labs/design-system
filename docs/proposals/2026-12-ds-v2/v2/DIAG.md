# Design System V2 에픽 계획 — 읽기 전용 진단 (2026-12-16)

기준 SHA (읽기 전용, `git fetch origin` 후)
- design-system origin/main `feadbae` (기본 브랜치 main). 검사 대상은 `git archive`로 푼 사본 임시 작업 폴더의 사본(이 폴더에는 미포함).
- react-product-foundation(RPF) origin/main `c0aa5db`.
- oh-my-ai origin/master `1c1feb9a` (origin/main `c67497c3`도 있음, design Skill은 master 기준).
- Dev AI 제품 근거는 재감사하지 않고 세션 임시 폴더의 감사 기록(이 폴더에는 미포함)를 재사용(oh-my-ai-fe `c5697a3`).
- 실행: `python3 -I verification/check.py` 1회(스크래치 사본에서). 결과 PASS 112 / FAIL 0 / WARN 2, exit 0. `run-gate.sh`(playwright 필요)는 NOT_RUN.

## 0. 결론 먼저
1. design-system은 **"규범 문서 + 토큰 + 자체 시안(preview) 검증"** 저장소다. 검사기는 전부 **자기 시안**만 본다. 제품 FE 화면을 검사하는 도구는 찾지 못했다.
2. 공통 UI 패키지 `@ranikun-labs/react-ui`는 **Card + cn 하나**뿐이다(0.1.0). Button·Badge·Notice 등은 아직 패키지에 없다. 게시 상태 문서끼리 서로 맞지 않는다.
3. Dev AI 문제 대부분은 "규칙은 있는데 제품이 안 따름"(타입 역할, Strong 1개, 해요체, 내부 용어 금지, Disabled 이유)과 "**마케팅·랜딩·문서형 화면 규범 부재**"(Hero 스케일, 준비 중 기능 노출, 가이드 목차)로 갈린다. 현재 규범은 Finance·Carelog **앱 업무 화면** 기준이다.
4. design Skill·Design Gate는 **규칙 준수·근거 존재**를 본다. "보기 좋은가·동선이 맞는가"는 사람 판정이고, 방향 결정은 §3.4a Owner 게이트에 묶여 있다.
5. "AI Native Product Engineering / Modular Monorepo / Product Planning / Marketing & Growth / Analytics" 역량 확장 문서는 세 저장소 기본 브랜치에서 **찾지 못했다**(검색 범위는 §6).

## 1. 실제 구조와 책임

### design-system (origin/main `feadbae`)
| 영역 | 내용 | 근거 |
|---|---|---|
| 버전 | Foundation **v1.1.8**(2026-12-08), v1.0.0이 승인 기반 | `VERSION:1-3` |
| 토큰 | DTCG JSON 11개: foundation(Primitive) / semantic.light·dark / brand.{finance,carelog-a,carelog-b}.{light,dark} / density.{comfortable,compact} | `tokens/`, `docs/02-foundation.md:7-13` |
| 규범 v1.0 | 01 비평·02 Foundation·04 가이드·05 스펙·06 QA(44항목)·10 후속 | `docs/0*.md` |
| 규칙 층 v1.1 | 정식 8개: save-outcome, motion, responsive-layout, ux-writing, date-display, wide-layout, decoration | `docs/rules/README.md:27-36` |
| 사례 | 비규범 사례 6건 | `docs/cases/README.md` |
| 참조 | 캔버스 v1.1 컴포넌트 12종 README(Badge, BottomSheet, Button, Card, Choice, Field, InfoRow, ListItem, Modal, Navigation, Notice, StateViews) — 아직 05로 미통합(FD-1) | `reference/canvas-v1.1/`, `products.md:50` |
| 시안 | `preview/tokens.css`·`ds.css`·`screens/*.html` 23개(Finance·Carelog만) | `verification/check.py:38-44` |
| 검증 | `verification/run-gate.sh` = check.py + qa_static.py + interaction-test.js, CI `design-gate.yml`(RPL-507) | `.github/workflows/design-gate.yml:1-6` |
| 패키지 | `packages/react-ui` 0.1.0, fixtures 2개(소비자·React 불일치 회귀), `scripts/verify-pack.mjs`·`rehearse-publish.mjs` | `package.json:10-20` |
| 파일럿 | `pilots/rpl-445/round-2`(Finance 빈 화면 장식) | 트리 |
| 제품 적용표 | `products.md` | 아래 |
| 기타 | `sites/ranikunlabs`(회사 소개 정적 사이트), `handoff/`, `prompts/` | 트리 |

`products.md` 요지
- 소비 방식: **수작업 복사, 정본 대비 Drift 검사 없음(계획), 패키지 배포는 하지 않음** (`products.md:8`).
- Finance·Carelog 모두 머리 주석 "Foundation v1.0.0"만 확인, 토큰 값 대조 NOT_RUN (`products.md:14-18,21`).
- Carelog Teal Owner 확정 2026-12-09 (`products.md:23`).
- React 공통(RPF) 미적용 (`products.md:19`).
- **Dev AI(oh-my-ai-fe)는 표에 없다.**

react-ui가 내보내는 것 (`packages/react-ui/src/index.ts:1-14`)
- `cn`, `FOUNDATION_RADII`, `FOUNDATION_TYPE_ROLES`, `FOUNDATION_TRACKED_TYPE_ROLES`, `FOUNDATION_UNTRACKED_TYPE_ROLES`
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`
- `source.css`는 `@source` 한 줄, 스타일·토큰 정의 없음 (`packages/react-ui/CHANGELOG.md` 0.1.0 절).
- 즉 **토큰 CSS도, Button도 패키지로 나가지 않는다.**

버전·게시 상태 (문서 Drift 있음)
- `PUBLISHING.md:5-7`: 2026-11-30 run 46340720045에서 0.1.0 실제 게시 성공 확인. 현재 존재·가시성은 UNKNOWN(Packages API 403).
- `packages/react-ui/README.md:6`: "아직 게시하지 않았습니다. `private: true`" — PUBLISHING과 충돌.
- `CHANGELOG.md`(패키지) 0.1.0 "게시 대기", `products.md:8` "패키지 배포는 하지 않습니다" — 충돌.
- 미병합 원격 브랜치 다수(약 48개 중 main 병합 19개). Dev AI 관련 비규범 연구: `claude/devai-art-direction-analysis`, `claude/devai-ad-compare`, `claude/astra-design-review`, `claude/product-design-v02`.

### react-product-foundation (origin/main `c0aa5db`)
- 역할: React+Vite+TS+Tailwind 4 최소 템플릿(웹+Capacitor). 도메인·인증·API·상태관리 미탑재 (`AI_START_HERE.md:7-9`).
- DS 정본은 design-system 소유, 링크만 (`AI_START_HERE.md:21-22`).
- "공통 UI 패키지(`@ranikun-labs/react-ui`)는 아직 없다. 의존 코드 금지" (`AI_START_HERE.md` "반드시 지킬 것" 4번째) — design-system 게시 기록과 다름.
- UI: shadcn `button`·`card`·`badge` 3개 (`src/components/ui/`).
- 토큰: shadcn 변수, `--primary:#3182f6`(파랑), hex·oklch 혼용 (`src/styles/globals.css:7-40`). Foundation 토큰 아님.
- 검증: `pnpm verify` = format/lint/typecheck/test/build/leakage (`package.json:27`), leakage는 금지 단어 검사 (`scripts/verify-leakage.mjs:20-29`). 시각 검사 없음.
- **Dev AI의 "shadcn 파랑 토큰층"은 이 템플릿에서 그대로 들어온 것** (CODE.md §3(A), §6 "템플릿 잔재").

## 2. 검증 도구 지원 현황

검색 경로: design-system origin/main 전체(사본), RPF origin/main 전체, oh-my-ai origin/master `scripts/`·`skills/design`. 검색어: pixelmatch, toHaveScreenshot, toMatchSnapshot, reg-suit, chromatic, percy, backstop, stylelint, axe-core, drift, RPL-454. 제품 FE(oh-my-ai-fe)는 CODE.md 결과 인용.

| 도구 | 판정 | 근거·호출·범위 |
|---|---|---|
| 스크린샷 **비교**(시각 회귀) | **부분(PARTIAL)** | `preview/shoot.js:1` — 캡처+넘침+대비+작은 대상 측정만 하고 **기준 이미지 비교 없음**. `images/compare-*.png`는 사람이 보는 나란히 놓은 그림. 비교 라이브러리는 검색 경로에서 0건. 제품 FE: UNKNOWN(CODE.md "디자인 검수 체계") |
| 직접값(색·크기) lint | **있음(EXISTS), 범위 한정** | `verification/check.py:3-8,736-771` task3. `preview/ds.css`와 시안 inline style만 스캔, `literal-exceptions.json` 대조. 이번 실행 142건(예외 97·부채 45·미등록 0). **제품 CSS(예: beta-landing.css 직접값 ~101줄)는 대상 아님** |
| 대비 자동 검사 | **있음, 범위 한정** | (a) 토큰 대비 행렬 `check.py:575-648` → `verification/contrast-matrix.md`, 예외 `contrast-exceptions.json`(WARN 1건 carelog-b 4.46). (b) 렌더 대비 `preview/shoot.js:4-6`(시안만). 제품 화면 대상 없음. Carelog는 제품 측 자체 실측 보고만 인용 (`products.md:17`) |
| 토큰 Drift 검사(RPL-454) | **없음(NOT FOUND, 검색 경로 내)** | `README.md:66` "이 정본 대비 Drift 검사: 없음(계획)", `products.md:8`. RPL-454는 main에 문자열 0건, 비규범 브랜치 `claude/astra-design-review:review/astra-2026-12-11/harness/handoff/devai-design-enforcement.md:20,35` "관련 PR 없음, UNKNOWN". 있는 것: v1.0.0 기준선 대조(`check.py:1009-1014`, `verification/tokens-baseline.json`)는 **정본 자기 회귀**이지 제품 Drift가 아님. carelog-fe 복사본 Drift 시험은 Finance 복사본 대비일 뿐 (`README.md:67-68`) |
| 기타 | 있음 | qa_static.py(06 체크리스트 정적), interaction-test.js(playwright, 시안 상호작용), 금지어 task4, 계약 문자열 48개, oh-my-ai `scripts/design-evidence-check.mjs`(근거 파일·sha256·DS 버전 표기, 경고 전용·항상 exit 0, `:1-11`) |

## 3. 기존 규범 커버리지

| 주제 | 판정 | 근거 | 빈 곳 |
|---|---|---|---|
| 타입 스케일·위계 | 있음(앱 화면) | 9역할 `docs/02-foundation.md:77-89`(page-title 24/32 … meta 13/18), 원칙 "위계는 크기·굵기·명도로" `docs/04-guidelines.md:8`, QA H1~H3 `docs/06-qa-checklist.md:7-9` | **Display/Hero(랜딩 60px 급) 역할 없음.** 마케팅 페이지 h1→h2 단계 규정 없음 |
| CTA·버튼 변형·우선순위 | 있음 | Strong/Subtle/Neutral/Text, Strong 화면당 0~1, 세 질문 `docs/02-foundation.md:93-111`, 스펙 `docs/05-specs.md:14-28`, 캔버스 `reference/canvas-v1.1/components/Button/README.md:1-15`, QA A1 | 랜딩의 반복 CTA(같은 CTA 여러 섹션) 규정 없음. 헤더 계정 버튼 규정 없음 |
| 색 토큰 계층(brand→semantic→component) | 있음(단, 순서는 primitive→semantic→brand→density) | `docs/02-foundation.md:7-19,23`. "컴포넌트는 Semantic·Brand·Density만 읽음" `:16` | **component 토큰 층은 없다.** shadcn 변수(`--primary` 등)와의 매핑 규정 없음. Dev AI 브랜드(초록) 토큰 파일 없음 |
| 제품별 Art Direction 자유도 | 부분 | 제품 Host·계약 우선 `docs/02-foundation.md:136`, 장식은 지정 화면만 `docs/rules/decoration.md:18-23,48`, 등급 "자유" 정의 `docs/rules/README.md:21` | 무엇이 공통 고정이고 무엇이 제품 자유인지(팔레트·Hero·일러스트·톤) 표 없음. Dev AI 방향 연구는 비규범 브랜치만 |
| 문서·내비게이션 패턴 | 부분 | Navigation(앱 하단 탭) `reference/canvas-v1.1/components/Navigation/README.md:1-12`, 구간 권고 `docs/02-foundation.md:136`, 랜딩 틀 1024/글 열 720 `docs/rules/responsive-layout.md:16` | **가이드·문서형 페이지 목차/앵커/탭 패턴 없음** |
| 기능 상태(준비 중·비활성·출시 예정) | 부분 | Disabled 모양·이유 텍스트 `docs/02-foundation.md:111`, `docs/05-specs.md:21`, 활성 행동에 Disabled 모양 금지 W7 `docs/rules/wide-layout.md:22`, 빈 화면 틀 `docs/rules/ux-writing.md:27-35`, StateViews(Empty/Loading/Error) | **"준비 중/출시 예정" 기능의 노출 정책(숨김 vs 1회 표기, 비활성 폼 노출 금지 등) 없음** |
| Disabled 가독성(RPL-291) | 부분 / RPL-291 문자열 NOT FOUND | 토큰 `text.disabled`, 대비 행렬 대상, "비활성 버튼은 이유가 화면 텍스트로" `docs/rules/save-outcome-and-next-action.md:88`. W7 대비 검사 NOT_RUN `docs/rules/wide-layout.md:24` | RPL-291은 design-system 전 브랜치·oh-my-ai `.md`에서 0건(커밋 메시지 포함). 규칙화 여부 UNKNOWN |
| 반응형(RPL-266) | 있음(정식) | `docs/rules/responsive-layout.md` R1~R5, R2·R3 랜딩 `:15-16`, Jira RPL-266 `:3` | 목록·폼 틀·틀 컴포넌트(PageFrame 등)는 §3 계획(비규범) `:37` |

추가로 바로 쓰이는 규범
- 해요체 일관 `docs/04-guidelines.md:19,31`, `docs/rules/ux-writing.md:20`.
- 기술·내부 용어 금지 U2 `docs/rules/ux-writing.md:16`, 내부 사정 숨김 §4 `:73-79`.
- 배지는 상태에만 C3, 같은 뜻 안내 반복 금지 D2 `docs/06-qa-checklist.md:20,28`.
- 섹션 제목+카드 남발 회피 `docs/02-foundation.md:117-118`, 카드 안 카드 금지 G3.

## 4. Dev AI 지적 분류 (CHECKPOINT §3·§8)

분류: (1) 규칙 있음·제품 미적용 (2) 공통 규범 없음 (3) 제품별 Art Direction 필요 (4) 공통 UI 구현·토큰 배선 없음 (5) 시각 검수 방법 없음

| # | 지적 (CHECKPOINT) | 분류 | 근거 |
|---|---|---|---|
| 1 | `/` 기능 4개 "모두 사용할 수 없어요"+배지 4회 | (2) 주, (1) 일부 | 준비 중 노출 정책 없음. 배지 반복은 D2(같은 뜻 반복) `06:28`, C3 `06:20` |
| 2 | "신청 안내 보기" 4개·"가이드 보기" 3개, 3색 혼재 | (1)+(3) | Strong 0~1·Subtle 1~2 `02:97-99`, 브랜드색은 행동에만 `04:8`. 라임/흰 CTA 색 체계는 제품 AD |
| 3 | 일반·개발자 CTA 모두 /guide 첫 화면 | (2) 제품 기획·IA (DS 범위 밖) | 동선 규범 없음. 제품 문서 영역 |
| 4 | "개발자 대상" Hero vs 일반 업무 사례 | 제품 기획(DS 범위 밖), (3) | — |
| 5 | 한 문장만 한다체 | (1) | 해요체 `04:19`, `ux-writing.md:20` |
| 6 | 헤더 로그인 무스타일 `<button>` | (4)+(2) | 공통 Button이 제품에서 0% 사용(CODE.md §2). 헤더 계정 행동 규범 없음(W6은 앱 rail·헤더 역할만 `wide-layout.md:21`) |
| 7 | h1 60→30 급락, h3=h2, 13px 회색 보조 ~50% | (1)+(2)+(4) | 9역할·위계 `02:77-89`, H1 `06:7`. Display/Hero 역할은 없음(2). 타입 토큰 미배선(CODE.md §4 직접 px)(4) |
| 8 | /connect 보조글 10/17, 흰 카드 15개, 비활성 버튼 상시 | (1)+(2) | 섹션+카드 남발 회피 `02:117`, Disabled 이유 텍스트 `02:111`. 보조글 비율 상한·카드 밀도 상한은 없음(2) |
| 9 | /guide 8섹션 단일 문서, 목차 없음 | (2) | 문서형 내비 패턴 없음 |
| 10 | /beta OFF인데 비활성 폼 전체 노출 | (2) 주, (1) 일부 | 비활성 폼 노출 정책 없음. W7은 반대 방향(활성에 Disabled 모양 금지) |
| 11 | /beta/result 직접 접근 막다른 길 | 제품 동선(DS 범위 밖) | — |
| 12 | "Remote MCP", "Identity 정책", "공용 계정 서비스", "n/6" | (1) | U2 `ux-writing.md:16`, §4 `:73` |
| 13 | §2 "지금 바로 시작할 수 있어요" 부정확 | 제품 기능 계약(출시 Gate) | DS 규범 밖. 06 F1(계약 문자열)은 Finance·Carelog만 |
| 14 | §8 Foundation: 제품 토큰→shadcn 매핑, 타입 스케일 토큰화, 폰트 preload | (4)+(2) | shadcn 매핑 규정 없음, react-ui에 토큰 CSS 없음(`source.css` 스타일 없음). Dev AI 브랜드 토큰 파일 없음 |
| 15 | §8 공통 UI: Button(주/보조/텍스트)·Card·Badge | (4) | react-ui는 Card만(`index.ts:8-14`). Button·Badge 스펙은 있음(`05:14-28`, canvas Badge/Button) |
| 16 | §8 제품별: beta-landing.css 직접값 ~101줄, 중복 토큰 | (1)+(5) | T1·G1 "토큰 변수만" `06:22,25`. 제품 CSS 대상 lint 없음 |
| 17 | §8 검수 체계: 스크린샷 비교·직접값 lint·대비 자동검사 | (5) | §2 표: 셋 다 design-system 시안 한정, 제품 대상 없음 |
| 18 | 유지 요소(녹색·아이보리·라임, pill, 진녹 밴드) | (3) | 공통 규범에 없음. 제품 AD로 승인·기록 필요(design Skill §3.2 승인 자산 보존) |

## 5. design Skill·Design Gate가 보는 것과 놓치는 것

보는 것
- 정본 HEAD 확인·DS 버전 2종 기록 (`skills/design/SKILL.md:40-42,74-77`).
- 제작 7단계: 탐색→기존 확인→레퍼런스→대안 2~3·추천 1→제작→**실제 렌더 관찰**→1라운드 개선 (`:60-66`).
- 검수: 06 항목 ID·`docs/rules` 등급·검증 방법 매핑, 근거 없으면 UNKNOWN (`:82-88`).
- 과잉 지적 금지: 취향 지적("색감 별로")은 필수 위반으로 못 올림 (`:95`).
- 근거 스크립트: 파일 존재·sha256·PASS 근거·DS 버전 표기, **경고 전용·항상 exit 0** (`scripts/design-evidence-check.mjs:1-11`).
- Design Gate(CI): 정본 시안·토큰·계약 문자열·상호작용 (`design-gate.yml:1-6`, `run-gate.sh:12-19`).

놓치는 것
- **실제 시각 품질·UX:** 위계 붕괴, CTA 중복, 준비 중 과다, 동선 막힘은 규칙 위반으로 잡히지 않거나 "취향"으로 강등된다(`SKILL.md:95`). 규범 외 항목은 NOTE뿐.
- **제품 FE 산출물:** Gate는 design-system 자기 시안만 검사. 제품 화면 대상 실행 경로 없음(astra 브랜치 `devai-design-enforcement.md:22` 동일 판단).
- **마케팅·랜딩·문서형 화면:** 06 체크리스트와 시안이 Finance·Carelog 앱 화면 기준(`check.py:38-44`).
- **강제력:** 근거 스크립트는 경고 전용, Skill 호출 자체가 강제되지 않음(`SKILL.md:8` visibility optional). 디자인 Hook 없음(astra 문서 `:23`).
- **Drift:** 제품이 어느 토큰 값을 쓰는지 대조 없음(§2).

Owner 게이트 위치
- §3.4a 방향 승인: 승인 전 고품질 제작 금지, 와이어까지 (`SKILL.md:73`).
- §3.2 승인 시각 자산 변경 (`:71`), §3 2단계 새 규칙·계약 변경 (`:61`).
- DS 승인 버전 승격 (`:77`), 필수 규범·Pattern·토큰·Gate 변경 (`:147`).
- design-system 쪽: 규칙 정식 승격은 Owner 병합 승인 (`docs/rules/README.md:29-36`), react-ui publish·가시성 (`PUBLISHING.md` 승인 경계 절).

## 6. 역량 확장 문서 검색

- 검색: 세 저장소 기본 브랜치(design-system origin/main, oh-my-ai origin/main·origin/master, RPF origin/main) `*.md`에 대해 `AI.Native|monorepo|모노레포|Product Planning|제품 기획|Marketing|마케팅|Growth|그로스|Analytics|애널리틱스|역량 확장|capabilit` (git grep).
- 결과: **해당 주제 문서 없음(NOT FOUND, 검색 범위 내).** 잡힌 것은 무관한 일반어뿐.
  - design-system `docs/rules/decoration.md:118-119`: Finance 마케팅 문구 정책 링크(외부 docs 저장소).
  - RPF `README.md:59`: "제품의 analytics·error monitoring 추가" 체크리스트 1줄.
  - oh-my-ai: capability는 런타임 능력 선언(`capabilities/runtime-capabilities.json`), growth는 인프라 용어.
- 겹침이 있는 비규범 자산(제품 기획·AD 성격): design-system 미병합 브랜치 `claude/devai-art-direction-analysis`(Dev AI AD 레퍼런스·측정, "결정 문서 아님" README:4-5), `claude/devai-ad-compare`(A 따뜻한 노트 / B 컬러풀 프리미엄 시안), `claude/astra-design-review`(디자인 강제 장치 갭 분석), `claude/product-design-v02`(제품 3종 baseline 시안). 미검색: Confluence·Jira·finance-harness-docs·oh-my-ai-fe 문서.

## 7. V2 계획에 주는 시사점 (진단에서 나온 것만)
1. 규범 확장 대상(2): Display/Hero 타입 역할, 랜딩 CTA 반복 규칙, 준비 중·출시 예정 노출 정책, 문서형 목차 패턴, 보조글 비율·카드 밀도 기준, 공통 vs 제품 AD 경계표.
2. 배선(4): react-ui에 토큰 CSS + Button/Badge, shadcn 변수 ↔ Foundation 토큰 매핑 규약, Dev AI 브랜드 토큰 파일과 products.md 등재.
3. 검수(5): 기존 check.py task2·task3·shoot.js를 **제품 렌더/CSS 대상으로 넓히는** 것이 최소 비용. 새 플랫폼보다 재사용 우선. RPL-454 범위 확인 필요.
4. 문서 정합: react-ui 게시 상태 4곳(README·CHANGELOG·PUBLISHING·products.md, RPF AI_START_HERE) 불일치 — 후속 티켓 후보.

## 미확인
- RPL-291·RPL-454 Jira 본문: 조회 안 함(UNKNOWN).
- run-gate.sh 전체(playwright): NOT_RUN. 제품 FE 재렌더: NOT_RUN(감사 결과 재사용).
- react-ui 0.1.0 현재 레지스트리 존재: UNKNOWN(PUBLISHING 기준).
