# 제품별 Brand Identity · Art Direction 시안

> 상태: **시안(Draft) · 제안** · 확정 아님. Git·Jira·Confluence 미반영.
> 상위 문서: `confluence-draft.md` (Design System 통합 아키텍처 및 제품화 고도화)
> 표기 규칙: **[실제]** = 저장소에서 읽은 현행 값. **[예시]** = 이번 시안이 만든 값, 확정 아님. **[제안]** = 방향 제안, 승인 필요. **[계산]** = 이 세션에서 계산한 값.
> 금지: 기존 브랜드 색을 바꾸거나 새 브랜드를 확정하는 표현은 쓰지 않는다. 아래 "제안"은 Owner 결정 전에는 어느 것도 적용되지 않는다.

## 0. 먼저 읽을 것 — 결론

- 세 제품은 이미 각자 브랜드 색이 있다. 이번 시안은 **색을 새로 정하지 않는다.** 이미 있는 값을 한곳에 모으고, 같은 컴포넌트가 그 값을 읽게 하는 구조를 그린다.
- 세 제품이 공통으로 가져갈 것: 하나의 디자인 철학(Apple×Toss 품질 기준), 하나의 Foundation, 하나의 공통 UI 구현(`@ranikun-labs/react-ui`).
- 제품마다 다르게 둘 것: 브랜드 색, 정보 밀도, 화면 구성, 제품 용어.
- 가장 큰 열린 문제 3개(모두 Owner 결정 대상):
  1. Dev AI `#3182f6` 위 흰 글자 대비 **3.71:1** [계산]. 일반 텍스트 4.5:1에 못 미친다. 해결안은 확정하지 않고 옵션만 둔다(§2.5).
  2. Dev AI에는 현행 파랑(`--primary #3182f6`)과 **후보·미승인 초록**(`.beta-landing --product-green #216247`)이 한 저장소에 공존한다. 어느 쪽이 Dev AI 브랜드 정본인지는 Owner가 정한다.
  3. Finance는 "높은 정보 밀도 유지"가 목표인데, Foundation은 "Finance Compact 만들지 않는다"고 못 박았다(`docs/02` §2). 밀도를 올릴 방법이 Foundation 변경인지, 컴포넌트 단위 조정인지 정해야 한다.

## 1. 실제 값 출처 (저장소@브랜치:경로)

읽은 시점의 `origin/dev` 기준. 읽기 전용 확인(git show), 쓰기 없음.

| 제품 | 값 | 출처 |
|---|---|---|
| Dev AI | 전역 토큰(`--primary #3182f6` 등) | `ranikun-labs/oh-my-ai-fe@dev(53c744c):src/styles/globals.css` |
| Dev AI | 후보 제품 토큰 `.beta-landing`(초록·페이퍼) | `oh-my-ai-fe@dev(53c744c):src/styles/product-tokens.css` (헤더 주석: "후보, 미승인") |
| Dev AI | 홈 C안 추가 토큰(`--product-band` 등) | 로컬 작업 브랜치 `claude/devai-bplus@76172e7`:`src/styles/product-tokens.css` (dev에는 없는 9줄, 로컬 브랜치) |
| Dev AI | Button(h 46, shadow-xs, disabled 50%)·Card(border+shadow-sm) | `oh-my-ai-fe@dev:src/components/ui/button.tsx`, `card.tsx` |
| Dev AI | 연결 화면 문구 | `oh-my-ai-fe@dev:src/pages/beta/ConnectPage.tsx` |
| Finance | 전역 토큰(`--primary #1d64d8`, `--control-h 48px` 등) | `ranikun-labs/finance-harness-fe@dev(8dd9d01):src/styles/globals.css` |
| Finance | Foundation 헤더가 "v1.0.0" 표기 | 같은 파일 상단 주석 (정본은 v1.1.8 — 표기 Drift) |
| Carelog | 전역 토큰(`--primary #007974`, Compact, 상태 레일) | `ranikun-labs/carelog-fe@dev(7bd2bac):src/styles/globals.css` |
| Carelog | Teal 확정(Owner 2026-12-09, RPL-468) | 같은 파일 주석 + Foundation `docs/02` §2 조합 표 |
| Foundation | 브랜드 5토큰, palette, density, 규칙 | `ranikun-labs/design-system@dev(a36a8b2):tokens/*.tokens.json`, `docs/02·04`, `docs/rules/*` (VERSION: Foundation v1.1.8, 2026-12-08) |

