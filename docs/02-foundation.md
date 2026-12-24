# 02 Foundation 구조 · 해석 규칙 · 공통 문법

상태: v1.0.0 (Owner 확정, 2026-11-24). v1.1.0(2026-12-08)에서 움직임 시간 토큰(§1·§3·§5)과 떠 있는 알림(§4)만 더했어. 게시본 v1.1을 대체해. Owner 결정 D1~D3을 제약으로 따랐어. Carelog는 디자인 LOCK이 해제됐어(2026-11-24 Owner 승인, 시각 계약만, 제품 의미 계약은 유지). Teal은 2026-12-09 확정됐어(`products.md`).

## 1. 계층과 파일

| 계층 | 파일 (`tokens/`) | 담는 것 | 바뀌는 축 |
|---|---|---|---|
| Primitive | `foundation.tokens.json` | `palette.*`(gray, gray-dark, blue, cyan, teal, green, orange, red, purple, indigo, ink, black-alpha), `space.*`, `radius.*`, `size.*`, `font.*`, `shadow.overlay-*`, `motion.duration.*`(v1.1.0) | 없음 |
| Semantic · Color Mode | `semantic.light.tokens.json`, `semantic.dark.tokens.json` | `color.bg`, `color.surface.*`, `color.text.*`, `color.line.*`, `color.status.*`, `color.scrim`, `shadow.overlay` | 모드 |
| Brand | `brand.<product>.<mode>.tokens.json` (finance, carelog-a, carelog-b × light, dark) | `color.brand.strong / deep / subtle / on-strong`, `color.focus` | 제품 × 모드 |
| Density | `density.comfortable.tokens.json`, `density.compact.tokens.json` | `typography.<role>`(9개 역할), `layout.*`(여백·간격·컨트롤 높이·행 높이) | 밀도 |
| Radius · Layer | `foundation`의 `radius.*`, `shadow.*` | 반경 6개, 그림자는 Overlay만 | 없음 (D3: 밀도와 분리) |

규칙:
- 컴포넌트는 **Semantic·Brand·Density 토큰만** 읽어. `palette.*`를 직접 쓰지 않아.
- `color.status.*`는 `palette.blue/cyan/teal`을 참조하지 않아(D3). Carelog '예정' 레일도 `status.info`야.
- 같은 이름이 두 계층에 있으면 뒤에 해석한 쪽이 이겨. 이름은 계층 사이에 겹치지 않게 설계했어.
- Density는 같은 면적에 들어가는 양(행 높이·글자 크기·간격·컨트롤 높이)만 바꿔. 한 화면에 어떤 정보를 얼마나 둘지는 Density가 아니라 제품이 정해(§10.5). 반응형(화면 크기 배치), 반경, 터치 영역(`size.touch-min` 44)은 바꾸지 않아.

## 2. 해석 규칙 (Resolver 문서, 엔진 아님)

해석 순서는 `foundation → semantic.<mode> → brand.<product>.<mode> → density.<density>`야. 지원 조합은 4개로 제한해(D2).

| # | 조합 | mode | product | density | 상태 |
|---|---|---|---|---|---|
| 1 | Finance Light Comfortable | light | finance | comfortable | 설계 완료, Finance 우선 적용 대상 |
| 2 | Finance Dark Comfortable | dark | finance | comfortable | 설계 완료 |
| 3 | Carelog Light Compact | light | carelog-b (비교: carelog-a) | compact | **Teal 확정**(Owner 2026-12-09, Carelog 계약 canon `carelog-architecture` 4e777ac `contracts/carelog-brand-color.md`). Compact·카드16/컨트롤10 적용 상태는 `products.md` 참조. 디자인 LOCK 해제(2026-11-24 Owner 승인, 시각 계약만, 반경 16/10 적용 승인). 제품 의미 계약은 유지(canon `carelog-architecture` 4e777ac `docs/design-engineering/2026-11-carelog-design-system-application/README.md`) |
| 4 | Carelog Dark Compact | dark | carelog-b (비교: carelog-a) | compact | 설계 대상(다크 브랜드 값은 신규 후보) |