주의: 위 SHA는 이 세션이 fetch한 `origin/dev` 시점이다. 로컬 체크아웃 브랜치(`claude/...`)는 dev가 아니다.

## 2. Dev AI

### 2.1 목적·주요 사용자·사용 상황
| 항목 | 내용 |
|---|---|
| 목적 | 평소 쓰는 AI(Claude 등)에 Dev AI 개발 도구를 연결해, 개발 작업의 반복을 줄인다. 현재 V0.1 출시 준비 중(RPL-519, 범위 확장 금지). |
| 주요 사용자 | AI로 개발하는 개발자·팀. 승인된 베타 계정. |
| 사용 상황 | 처음 연결할 때(단계 따라 하기) → 이후 상태 확인·도구 관리. 짧고 반복이 적은 방문. |
| 현재 가능한 일 | 연결 안내 화면은 "안내"만 보여준다. 실제 연결 상태 API는 없다(ConnectPage 주석 [실제]). |

### 2.2 핵심 가치·시각 인상
- 핵심 가치: **전문적이지만 부담스럽지 않은 AI 개발 도구.** "연결은 몇 단계면 돼요"가 화면에서 보인다.
- 시각 인상(제안): 차분한 중립 바탕 + 한 가지 행동 색. 코드·서버 주소는 보여주되 화면 전체가 터미널처럼 보이지 않게 한다. **딱딱한 개발자 UI(어두운 터미널 톤, 촘촘한 표, 장식 아이콘)는 지양.**
- Apple 쪽 기준: 여백·정렬·위계로 정돈, 장식 최소. Toss 쪽 기준: 한 화면에 다음 행동 하나, 쉬운 말.

### 2.3 색
**[실제] 전역(`globals.css`)**

| 역할 | Light | Dark |
|---|---|---|
| primary / ring | `#3182f6` | `#3182f6` |
| primary-foreground | 흰색 | 흰색 |
| foreground | `#191f28` | oklch(0.96 0 0) |
| background / card | 흰색 | oklch(0.16 0 0) / oklch(0.2 0 0) |
| text-secondary / tertiary | `#4e5968` / `#8b95a1` | oklch(0.75 0 0) / oklch(0.58 0 0) |
| destructive | `#f04452` | `#f04452` |
| border / input | oklch(0.9 0 0) / oklch(0.9 0 0) | 흰색 12% / 18% |
| 반경 | `--radius 1rem` (card 16) | 동일 |
| 글꼴 | Pretendard Variable (self-host) | 동일 |

**[실제] 후보·미승인 `.beta-landing`(`product-tokens.css`)**: paper `#f6f6f1`, green `#216247`, dark `#162e25`, lime `#e0f4a5`, ink `#172520`, muted `#53645c`, line `#dce3dc`. 이 범위 안에서 `--primary`를 `#216247`로 덮는다. 전역 토큰은 바꾸지 않는다.

**[계산] 접근성 점검(Dev AI 실제 값)**

| 쌍 | 대비 | 4.5:1(일반 글자) | 3:1(큰 글씨·UI) |
|---|---|---|---|
| `#3182f6` 위 흰 글자(Primary 버튼) | **3.71:1** | 미달 | 충족 |
| `#216247`(후보) 위 흰 글자 | 7.23:1 | 충족 | 충족 |
| `#8b95a1`(text-tertiary) on 흰색 | 3.04:1 | 미달 | 경계 |
| 입력 테두리 oklch(0.9 0 0) on 흰색 | 약 1.35:1 | — | **미달(비텍스트 3:1)** |