- 지원하지 않는 조합(Finance Compact, Carelog Comfortable)은 만들지 않아. 사용자 밀도 전환 기능도 없어.
- Carelog 3·4의 미확정 값이 1·2를 막지 않아. 1·2는 `brand.finance.*` 파일만 있으면 해석이 끝나.
- Carelog 사용 제약(계약 원문 요지): 연한 Teal 면(`brand.subtle`) 위 글자는 `brand.deep`만 써. `brand.strong` 글자 on `brand.subtle`은 금지(라이트 4.46:1). 다크 기본 버튼은 `#3cb7ab`(`brand.strong`) 배경과 `#0b1220`(`brand.on-strong`) 글자만 써.
- 미리보기에서는 `data-product`, `data-mode`, `data-density` 세 속성으로 같은 순서를 재현했어(`preview/tokens.css`, 수작업 매핑이며 변환 도구 아님).
- DTCG Resolver 2025.10의 `sets`·`modifiers` 형식으로 옮기는 건 후속이야. 형식 원문은 이 세션에서 확인하지 못했어(NOT_VERIFIABLE).

## 3. 네이밍 규칙: 분류.속성.수식어.상태

- 형식은 `분류.속성[.수식어][.상태]`야. 예: `color.text.secondary`, `color.status.danger.fg`, `color.brand.on-strong`, `typography.section-title`, `layout.card-padding`.
- 분류는 color, typography, layout, space, radius, size, font, shadow, palette, motion(v1.1.0)으로 정해져 있어.
- 이름은 쓰임(역할)을 말하고, 값(16px)이나 크기 이름(lg)은 쓰지 않아. 예외는 `space.16`, `font.size.15` 같은 Primitive 눈금이야. 크기 순서가 의미이기 때문이야.
- 상태 수식어는 `hover / pressed / disabled / selected` 중에서 붙여. 지금은 hover·pressed 토큰을 만들지 않았어: 터치 우선이고, 값은 대표 화면에서 필요가 생기면 추가해.
- CSS 변수는 점을 하이픈으로 바꿔: `color.text.secondary` → `--color-text-secondary`.
- v1에서 이름이 바뀐 것: `primary` → `brand.strong`, `primary-deep` → `brand.deep`, `primary-bg` → `brand.subtle`, `error` → `status.danger`, `surface-subtle`/`surface-sunken` → `surface.inset`/`surface.control`, `text-primary` → `text.strong`, `text.body` 신설. 전체 대응표는 `08-change-inventory.md` §1.

## 4. 레이어 (Surface)

| 역할 | 토큰 | 원칙 | 합리적 예외 |
|---|---|---|---|
| 페이지 바탕 | `color.bg.page` | 모든 화면의 바탕. 페이지 머리(제목·메타)는 카드 없이 이 위에 둬 | 브랜드 표현 강도가 "적극"인 화면은 머리를 브랜드 머리 면 위에, 정보 구역을 승인된 옅은 면 위에 둘 수 있어(`docs/rules/decoration.md` §1.2·§1.3) |
| 카드 | `color.surface.card` | 의미 있는 묶음 하나에 카드 하나. 테두리·그림자 없음 | 데스크톱 목록의 선택 행은 `brand.subtle` 면. 선택 상태의 안쪽 2px 테두리(§10.2)도 허용 |
| 카드 안 안내 영역 | `color.surface.inset` | 카드 안 보조 정보(다음 판단 규칙, 정책 안내). **유일하게 허용되는 중첩** | Light에서는 페이지 바탕과 같은 색이야. 그래서 카드 밖에 두면 보이지 않아(제작 피드백 반영). 카드 밖 안내는 면 없이 `t-label` + `t-meta`로 |
| 컨트롤 면 | `color.surface.control` | 중립 버튼, 중립 상태 라벨 | |
| 오버레이 | `color.surface.overlay` + `shadow.overlay` + `color.scrim` | 모달, 바텀시트, 떠 있는 알림. 그림자는 여기만. 선택 상태의 안쪽 2px 테두리는 상태 단서라 그림자가 아니야 | 떠 있는 알림은 `color.scrim` 없음(본문을 가리지 않음, `docs/rules/motion.md` §1.6). 승인된 그림 안의 물체 그림자는 면의 그림자가 아니야(`docs/rules/decoration.md` §3) |
| 카드 안 카드 | 금지 | | |

## 5. 제한된 스케일

- **간격**: 4, 8, 12, 16, 20, 24, 32, 40, 48. 역할은 아래와 같아.

| 역할 | Comfortable | Compact | 관계 |
|---|---|---|---|
| 페이지 좌우 여백 | 16 | 16 | 밀도와 무관 |
| 섹션 사이 | 40 | 32 | 가장 큼: 독립 그룹은 멀리 |
| 섹션 제목 → 카드 | 12 | 8 | 제목은 자기 카드에 붙음 |
| 카드 패딩 | 20 | 16 | |
| 카드 안 그룹 사이 | 20 | 16 | 패딩과 같게 해 카드 리듬을 맞춤 |
| 관련 항목 사이 | 8 | 8 | 가장 작음: 관련 정보는 가깝게 |
| 주·보조 행동 사이 | 8 | 8 | |

- **글자 크기**: 12, 13, 14, 15, 16, 18, 20, 22, 24 (9단계). 12가 하한이야. 하한은 제품 품질 기준이지 WCAG 필수 수치가 아니야.
- **더 큰 제목:** 제목은 화면 목적, 제목 위계, 화면 폭으로 판단해 24보다 클 수 있어. 랜딩·공개 안내, 로그인·가입처럼 할 일이 하나뿐인 화면이 대표 예야. 목록·상세·설정 같은 반복 업무 화면의 기본값은 §6 그대로야.
  - 제목끼리는 페이지 제목이 가장 커. 순서 숫자처럼 제목이 아닌 큰 글자는 제목보다 먼저 읽혀 순서를 헷갈리게 하지 않는지로 판단해.
  - 좁은 화면과 글자 200%에서 넘침·잘림이 없고, 다음 할 일을 밀어내지 않아야 해. 값은 제품 토큰이나 이름 붙인 변수로 둬. 본문 단계와 이 저장소의 토큰은 그대로야.
- **스케일 밖 값**은 예외 사유를 `04-guidelines.md` §5에 기록해(1px 구분선, 아이콘 박스, 미리보기 프레임 폭 등).
- **움직임 시간(v1.1.0)**: `motion.duration.short` 120 · `medium` 200 · `long` 280ms, 3단계 **상한**. 대상별 쓰임·이징(키워드 `ease-out`/`ease-in`)·감소 모드·금지는 `docs/rules/motion.md`가 정해(여기서 다시 정하지 않아).
- 기계적으로 같은 값을 쓰지 않았어: Compact의 제목 간격 8은 촘촘한 업무 화면에서 제목과 카드가 한 덩어리로 보이게 하려고 고른 값이야.

## 6. 타이포 역할

크기, 굵기, 색, 줄높이를 함께 정해. 화면당 `key-value`는 1개까지만 써.

| 역할 | Comfortable | Compact | 굵기 | 색 | 쓰는 곳 |
|---|---|---|---|---|---|
| page-title | 24/32 | 22/30 | 700 | text.strong | 화면의 가장 중요한 문장. 기록 상세에서는 내가 내린 판단 |
| section-title | 18/26 | 18/26 | 700 | text.strong | 카드 밖 섹션 제목 (Carelog LOCK title 18과 같음) |
| content-title | 16/24 | 15/22 | 600 | text.strong | 카드·행의 제목, 버튼 글자 |
| key-value | 22/30 | 20/28 | 700 | text.strong | 화면에서 하나뿐인 핵심 수치 |
| reading | 16/27 | 15/24 | 400 | text.strong | 사용자가 직접 쓴 긴 글 중 **화면의 목적인 글**(판단 이유). 부가 메모는 body |
| body | 15/24 | 14/21 | 400 | text.body | 일반 본문 |
| supporting | 14/20 | 13/19 | 400 | text.secondary | 보조 설명 |
| meta | 13/18 | 12/17 | 400 | text.tertiary | 날짜, 출처, 기준일, 개수 |
| label | 13/18 | 12/17 | 600 | text.secondary | 카드 안 소제목, 라벨-값의 라벨 |

## 7. 행동 위계와 강조 (Action Emphasis) · Delta 갱신

행동의 **의미**(무엇을 하는가)와 **시각 강도**(얼마나 눈에 띄는가)를 따로 정해. 위험 행동은 강도가 낮아도 의미가 사라지면 안 돼.