> `#3182f6` 흰 글자 3.7:1 문제는 **사실로 유지**한다. 아래 옵션은 확정 해결안이 아니다.

### 2.4 Semantic 색 [제안]
현행에는 success·warning·info·conflict 상태색이 없다(destructive만). Foundation 상태색(success `#0a6b3b`, warning `#8a4a00`, danger `#c42336`, info `#2a4f86` 등, Finance·Carelog가 이미 사용)을 그대로 가져오면 세 제품 의미가 같아진다. 다만 현행 `destructive #f04452`는 Foundation `danger #c42336`과 다르다 → 값 정렬은 Owner 결정(대비·화면 변화 영향).

### 2.5 Primary 대비 문제 옵션 (확정 아님, Owner 결정 D-5)
| 옵션 | 내용 | 흰 글자 대비 | 장점 | 비용·위험 |
|---|---|---|---|---|
| A | 현행 유지 + 규칙: 흰 글자는 큰 글씨(18.66px bold↑)·UI 3:1 용도로만 | 3.71 (큰 글씨 기준 충족) | 브랜드 변경 없음 | 버튼 라벨이 15px면 규칙 위반. 버튼 크기·굵기 규칙 필요 |
| B | 파랑 면 위 글자를 어두운 색(예: `#0b1220`)으로 | 5.04 [계산] | 브랜드 색 불변 | 세 제품 중 Dev AI만 어두운 글자. 인상이 달라짐 |
| C | Primary 채움만 한 단계 진한 파랑으로(예시: `#2b72dd`) | 4.61 [계산] | 흰 글자 유지, 색 상 가까움 | **브랜드 색 값 변경**이므로 Owner 승인 필수. 예시일 뿐 |
| D | 후보 초록(`#216247`)을 Dev AI 브랜드로 승인 | 7.23 [계산] | 대비 문제 해소, 후보 자산 이미 있음 | **브랜드 교체**에 해당. 승인 전 어떤 적용도 금지 |

추천(1개): **A를 임시 기준으로 두고, 브랜드 정본 결정(전역 파랑 vs 후보 초록)을 먼저 한다.** 이유: 브랜드 정본이 정해지기 전에 파랑 값을 만지면 C안이 다시 뒤집힐 수 있다. 버리는 것: 즉시 대비 4.5 달성.

### 2.6 타이포·정보 밀도·레이아웃
- 타이포 [실제]: Pretendard Variable. Button 15px/semibold(기본)·13(sm)·17(lg). [제안] Foundation Comfortable 역할(page-title 24/32 등)을 그대로 사용.
- 정보 밀도 [제안]: Comfortable. 한 화면에 설명은 섹션당 1개(Foundation 04 §1-6).
- 레이아웃 [제안]: 단일 열 중심(최대 폭 720 안팎), 단계형(등록 → 허용 → 첫 호출). 모바일 우선, 데스크톱은 같은 열을 가운데에 두고 여백을 넓힌다.
- 카드 [실제]: border + shadow-sm. Foundation은 "카드 테두리·그림자 없음(바탕과 명도 차이로 구분)"이다. 현행과 규칙이 다르다 → §6 충돌 표 참고.

### 2.7 아이콘·이미지, 인터랙션·모션
- 아이콘 [제안]: Foundation 허용 범위(기능 4종+탭 아이콘, 경고만 예외) 준수. 장식 아이콘·일러스트 최소.
- 인터랙션: 복사 버튼은 눌린 직후 라벨이 "복사했어요"로 바뀌고 되돌아온다. 오래 걸리는 서버 깨움(약 N분)은 진행 상태와 예상 시간을 문장으로 보여준다(현행 안내 문구 유지).
- 모션 [실제 규칙]: Foundation `motion.md` — duration 120/200/280ms 상한, 움직임 감소 시 투명도만. 새 모션을 추가하지 않는다.