| 강도 | 클래스 | 언제 | 화면당 |
|---|---|---|---|
| Strong | `btn--strong` | 그 화면에서 **가장 중요한 행동이 분명히 하나**이고, 사용자가 그 행동을 하러 이 화면에 왔을 때. 예: 검토 시작, 판단 기록 쓰기, 기록 완료, 기록 저장 | 0~1개 |
| Subtle | `btn--subtle` | 주 행동이지만 화면의 목적이 읽기·확인에 더 가까울 때, 또는 같은 무게의 선택지가 둘 이상일 때. 예: 복기하기, 일정 추가, 학습 기록 쓰기 | 보통 1~2개 |
| Neutral | `btn--neutral` | 보조 행동, 필터 | |
| Text | `btn--text`, `btn--text-neutral` | 수정·숨기기·더보기·추가·다시 검토하기 | |

- **강도는 화면 종류가 아니라 행동의 중요도로 정해 (원칙, 절대 규칙 아님).** 아래 세 질문에 모두 "예"면 Strong, 아니면 Subtle 이하야.
  1. 이 행동이 화면에서 가장 중요한 하나인가?
  2. 사용자가 이 행동을 하려고 이 화면에 왔는가? (읽으러 온 게 아니라)
  3. 같은 화면에서 자주 반복해 보더라도 이 강조가 피로보다 도움이 큰가?
- **예시(고정 계약 아님):** 입력·결과·업무 처리 화면은 보통 Strong(검토 시작, 판단 기록 쓰기, 기록 완료). 목록과 반복해서 읽는 상세 화면은 보통 Subtle(복기하기, 일정 추가). 단, 상세 화면이라도 그날 꼭 끝내야 하는 행동이 하나뿐이면 Strong이 맞을 수 있어(예: 정리 필요 상태 일정의 "기록 완료").
- **위험 행동:** 숨기기·취소 처리·삭제는 화면에서는 `btn--text-neutral`이나 `btn--danger-text`로 낮춰도 돼. 대신 세 가지를 반드시 지켜. (1) 라벨이 결과를 말해("숨기기", "취소 처리"). (2) 확정은 항상 확인 모달에서 `btn--danger-strong`으로 해. (3) 모달 문구가 되돌릴 수 있는지를 말해.
- **Strong 예외:** 확인 모달의 확정 버튼은 화면 Strong 수에 넣지 않아.
- **고정 하단:** Strong 1개, 1줄까지만 둬. 두 번째 선택지는 내용 카드 안에 Subtle로 둬.
- **상태:** Loading은 라벨 유지 + 스피너 + 클릭 막기. Disabled는 버튼·입력칸 모두 `surface.control` + `text.tertiary`이고(잠긴 값과 라벨을 읽을 수 있게), 이유는 옆 `t-meta`로 써. 예외는 둘뿐이고 `text.disabled`를 써: 선택 칩(`docs/05-specs.md` §3a), 그리고 배경 없는 글자 버튼(Text, 면 없음). 글자 버튼에 회색 면을 깔면 누를 수 있는 Neutral 버튼처럼 보여서야. 대비는 카드 위 라이트 3.04, 다크 3.61이고, 놓는 면에 따라 라이트 페이지 바탕·안내 영역(`surface.inset`)에서 2.76, 다크 창(`surface.overlay`)·안내 영역에서 3.25까지 내려가. 모두 4.5보다 낮으니 꼭 읽어야 하는 내용은 옆 이유 글에 둬(Owner 승인 2026-12-22). Focus는 2px `color.focus`, offset 2.

## 8. 정보 배치 패턴 (기존 12개 재사용)

| 패턴 | 사용 | 회피 | 예외 |
|---|---|---|---|
| 페이지 머리 | 화면당 1개. 메타 → 제목 → 보조 한 줄 | 카드에 넣기 | 목록 화면은 보조 줄 생략 |
| 섹션 제목 + 카드 | 독립 그룹마다 | 제목만 있고 카드 없는 섹션, 카드만 있는 섹션 남발 | 첫 입력 카드처럼 화면 머리가 제목 역할을 하면 섹션 제목 생략 |
| 라벨-값 | 짧은 값은 `kv-row`(값 오른쪽 정렬), 긴 값은 `kv-stack` | 고정 폭 라벨 열(한국어 라벨이 끊김) | |
| 핵심 수치 | `key-value` 1개 + 메타 | 여러 수치 동시 강조 | |
| 상태 + 다음 행동 | 상태 라벨(텍스트) + 한 문장 + 행동 | 색만으로 상태 표시 | |
| 목록 + 상세 | 폰: 새 화면 + 복귀 위치 유지. 데스크톱: 목록 \| 상세 2-pane | 데스크톱에서 폰 카드 늘리기 | |
| 기록 흐름 | 타임라인(원래 기록 → 새 복기, 방문 기록) | 원본 수정처럼 보이는 표현 | |
| 보조 안내 | 카드 안 `inset` 또는 섹션 끝 `t-meta` 한 줄 | 아이콘 + 색 면 + 테두리 중립 안내 | 위험·오류는 상태색 라벨 + 문장 |
| 입력·검증·오류 | 필드 아래 오류 문장(무슨 일 / 왜 / 다음 행동) | 토스트만으로 오류 알림 | |
| 빈·로딩·실패·재시도·충돌 | 입력 보존 문장 + 재시도 | 입력 지우기, 자동 덮어쓰기 | |

## 9. Density와 Responsive

| | Density | Responsive |
|---|---|---|
| 무엇 | 같은 면적에 들어가는 양: 행 높이, 글자 크기, 간격, 컨트롤 높이 | 화면 크기별 배치(1단, 레일, 2-pane) |
| 축 | 제품에 고정(Finance Comfortable, Carelog Compact) | 화면 폭 |
| 바꾸지 않는 것 | 반경, 터치 영역 44, 색 | 토큰 값 |
| 구간 | | **공통 기본 권고일 뿐이야.** 0~767 하단 탭, 768~1099 좁은 레일, 1100 이상 사이드 내비 + 필요할 때만 2-pane. **제품 Host와 기존 계약이 우선해(rc2, Sol MAJOR-03):** Finance Tablet Portrait의 상단 내비게이션 등 Finance 기존 Host 배치를 보존해. Carelog 2단은 둘로 나눠: 임계값(가로이면서 사용 폭 1100px 이상, 80px 레일 포함 실제 1180px 화면)은 시각 규범이고, 라우트별 2단 구성(무엇을 나란히 보이는지)은 Carelog 제품 의미 계약이야(carelog-architecture `03-screen-specs.md`). 임계값과 2단 구성 모두 기존 LOCK을 그대로 유지하고, 값 변경은 Owner 확인 대상이야(carelog-fe `docs/design/carelog/README.md`). 폭 기준 전환은 Owner 결정 대기 |
| 320 CSS px | | 모든 폰 화면이 가로 스크롤 없이 표시됨(Reflow 1.4.10, 재현 환경 검증) |

## 10. 표현 강도 규칙: B·C 통합 (Delta, Owner 방향 확정)

B와 C는 두 시스템이 아니라 **같은 토큰·컴포넌트로 만드는 두 가지 표현 강도**야. 전용 테마, 토큰, 컴포넌트는 따로 두지 않아.

- **용어(rc2, Fable M3):** 제품 정본 용어를 따라 "판단 기록", "학습 노트"를 써. "학습 기록"은 쓰지 않아.
- **기본 표현 Calm(B):** 차분한 그룹, 섹션 제목 + 카드, 라벨-값, 연한 버튼이나 중립 버튼
- **강조 표현 Emphasis(C):** 핵심 콘텐츠와 중요한 행동에만 씀. 큰 제목, 읽기용 글, 핵심 수치, Strong 버튼, 타임라인

화면 단위로 고정하지 않아. 같은 화면 안에서도 영역마다 중요도로 정해.

### 10.1 Content Hierarchy: 영역마다 셋 중 하나

| 단계 | 판단 기준 | 표현 | 화면당 |
|---|---|---|---|
| Key (C) | 이 화면에 온 이유, 또는 사용자가 직접 쓴 판단·결과 | 페이지 머리 문장(`t-page-title`), 읽기용 글(`t-reading`), 핵심 수치(`t-key-value`), Key Block(카드 맨 위 + 상태 라벨 + 주 행동) | 1~2 영역 |
| Standard (B) | 판단에 필요한 일반 정보 | 섹션 제목 + 카드, `kv-row`·`kv-stack`, `t-body` | 나머지 |
| Supporting (B) | 출처, 시각, 정책, 저장 규칙 | `t-meta`, 카드 안 `inset` | 섹션당 1문장 |