### 2.8 UX Writing (Toss 중심)
- [실제 문구 유지] "평소 쓰는 AI에 연결해요", "다음 행동: …". 해요체, 상태를 먼저·다음 행동을 뒤에.
- [제안] 영어 제품 용어(MCP, OAuth)는 첫 등장 한 번만 쉬운 말과 함께: "서버 주소(MCP)".
- 되지 않는 일은 되는 것처럼 쓰지 않는다: "실제 연결 상태는 아직 확인할 수 없어요" 같은 현행 정직한 문구를 지킨다.

### 2.9 접근성·반응형
- 4.5:1·3:1 점검을 위 §2.3 표로 시작. 포커스 2px + offset 2px(Foundation). 터치 최소 44(현행 Button 46 → 충족).
- 반응형: 390px에서 가로 스크롤 없음이 기준. 클라이언트 지원 표는 모바일에서 카드형으로 접히거나 가로 스크롤 영역으로 감싼다(표만 스크롤, 페이지는 아님).

### 2.10 현행 대비 유지/개선 (시안 `screen-devai.png` 기준)
| 유지 | 개선 후보(제안) |
|---|---|
| 해요체·정직한 상태 문구 | 단계 안내를 번호+상태 점으로 한눈에(다음 행동 하나 강조) |
| Pretendard, 파랑 Primary(승인 전) | 입력 테두리 3:1·보조 글자 4.5:1 |
| 서버 주소 표시 | 주소 복사 결과를 같은 자리에서 알려주기 |
| V0.1 범위(연결 안내) | **범위 확장은 하지 않는다**(RPL-519). 시안은 방향 참고용 |

## 3. Finance

### 3.1 목적·주요 사용자·사용 상황
| 항목 | 내용 |
|---|---|
| 목적 | 투자 판단 전 **검토**하고, **판단 기록**을 남기고, 나중에 **복기**한다(`검토 → 판단 기록 → 복기 → 다음 검토 개선`). [실제] `finance-harness-fe@dev:docs/nav-map.md` |
| 주요 사용자 | 직접 투자 판단을 하는 개인. |
| 사용 상황 | 모바일 중심 현행 IA(검토/저널 2탭). 이번 시안의 데스크톱 고밀도 화면은 **연구·분석 확장 방향 제안**이며 현행 화면이 아니다. |
| 제품 정책 | 투자 권유·수익 보장을 하지 않는다. 정본 `finance-harness-docs/service-policy/finance-product-policy.md`. 시안 문구도 따른다. |

### 3.2 핵심 가치·시각 인상
- 핵심 가치: **데이터가 많아도 판단이 쉬운 화면.** 숫자 정렬·비교·출처가 정확하다.
- 시각 인상(제안): 중립 회색 면 위의 정제된 숫자. 색은 선택·행동에만 쓰고, 오르내림·상태는 브랜드와 독립된 상태색을 쓴다(Foundation 원칙). 장식 없음.

### 3.3 색
**[실제](`globals.css` · Foundation `brand.finance.*`)**

| 역할 | Light | Dark |
|---|---|---|
| primary(strong) | `#1d64d8` | `#4f95ff` |
| primary-foreground | `#ffffff` | `#0b1220` |
| brand-deep | `#174fb0` | `#9cc2ff` |
| brand-subtle / border | `#e8f0fd` / `#b9d0f7` | `#172a4d` / `#2f4f86` |
| page / card / control | `#f2f4f6` / `#fff` / `#e9ecef` | `#0f1114` / `#1a1d21` / `#2a2f35` |
| text body / secondary / tertiary | `#333d4b` / `#4e5968` / `#5b6673` | `#d1d6db` / `#b4bcc5` / `#98a2ad` |
| 상태 | success `#0a6b3b` · warning `#8a4a00` · danger `#c42336` · conflict `#6b3fb4` · info `#2a4f86` | `#5fd08f` · `#f0b44c` · `#ff8a95` · `#b79cf0` · `#8fb2ea` |
| border / input | `#e5e8eb` / `#78838f` | `#2a2f35` / `#7f8995` |