- **K1에서 세는 것(영역 단위, 안에 겹친 요소는 한 영역):** `t-page-title` 1개, `t-reading` 블록, Key Block 패턴(`.key-block`, 안의 `t-key-value` 포함), 블록 밖 `t-key-value`, 함께 남길 항목 고르기 구역(Select Chip 묶음). **세지 않는 것:** 버튼(행동은 §7로 따로 정해), 메타·라벨, 상태 라벨, inset.
- 큰 제목(`t-page-title`)은 화면에 하나만 써.
- 핵심 수치는 하나 이하로 써.
- 같은 화면에 Key가 둘이면, 둘째는 Key Block으로만 표현하고 큰 글씨를 쓰지 않아. §5 "더 큰 제목"을 쓰는 화면은 둘째 제목을 페이지 제목보다 작게 두면 돼. 제목이 아닌 큰 글자도 §5로 판단해.

### 10.2 Surface Hierarchy

- 페이지 머리는 바탕 위에 둬(브랜드 머리 면 예외는 §4). 브랜드 머리 면에는 이 화면의 첫 행동 하나를 둘 수 있어. 강도는 §7을 따라. 머리 안에는 작은 보조 행동 하나(Neutral·Text small)를 둘 수 있어. 예: "AI에게 물어보기", 관찰한 토스 화면의 "영수증 보기".
- Standard 그룹은 카드로 둬.
- Supporting은 카드 안 `inset`이나 메타로 둬.
- 기록 흐름(원래 기록 → 복기, 방문 기록)에만 타임라인을 써. 일반 목록은 `list-row`야.
- 선택 상태는 `brand.subtle` 면으로 표시해. 면만으로는 부족해서 안쪽 2px 테두리(inset ring, `brand.strong`)를 같이 둬. 안쪽 테두리는 `box-shadow`로 그려서 레이아웃 크기를 바꾸지 않아. `brand.strong`은 비텍스트 대비 3:1 이상이어야 해.
- 글자 굵기 차이(선택 700, 미선택 500)는 함께 쓸 수 있어. 색만으로 선택을 알리면 안 돼(WCAG 1.4.1). 이 굵기 허용은 선택 라벨에만 적용해(type-label 600에서 한 단계 올림), 다른 요소에는 넓히지 않아.
- 근거: carelog-fe#88.

### 10.3 Visual Rhythm

§5 간격 역할 그대로야. Key 영역은 섹션 간격을 늘리지 않아. 강조는 크기·굵기·위치로만 해. 브랜드 표현 강도가 "적극"인 화면은 승인된 브랜드 색 면도 강조에 쓸 수 있어. 수와 세기는 `docs/rules/decoration.md` §1.3으로 판단해.

#### 평면적으로 보일 때: 강약 고르기 (권장)

> main에 병합된 때부터 정식이야(승격 조건: Owner 병합 승인). 새 토큰과 새 검사는 없어. 이 절은 다른 규칙의 예외를 만들지 않아.

화면이 밋밋하면 그림자나 카드를 더하기 **전에** 1~3을 차례로 봐. 똑같은 상자에 그림자를 넣으면 모두 똑같이 떠 보일 뿐이야.

1. **주인공은 하나야.** 머리 제목 다음으로 지금 할 일이 가장 크고 먼저 보여야 해. 나중에 찾아볼 내용은 더 작고 조용하게 둬. 개수와 큰 글씨는 §10.1 Key 규칙 그대로야.
2. **모양은 내용의 성격을 따라.** 성격이 다른 내용을 같은 상자에 담지 않아. 성격이 같으면 같은 모양을 써. 상자가 꼭 필요하지 않은 내용은 상자 없이 둬. "상자 없이"는 §10.2의 카드 묶음은 그대로 두고, 그 안에서 항목마다 상자를 또 만들지 말라는 뜻이야.

   | 내용 | 어울리는 모양(출발점) |
   |---|---|
   | 순서(따라 하는 단계) | 번호 목록. §10.2의 타임라인(기록 흐름)이 아니야 |
   | 복사할 값 | 값과 복사 버튼이 붙은 면 |
   | 말로 건넬 문장 | 말하는 모양 |
   | 설명 | 따로 상자를 두르지 않은 글 |
   | 목록 | 줄 |
   | 꼭 알아야 할 주의 | 다른 내용과 겹치지 않는 한 가지 모양. 글로도 주의라고 알려 줘 |