[계산] `#1d64d8` 위 흰 글자 5.43:1(충족), `#174fb0` 위 흰 글자 7.55:1. Dark `#4f95ff` 위 `#0b1220` 6.31:1.

### 3.4 타이포·밀도·레이아웃
- 타이포 [실제]: Pretendard Variable. Comfortable 역할 page-title 24/32, section-title 18/26, content-title 16/24, body 15/24, supporting 14/20, meta 13/18, 최소 12px. 숫자는 `tabular-nums`로 정렬 [제안].
- 밀도: Foundation은 **Finance=Comfortable 고정**, Compact는 만들지 않는다. 컨트롤 높이 48(`--control-h`).
- **충돌**: "높은 정보 밀도 유지"는 데스크톱 데이터 화면에서 더 촘촘한 표 행(예: 36~40px)이 필요하다. 터치 영역 44는 "터치 환경" 기준이므로 데스크톱 포인터 전용 표 행에만 낮추는 안을 제안한다(Owner 결정, `wide-layout.md`·`responsive-layout.md`와 함께 검토). 모바일 컨트롤 높이는 그대로.
- 레이아웃: 모바일 하단 탭(검토/저널). 1100 이상은 사이드 내비 + 필요할 때만 2-pane(Foundation 공통 권고, 제품 Host 우선).
- 데이터 표현 [제안]: 표는 헤더 고정·숫자 우측 정렬·단위는 열 머리에. 차트는 선택 계열 한 가지만 브랜드색, 나머지는 회색. 범례·기준일·출처를 항상 같은 위치에 둔다. 차트 팔레트는 별도 규칙 필요(현재 Foundation에 차트 토큰 없음 → UNKNOWN/미정).

### 3.5 아이콘·이미지, 인터랙션·모션, UX Writing, 접근성
- 아이콘: 기능 아이콘 4종+탭. 차트·표 안에 장식 아이콘 금지.
- 인터랙션: 필터 변경 즉시 반영(로딩 시 이전 값 유지 + 얇은 진행 표시), 정렬·열 선택은 키보드 가능. 모션은 `motion.md` 상한.
- UX Writing(정본 용어 사용): 판단 기록, 학습 노트, 복기. "투자 권유나 수익 보장을 하지 않아요". 금지어: Ask, AI 질문, 분석 시작, Snapshot. 날짜·금액 표기는 `date-display.md`·`docs/04` §3.
- 접근성: 표는 `scope`·`caption`, 차트는 같은 정보를 표로도 제공(색만으로 구분 금지), 4.5:1/3:1.

### 3.6 현행 대비 유지/개선 (시안 `screen-finance.png` 기준)
| 유지 | 개선 후보(제안) |
|---|---|
| Foundation 토큰·해요체·정본 용어 | 데스크톱 표 행 밀도(Foundation 결정 필요) |
| 카드 테두리·그림자 없음, 면 대비 구분 | 숫자 정렬·기준일·출처 위치 규칙 |
| "투자 권유 아님" 문구 | 차트 색 규칙(선택=브랜드, 나머지=회색) |
| 헤더 표기 "v1.0.0" → 정본 v1.1.8로 정리(Drift) | 오류·로딩·빈 상태 문구 통일 |

## 4. Carelog

### 4.1 목적·주요 사용자·사용 상황
| 항목 | 내용 |
|---|---|
| 목적 | 고객(내담자) 일정·방문·기록을 빠르게 관리한다. 제품 핵심: `User → Workspace → Customer → CustomerEvent`, 상태 `PLANNED / OCCURRED / CANCELLED`. [실제] `carelog-fe@dev:docs/design/carelog/README.md` |
| 주요 사용자 | 하루 여러 고객을 응대하는 치료사·상담사(의료진). |
| 사용 상황 | **반복 업무**: 오늘 일정 확인 → 고객 열기 → 기록 완료 → 정리 필요 확인. 속도·탐색·상태 확인이 핵심. |
| 개인정보 | 고객 이름·연락처는 민감. 시안·스크린샷은 가상 이름만 쓴다. |