3. **바탕과 면을 밝기 층으로 나눠.** §4의 면과 자리를 지켜(적극 화면의 승인된 옅은 면 포함). 층은 묶음을 나누는 데 쓰고, 강조는 이 절의 첫 문단을 따라. 그림자는 §4대로 실제로 떠 있는 것에만 써.
4. **입체 그림은 마지막이야.** 첫인상을 만드는 한 곳에만 두고, 지금 할 일을 아래로 밀어내지 않게 해. 쓸 수 있는 화면, 개수, 높이, 색은 `docs/rules/decoration.md`가 정해. 거기서 안 되면 그림 없이 1~3으로 끝내.

**화면마다 세기가 달라.** 소개·안내 화면에는 1~3을 뚜렷하게 써. 표·목록이 많은 업무 화면에는 약하게 써: 1은 §10.5의 Key로 충분하고, 같은 성격의 행은 같은 모양이어야 비교하기 쉬워. 여기서 "소개·안내 화면"은 강약의 세기만 말해. 움직임을 쓸 수 있는 화면은 `docs/rules/motion.md` §1.12, 색 면과 그림을 쓸 수 있는 화면은 `docs/rules/decoration.md` §1.3을 따라.

**공통은 위의 판단 순서까지야.** 어떤 모양과 색으로 보여 줄지는 제품이 정해(`docs/11-integration-architecture.md` §1.3). 예를 들어 진한 초록 면과 연두 말풍선은 Dev AI의 표현이야. 다른 제품이 따라 할 필요가 없고, 이 절이 그 색이나 면의 사용을 승인하는 것도 아니야. 승인된 색과 화면은 `docs/rules/decoration.md` §1.3에 있어.

**예: Dev AI 가이드 시안의 전과 후** (비규범 시안 `docs/proposals/2026-12-ds-v2/first-run-depth/README.md`. 이 경로에 없으면 아직 병합 전이야)

이 시안의 진한 머리 면은 `docs/rules/decoration.md` §1.2의 "정보를 담은 브랜드 머리 면"이야. 면을 쓴 자리와 모양을 나눈 방식을 봐. 글자 크기는 숫자를 따라 하지 말고 §5 "더 큰 제목"으로 판단해.

| | 전 | 후 |
|---|---|---|
| 주인공 | 절 제목이 모두 같은 크기 | 맨 위의 첫 질문 하나 |
| 모양 | 흰 면에 얇은 테두리인 상자 12개. 질문과 목록이 똑같이 보임 | 그런 상자 0개. 질문은 말풍선, 순서는 번호와 선, 목록은 줄 |
| 그림자 | 상자에 없음 | 그대로 없음 |

상자 수는 14개에서 15개로 줄지 않았어. 달라진 것은 모양이 성격을 따른다는 점이야. 대신 시작 순서가 아래로 내려가고 화면이 길어졌어.

**근거의 한계 `[가설]`:** 한 제품의 안내 화면 두 개를 비교해 얻은 판단이고, 사용자 평가는 없어. "같은 모양의 상자는 이어서 3개까지", "밝기 층은 네 개까지" 같은 숫자는 그 시안에서 나온 시작값이야. 검수에서 이 숫자로 FAIL을 내지 않아.

### 10.4 체크 3종 구분 (Finding 3)

| 의미 | 컴포넌트 | 모양 | 상호작용 | 접근성 |
|---|---|---|---|---|
| 지금 바꿀 수 있는 켜기·끄기 (검토 시작의 "내가 확인할 것", 결과의 "당시 검토 맥락도 함께 남기기") | `.checkbox` (button role=checkbox) | 22px 각진 상자, 체크하면 `brand.strong` 채움 | 누르거나 Space로 켜고 끔 | `aria-checked` |
| 완료된 검토 상태 (결과 화면, 저장된 맥락) | Status Display (`.check` + `.mark`). **Choice가 아니라 Status / Indicator 계열** | 원 안의 체크(`status.neutral.bg` = `surface.control` 별칭), 미확인은 빈 원 + "아직 확인하지 않았어요" | 없음 (읽기 전용) | 컨트롤 아님. 상태를 텍스트로 씀 |
| 기록에 함께 남길 사실 고르기 | `.select-chip` (button aria-pressed). 4개 이상이면 `.select-chip--quiet` | 알약 모양. **라벨은 항상 "함께 남기기"**. 켜짐은 체크 아이콘 + Subtle 면(quiet는 꺼짐이 텍스트 강도) | 누르거나 Space·Enter로 켜고 끔. 요약 문장이 바로 바뀜. 맥락 포함을 끄면 `aria-disabled` + 이유 문장 연결 | `aria-pressed`, `aria-labelledby`(라벨 + 사실 문장), 비활성 이유는 `aria-describedby`, 요약은 `aria-live="polite"` |