### 4.2 핵심 가치·시각 인상
- 핵심 가치: **빠르고 틀리지 않는 반복.** 지금 무엇을 해야 하는지(다음 방문, 정리 필요)가 목록에서 바로 보인다.
- 시각 인상(제안): 따뜻하지만 정돈된 Teal. 상태는 색 + 글자 + 3px 레일로 이중 표시(색에만 의존 금지).

### 4.3 색
**[실제](`globals.css` · Foundation `brand.carelog-b` = Teal, Owner 확정 2026-12-09)**

| 역할 | Light | Dark |
|---|---|---|
| primary(strong) | `#007974` | `#3cb7ab` |
| primary-foreground | `#ffffff` | `#0b1220` |
| brand-deep | `#00605c` | `#8fe0d6` |
| brand-subtle | `#d9f1ef` | `#0f2e2c` |
| brand-border | `#9fcfcb` | `#2a6b65` (제안·미확정, 파일 주석) |
| 상태·중립 | Finance와 동일(Foundation 공통) | 동일 |
| 상태 레일 | 폭 3px. planned=info, 정리 필요=warning, 그 외=border | 동일 |

[계산] `#007974` 위 흰 글자 5.27:1. `#00605c` on `#d9f1ef` 6.29:1. Dark `#3cb7ab` 위 `#0b1220` 7.63:1. 금지 쌍(파일 주석): Teal strong on subtle 4.46:1, Dark Teal 위 흰 글자 2.46:1.
이전 초안이 쓴 `#0b7a73`은 **예시였고 실제 값이 아니다.** 실제 Teal은 `#007974`다.

### 4.4 타이포·밀도·레이아웃
- 타이포 [실제] Compact: 22/30, 18/26, 15/22, key-value 20/28, reading 15/24, body 14/21, supporting 13/19, meta 12/17, label 12/17. 컨트롤 높이 44(`--control-h`). 간격 4/8/12/16/20/24/32.
- 레이아웃 [실제 규칙]: 가로 1100 이상 2단(목록+상세) LOCK, rail 80px. 모바일 하단 탭.
- 정보 밀도: Compact 유지. 한 화면 key-value 1개.

### 4.5 아이콘·이미지, 인터랙션·모션, UX Writing, 접근성
- 아이콘: 기능 4종+탭. 이미지는 쓰지 않는다(개인정보).
- 인터랙션: 목록 → 상세는 같은 화면(2단)에서 전환(목록 위치·필터 유지). 저장 결과와 다음 행동은 `save-outcome-and-next-action.md` 규칙. 키보드: 목록 방향키 이동, Enter 열기 [제안].
- UX Writing: 일정·방문·기록 완료·정리 필요. "저장하지 못했어요 … 입력은 그대로 있으니 다시 시도해 주세요".
- 접근성: 상태는 색+글자+레일. 포커스 2px. 터치 44. 가로 스크롤 0(320px 기준 규칙).

### 4.6 현행 대비 유지/개선 (시안 `screen-carelog.png` 기준)
| 유지 | 개선 후보(제안) |
|---|---|
| Teal·Compact·상태 레일 | 호환 별칭(`--bg-page` 등) 제거 계획(파일 주석: PR-10) |
| 2단 LOCK, 해요체 | 목록 행 밀도·스캔 속도(정렬·필터 위치) |
| 개인정보 최소 노출 | 로딩·빈·오류 상태 표현을 공통 패턴으로 |
| Button 44px, focus 3px ring(수정본) | 공통 Button 기준 합의(D-4) |