### 10.5 Composition Patterns

이 표는 **출발점**이야. 제품 배치를 한 모양으로 정하지 않아(Owner 승인 2026-12-23, 책임 표는 `docs/11-integration-architecture.md` §1.3).

- **바꿀 수 있는 것:** "기본" 칸의 배치. 제품이 이유 네 가지(사용자가 하려는 일, 고른 배치, 버린 대안, 375 재배치)를 화면 README나 승인된 제품 문서에 적고 바꿔. 다른 제품과 다르다는 것만으로는 이유가 아니야.
- **그대로인 것:** 접근성, 상태 의미, 토큰 이름과 값, 컴포넌트 구조와 동작, 안전 계약(`docs/11` §2.3), 행동 강도(§7), Key 규칙(§10.1), 제품에 고정된 지원 밀도 조합(§2), `docs/rules/`의 필수 규칙 전부(저장 결과와 중복 저장 방지, 움직임과 불러오는 화면, 폭, 두 칸 동작, 문구, 날짜, 장식), 아래 표에 이미 정해 둔 행동의 위치·문구. 정보의 양과 순서를 바꾸는 것은 Density 조합을 새로 만드는 게 아니야.

| 화면 유형 | 기본 | Key로 강조하는 것 | 주 행동 강도 |
|---|---|---|---|
| 목록 (예: Finance 저널, Carelog 고객 목록. 두 제품이 같은 배치일 필요는 없어) | B: 작은 머리, 검색, 칩, 행에서 시작. 한 행에 둘 정보와 묶는 기준은 제품이 정함 | 없음 (상태 라벨만) | 추가: 머리 오른쪽 Subtle 작은 버튼. Strong 없음 |
| 기록 상세 (저널 상세) | B: 맥락·근거 카드 | 내 판단 문장(머리), 내가 쓴 이유(reading). 복기 흐름(타임라인)은 Key로 세지 않는 제품 특화 구조 | 복기하기: Subtle, **복기 섹션 맨 위**. 1건 이상이면 복기 목록보다 위, 0건이면 섹션 첫 카드 안에서 빈 상태 문장 바로 다음(빈 상태 패턴: 무슨 상태인지 → 행동) |
| 입력 (검토 시작) | B: 이어쓰기·최근 기록 | 질문 입력 | 검토 시작: Strong |
| 결과 (검토 결과) | B: 확인할 것·사실·해석·모르는 것을 같은 무게로 | 원래 질문(머리), 판단 기록에 함께 남길 사실 고르기 | "판단 기록 남기기": Strong (하단 고정). "학습 노트로 남기기": Subtle, **별도 카드**(검토 맥락이 붙지 않는 독립 초안). 사실 선택과 맥락 포함은 **판단 기록에만** 적용돼. 여기서 고르고 작성 화면에서 최종 확인·수정, 실제로 남는 건 기록을 저장할 때. CTA 문구는 정본 그대로이고 "쓰기"로 바꾸는 안은 Owner 결정 후보야 |
| 업무 상세 (고객 상세) | B: 메모, 방문 타임라인 | 다음 일정(Key Block: 시각 key-value + 상태 + 주 행동) | 일정 추가: Subtle (다음 일정 블록 안) |
| 업무 처리 (일정 상세) | B: 일정 정보 라벨-값 | 상태 + 해야 할 일 | 기록 완료: Strong (하단 고정) |
| Key Block 패턴 | 컴포넌트가 아니라 **패턴**이야: 카드 맨 위에 상태 라벨 + 핵심 정보(key-value 또는 content-title) + 주 행동을 묶는 배치. `.key-block`은 간격만 정하는 보조 클래스야 | | |
| 설정 | B 전부 | 없음 | Strong 없음 (저장 시점이 있을 때만 Strong) |

Light와 Dark에 같은 규칙을 적용해. 모드마다 다른 것은 토큰 값뿐이야.