## 5. 세 제품 비교 한눈에
| 항목 | Dev AI | Finance | Carelog |
|---|---|---|---|
| 브랜드 색 [실제] | `#3182f6`(후보 초록 `#216247` 별도) | `#1d64d8` / dark `#4f95ff` | `#007974` / dark `#3cb7ab` |
| 밀도 | Comfortable [제안] | Comfortable(고정) | Compact |
| 컨트롤 높이 [실제] | 46(Button) | 48 | 44 |
| 카드 | border+shadow-sm [실제] | 테두리·그림자 없음 | 테두리·그림자 없음 |
| 핵심 인상 | 쉬운 전문 도구 | 정제된 데이터 | 빠른 반복 |
| 가장 큰 열린 문제 | 대비·브랜드 정본 | 데스크톱 고밀도 | 호환 별칭 정리 |

## 6. Apple×Toss × Foundation 대조 (제안, 계약 변경 아님)
| 기준 | Foundation 현행 | 판정 | 비고 |
|---|---|---|---|
| 정제된 디테일·여백·정렬 | 간격 4~48 스케일, 역할별 여백 표 | 유지 | |
| 타이포·위계 | 9개 타이포 역할, 위계는 크기·굵기·명도 | 유지 | |
| 일관 컴포넌트 | 컴포넌트는 Semantic·Brand·Density만 읽음 | 보강 | 구현 공통화(react-ui)가 비어 있음 |
| 자연스러운 모션 | `motion.md` 120/200/280 상한, 감소 모드 | 유지 | 모션 토큰은 이미 있음 |
| 접근성 | 4.5/3:1, 포커스 2px, 320px 리플로 | 유지 | Dev AI 실제 값에서 미달 있음(§2.3) |
| 콘텐츠 중심·장식 최소 | 장식 아이콘 금지, 카드 테두리·그림자 없음 | 유지 | Dev AI 카드(border+shadow)와 불일치 |
| 복잡한 기능을 쉽게·점진적 공개 | 행동 위계(Strong 0~1), 정보 배치 12패턴 | 보강 | 점진적 공개 패턴 문서 없음 |
| 명확한 다음 행동 | 저장 결과·다음 행동 규칙(필수) | 유지 | |
| 쉬운 한국어 UX Writing | `ux-writing.md` U1~U4, 해요체 | 유지 | Dev AI 영어 용어 처리만 보강 |
| 직관적 금융·데이터 표현 | 숫자·날짜 표기 규칙 | 보강 | 표·차트 규칙·차트 색 없음 |
| 오류·로딩·빈 상태 | 저장 결과 규칙 중심 | 보강 | 로딩·빈 상태 공통 패턴 없음 |
| 간결한 입력 | 폼 패턴 일부(제품별) | 보강 | 입력 구현 4종 |
| 인지 부담 감소 | 섹션당 안내 1개, key-value 1개 | 유지 | |
| 높은 정보 밀도(Finance 데스크톱) | Finance=Comfortable 고정, 터치 44 | **충돌** | 데스크톱 표 행만 예외로 둘지 Owner 결정 |
| 카드 스타일 | 테두리·그림자 없음 | **충돌(Dev AI)** | Dev AI 현행 카드가 border+shadow-sm |
| 복제·모방 금지 | 자체 언어(Pretendard, Teal/Blue) | 유지 | Apple·Toss 화면·색을 그대로 가져오지 않는다 |

Apple·Toss는 **품질 기준(철학·디테일·문구)**이지 시각 복제 대상이 아니다. Dev AI `#3182f6`은 현행 값이며, Toss 색을 따라 한 결정이라는 근거는 이번에 확인하지 못했다(UNKNOWN).

## 7. 이번 문서의 한계
- 현행 화면을 직접 렌더해 비교하지 않았다. 코드·토큰·문구만 읽었다(NOT_RUN: 제품 앱 실행, 시각 비교).
- Jira 본문(RPL-468·519 등)은 읽지 않았다(UNKNOWN). 파일 주석의 확정 일자를 인용했다.
- 시안의 모든 [예시]·[제안] 값은 확정이 아니며, 독립 검수를 받지 않았다.
