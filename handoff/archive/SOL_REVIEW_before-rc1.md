# 독립 검수 자료 (Fable · Sol High): Ranikun Labs Design System vNext-2 + Delta

- 작성: Design Architect 세션, 2026-11-24
- 검수 대상: (A) 게시본 v1.1 수정 26개와 그 검증 결과, (B) vNext-2 상세 설계 초안(게시본에 아직 적용하지 않음)
- 이 파일 하나만 읽어도 판단할 수 있게 핵심 내용을 옮겨 적었어. 자세한 내용은 같은 폴더 묶음(`ranikun-ds-vnext2/`)의 파일 경로로 표시했어. 캔버스를 열 필요는 없어.
- 상태 표기: CONFIRMED / SNIPPET / UNKNOWN / NOT_VERIFIABLE / NOT_RUN. 판정 표기: READY / CHANGES_REQUIRED / BLOCKED.

---

## 0. 한눈에 보기

| 묶음 | 판정 | 한 줄 |
|---|---|---|
| A 게시본 v1.1 (26개) | **READY** (게시 완료) | 계약 문구 수정 2건, 12px 하한, Carelog B안 표시, Finance 시안 대조, 검증. 게시본 검증 전 항목 통과 |
| B 토큰 구조 (DTCG) | **CHANGES_REQUIRED (경미)** | 6조합 해석 오류·불일치 0, 대비 미달 0. 단 DTCG 세부 형식은 원문 미확인(NOT_VERIFIABLE)이라 원문 대조가 필요 |
| B 시각 디자인 (추천 C) | **READY (Owner 승인 대기)** | 후보 3개 비교에서 C 추천. 6화면 × Light·Dark로 넓혀도 같은 문법이 유지됨 |
| 캔버스를 vNext-2로 교체 | 대기 | Sol 검수 + Owner 승인 후 `prompts/sonnet-apply.md`로 진행 |

---

## D. Delta 개선 (v1 확정 전 마지막 주요 작업, 2026-11-24): 먼저 읽을 곳

### D.0 검수자별 범위

| 검수자 | 범위 | 먼저 볼 자료 |
|---|---|---|
| Fable | 전체 제품 목표, 시각적 완성도, 디자인 철학, 장기 재사용성, 과설계·누락 | `images/compare-delta-{light,dark}.png`, `compare-screens-*.png`, `docs/02` §10, `docs/09` §5, `docs/01` |
| Sol High | DTCG 규격, 제품 기능 계약, 접근성, 기존 Finding 해결 여부와 검증 근거 | 아래 D.2 표, `tokens/`, `verification/`, `docs/05` §3a·§3b, `docs/06` |

- 메인 세션의 공식 디자인 스킬 기반 보강 검토는 별도로 진행해. 이 세션은 공식 디자인 스킬을 사용하지 않았어(§7.1).

### D.1 B·C 통합 최종 추천

- B와 C는 두 시스템이 아니라 **같은 토큰·컴포넌트로 만드는 두 가지 표현 강도**야.
- 기본은 차분하게(B) 표현해. 화면에 온 이유가 되는 콘텐츠(Key, 화면당 1~2 영역)와 그 화면을 끝내는 행동에만 강하게(C) 표현해.
- **Strong은 완료 화면에서만 0~1개 써.** 탐색·상세 화면의 주 행동은 Subtle로 해(`docs/02` §7, §10).
- **위험 행동:** 화면에서는 강도를 낮춰도 돼. 대신 라벨은 결과를 말하고, 확정은 확인 모달에서 danger-strong으로 해.
- **추가한 것:**
  - 새 토큰과 새 테마: 0개
  - 새 컴포넌트 클래스: `.checkbox`, `.select-chip`, `.key-block`
  - 채택한 보강 후보: `.chips`, `.list-row.sel`, `.sr`

| 우선 화면 | 기존 C안 | Delta |
|---|---|---|
| Finance 저널 상세 | 하단 고정 Strong "복기하기" | 복기 카드 안 Subtle. 맥락 카드는 차분하게, 고정 안내는 inset |
| Finance 검토 결과 | 제목 "검토 결과" + 원래 질문 섹션, 사실 선택 없음 | 제목 = 원래 질문, 사실마다 "남기기" 선택, 맥락 포함 체크박스와 즉시 갱신되는 요약 |
| Carelog 고객 상세 | 하단 고정 Strong "일정 추가" | 다음 일정 Key Block(상태 + 핵심 시각 + Subtle 일정 추가) |

영역별 "왜 차분하게 / 왜 강하게" 근거는 `docs/09` §5에 있어.

### D.2 기존 Finding 해결

| # | Finding | 해결 | 근거 | 검증 (주체 · 종류) |
|---|---|---|---|---|
| 1 | DTCG letterSpacing em 단위 6건 | px로 변경(em × 글자 크기, 시각 동일). 원래 em 값은 `$description`에 기록 | `tokens/density.*`, `docs/08` §7 | 이 세션 Haiku · 정적: em 잔존 0, CSS 자간·굵기 108건 일치. 규격 원문 대조는 NOT_VERIFIABLE |
| 2 | 확인된 사실 선택 저장 UX | 사실을 읽는 자리에서 Select Chip으로 고름. 맥락 포함 체크박스, 남는 것·남지 않는 것 요약을 즉시 갱신 | `docs/05` §3b, `fin-result-d-*` | 이 세션 Haiku · **상호작용**: 26/26 PASS(클릭, Space, Enter, 맥락 끔·켬, 선택 복원, aria-live, Tab 순서, 고정 하단 가림 0). 작성 화면 단계는 NOT_RUN |
| 3 | 검토 중 체크 / 완료 상태 / 사실 선택 구분 | Checkbox(role=checkbox), Status Display(컨트롤 아님), Select Chip(aria-pressed)으로 분리 | `docs/02` §10.4, `docs/05` §3a | 이 세션 Haiku · 정적: 역할 혼용 0 |
| 4 | Carelog 기존 기능 보존 | 고객 목록 "고객 추가"(Subtle small), 일정 상세 "메모 수정", 메모 저장 실패 유지 | `care-list-*`, `care-event-*` | 이 세션 Haiku · 정적 문자열 PASS |
| 5 | 정적 검증과 상호작용 검증 구분 | 모든 결과에 정적·상호작용·미실행을 표기. QA V1 추가 | `docs/06`, 이 절 | |
| 6 | 토큰과 CSS 일치 검증 보강 | 굵기·자간 변수를 추가하고 check.py로 대조 | `verification/token-compare.md` | 이 세션 Haiku · 정적: 색·치수·행간 77 × 6조합, 굵기·자간 108건, 불일치 0. 이 파일의 옛 섹션 "CSS variables with no DTCG counterpart"는 갱신 전 출력이라 굵기·자간을 대응 없음으로 표시해. 새 섹션이 정답 |
| 7 | 자체 검증과 독립 검수 구분 | 모든 검증 주체를 "이 세션"으로 표기. QA V2 추가. 독립 검수는 Fable·Sol이 처음 | §7.1, 이 표 | |
| 8 | 기존 미확인 항목·정책 결정 유지 | §7 NOT_RUN·NOT_VERIFIABLE, §9 Owner 결정을 그대로 둠 | | |

### D.3 Delta 검증 요약 (전부 이 세션 내부 실행, 독립 검증 아님)

| 검증 | 종류 | 결과 |
|---|---|---|
| Delta 6화면 + 고친 4화면 × 393·375·320 | 정적 렌더 | 가로 넘침 0, 렌더 대비 미달 0, 24px 미만 대상 0, JS 오류 0 |
| 데스크톱 2개 (1360) | 정적 렌더 | 같은 결과. 규칙에 맞춰 Strong 0, 큰 제목 1로 고침 |
| 토큰 6조합 해석 · 대비 35 × 6 | 정적 계산 | 오류 0, 미달 0 |
| 사실 선택 상호작용 (Light·Dark) | 상호작용 (에뮬레이터) | 26/26 PASS |
| 정적 QA (21파일: 큰 제목·핵심 수치·Strong·체크 역할) | 정적 | 위반 0. 기준선 C안 파일(care-customer-dark)은 비교용이라 제외 |
| 계약 문자열 | 정적 | 처음 실행에서 FAIL 2건: 요약 문구가 "남지 않아요"로 다름. "검토 전체는 저장되지 않아요"로 고침. 재확인은 Architect가 grep으로 함(두 파일 모두 포함) |
| NOT_RUN | | 스크린리더, 실기기, 색각, 200% 확대, 실기기 2.4.11, fin-result-d 밖 화면의 상호작용, 작성 화면 |

### D.4 독립 검수에서 특히 봐 줘

1. **Fable:** 기본 차분 + 핵심만 강조 규칙이 실제로 덜 피로하고 더 명확해 보이는가?
   - Delta 저널 상세에서 진한 버튼을 없앤 것이 핵심 순환(복기)을 약하게 만들지 않는가?
   - 규칙(§10)이 과설계는 아닌가?
2. **Sol:** letterSpacing px 표기와 typography 복합 타입이 DTCG 2025.10 원문과 맞는가?
3. **Sol:** 사실 선택을 결과 화면에서 하는 것이 FROZEN §7과 Guard 3에 맞는가? 통합 시안은 작성 화면에서 골라.
4. **Sol:** Select Chip의 투명 터치 확장(시각 36 → 44)이 2.5.8 판정에 맞는가?

---

## 1. A: 게시본 v1.1 결과

- 캔버스: https://claude.ai/artifact/BT6c7c5PNY8RQYLaxWuXgU , 버전 id `1795500023-8f64`
- 바꾼 파일: 26개 + 인덱스 `lastChange`
  - `02-token-contrast.md`, `03-components.md`, `06-screens.md`, `08-decision-log.md`, `README.md`
  - `components/bundle.css`
  - Modal preview
  - Finance 화면 README 7개와 preview 5개
  - Carelog 화면 preview 7개
- 변경 전후:

| 위치 | 전 | 후 | 근거 |
|---|---|---|---|
| Finance 검토 결과 3화면 | "검토 전체가 아니라 질문과 내가 확인한 상태만 기록에 붙어요." | "질문과 확인 상태는 항상, 확인된 사실은 내가 고른 것만 기록에 붙어요. 검토 전체는 저장되지 않아요." | FROZEN §7 선택 항목(사용자가 보존한 Fact와 source/as-of), Guard 3 |
| Finance 검토 시작 2화면 | 문장 없음 | "이어쓰기하면 지금 쓴 질문은 저장된 초안으로 바뀌어요." | 입력 유지, 자동 덮어쓰기 금지 |
| Modal 교체 예시 | "기존 초안 유지" | "취소 (입력 유지)" | 버튼 의미가 모호했음 |
| bundle.css 좁은 레일 | 11px | 12px | 12px 하한 규칙 위반 |
| Carelog 화면 7개 부제 | 미확정 표시 없음 | "B안 적용 예(미확정)" | LOCK 값은 기준선, 변경은 비교안으로만 |
| Finance "기존 대비" 서술 3건 | 구조 추정 | 실제 시안 대조로 교체하고 v1 서술 철회 | v2·통합 클릭 시안을 문구·구조로 대조 |
| Carelog 다크 해소 주장 | "최저 5.21" | Finance 기반 수치임을 밝히고 Carelog는 UNKNOWN | 정직성 |

- 게시본 검증 (Haiku 하위 에이전트, 게시본 기준):
  - sha256: 27개 모두 일치
  - 미리보기 80회(40개 × Light·Dark): JS 오류 0, 폰트 80/80, 렌더 대비 미달 0
  - 폰 6화면 가로 넘침: 375에서 0, 320에서 0
  - Modal 9단계 전부 통과
  - 계약 문자열: 전부 통과
  - 대표 화면 밖 기능(온보딩 "시작하기", 로그아웃, 인증 실패, 지연 응답, 숨긴 기록 목록)은 "Finance 전체 적용 시 검증"으로 분류
  - Carelog 부제 표시는 실제 7개야. 에이전트 보고의 "8개"는 계수 오류
- 캔버스 결정 로그 §11은 v1.1 내용 그대로야. B 설계를 반영해 §11을 갱신하는 일은 승인된 26개 범위를 넘어서 게시하지 않았어. 이 파일이 그 갱신본 역할을 해. 캔버스 반영은 vNext-2 적용 때 함께 해.
- 참고: 게시 결과 안내에 이 캔버스가 "링크가 있는 사람 누구나 읽기 가능"으로 표시됐어. 이번 작업에서 공유 설정은 바꾸지 않았어. 공유 범위는 Owner가 Share 메뉴에서 확인해.

---

## 2. B: 시각 원인 분석 요약 (`docs/01-visual-critique-and-candidates.md`)

게시본을 직접 렌더해서 찾은 **실제 문제** 9개와 해결 방법이야.

| # | 문제 | 해결 |
|---|---|---|
| P1 | 메타데이터까지 배지로 만듦 (저널 상세에서 "판단 기록"이 3번, "예시 데이터" 배지가 2개) | 배지는 상태에만 쓰고, 메타는 텍스트로 |
| P2 | 브랜드색이 5곳 이상 (채운 체크박스 포함) | 브랜드색은 3곳 이하. 체크 표시는 중립색 |
| P3 | 하단에 버튼 4개가 다툼 | 진한 버튼(Strong)은 화면당 1개 |
| P4 | 제목만 든 카드 | 페이지 머리를 카드 밖 바탕 위에 둠 |
| P5 | 큰 글씨가 두 곳으로 갈리고, 긴 글 줄높이가 1.47 | 타이포 역할 9개. 사용자가 쓴 글은 reading 16/27 |
| P6 | 96px 고정 라벨 열에서 "맥/락", "질/문"처럼 한 글자씩 끊김 | 짧은 값은 kv-row, 긴 값은 kv-stack |
| P7 | 같은 안내 문장 반복, 중립 안내에도 아이콘·색 면·테두리 | 안내는 섹션당 1문장. 중립 안내는 inset |
| P8 | 섹션 간격 32와 카드 안 간격 12~20의 차이가 작음 | 섹션 간격 40 |
| P9 | 판단 기록 화면에 학습 기록 예시가 섞임 | 학습 기록 예시는 학습 기록 상세로 분리 |

**취향 차이라 유지한 것:** Finance 파랑, Pretendard, 카드 반경 16, 쿨 중립 배경, 다크의 어두운 on-primary.

**토스 관찰:** 마스킹 원본 이미지는 이 세션에 첨부되지 않았어. 메인 세션이 정리한 관찰만 받아 판단했어(NOT_VERIFIABLE). 공식 가이드는 NOT_FOUND라서 "관찰한 원칙"으로만 적었어.

---

## 3. B: Finance 저널 상세 후보 비교

- **이미지:**
  - `images/compare-journal-light.png`, `images/compare-journal-dark.png`
  - 개별 화면: `images/cand/journal-{A,B,C}[-dark]-{393,375}.png`
- **소스:** `preview/candidates/build_candidates.py` (합성 데이터 1벌을 공유해서 세 후보를 생성)
- **같은 조건:**
  - 기능, 데이터, 문구, 상태(복기 1건, 맥락 저장, 질문 2개), Finance 테마, 폭 393·375가 모두 같아
  - 정보는 하나도 빼지 않았어

| | A 기존 정제 | B 관찰한 정보 계층 | C 추천 |
|---|---|---|---|
| 구성 | 제목 카드 + 카드 5개 | 대상명 머리 + 첫 카드에 버튼 묶음 | 머리 = 내 판단 문장. 이유와 질문을 한 카드에, 복기는 타임라인 |
| 강조 | 진한 버튼 1개(화면 중간), 브랜드색 5곳 | 진한 버튼 0, Subtle + Neutral 2열 | 진한 버튼 1개(하단 고정), 나머지는 텍스트 버튼 |
| 높이 393 | 1678 | 1589 | 1471 |
| 카드 / 배지 | 5 / 2 | 4 / 0 | 3 / 0 |
| 넘침·대비 미달·24px 미만 대상 | 0 | 0 | 0 |
| 판단 | 템플릿처럼 보임. 위계가 납작함 | 깔끔함. 단 "질문 추가"가 질문 목록과 다른 카드에 있고, 맥락 요약과 상세가 중복됨 | 제품 순환(판단 → 이유 → 복기 → 근거)과 화면 순서가 같음. 원본 보존이 구조로 보임 |

- **추천: C.**
  - B에서 가져온 것: 진한 버튼을 아끼는 강조 규칙, 짧은 값 오른쪽 정렬, inset, 섹션 간격 40.
  - Trade-off: 진한 버튼 1개 때문에 관찰한 토스 화면보다 브랜드가 조금 더 드러나. 클래스 하나로 Subtle로 되돌릴 수 있어.

---

## 4. B: 추천안 재사용성 (`docs/09-reuse-validation.md`)

- **이미지:**
  - `images/compare-screens-light.png`, `images/compare-screens-dark.png`: 6화면
  - `images/compare-carelog-brand.png`: Carelog A 대 B
  - `images/screens/*`: 320·375·393, 데스크톱 1360
- **결과:**
  - 같은 토큰·컴포넌트로 두 제품 6화면 × Light·Dark를 표현했어
  - Carelog Compact 밀도가 자연스러움
  - 데스크톱은 2-pane과 보조 열로 다시 구성함
  - 320·375·393 넘침 0, 대비 미달 0, 24px 미만 대상 0
- **제작 후 Architect가 고친 것:**
  - 검토 시작: 제목 중복을 없애고 입력을 먼저 둠
  - 검토 결과: 고정 하단의 진한 버튼 1개만 남김
  - 예정·준비됨: 라벨 하나로 합침
  - 탭: 아이콘 추가
  - 정책 고지 복원
- **남은 과제:**
  - 검토 결과 화면이 393에서 1695px로 길어
  - "AI에게 물어보기" 계약 확인
  - Carelog Dark Teal 위 글자색 결정

---

## 5. B: 토큰 구조 (실제 파일 `tokens/*.tokens.json`, 11개)

```
foundation → semantic.<light|dark> → brand.<finance|carelog-a|carelog-b>.<light|dark> → density.<comfortable|compact>
지원 4조합: Finance L·Comfortable, Finance D·Comfortable, Carelog L·Compact, Carelog D·Compact
```

예시 1. `brand.carelog-b.dark.tokens.json`의 color 부분 (Carelog Dark Teal 후보):

```json
{"$type":"color","brand":{"strong":{"$value":"{palette.teal.dark-strong}"},"deep":{"$value":"{palette.teal.dark-deep}"},
 "subtle":{"$value":"{palette.teal.dark-subtle}"},"on-strong":{"$value":"{palette.ink.dark}"}},"focus":{"$value":"{color.brand.strong}"}}
```

예시 2. `palette.teal.dark-strong` 원시값:

```json
{"$value":{"colorSpace":"srgb","components":[0.2353,0.7176,0.6706],"hex":"#3cb7ab"}}
```

예시 3. `density.compact`의 `typography.reading`:

```json
{"$value":{"fontFamily":"{font.family.sans}","fontSize":"{font.size.15}","fontWeight":"{font.weight.regular}","lineHeight":1.6,"letterSpacing":{"value":0,"unit":"px"}}}
```

핵심 값 (Light / Dark):

| 묶음 | 값 |
|---|---|
| 중립 | page #f2f4f6 / #0f1114, card #ffffff / #1a1d21, inset #f2f4f6 / #22262b, control #e9ecef / #2a2f35 |
| 글자 | strong #191f28 / #f2f4f6, body #333d4b / #d1d6db(신설), secondary #4e5968 / #b4bcc5, tertiary #5b6673 / #98a2ad |
| 브랜드 (strong / deep / subtle) | Finance L #1d64d8 / #174fb0 / #e8f0fd, D #4f95ff / #9cc2ff / #172a4d |
| | Carelog A L #1c719a / #005d84 / #dceefa, D #4fa8d6 / #a6d3ee / #13283a |
| | Carelog B L #007974 / #00605c / #d9f1ef, D #3cb7ab / #8fe0d6 / #0f2e2c |
| | on-strong: Light #ffffff, Dark #0b1220 |
| 상태 (브랜드와 독립) | success #0a6b3b, warning #8a4a00, danger #c42336, conflict #6b3fb4, info #2a4f86 (Light fg). Dark는 #5fd08f, #f0b44c, #ff8a95, #b79cf0, #8fb2ea |
| 타입 (Comfortable / Compact) | page-title 24 / 22, section-title 18 / 18, content-title 16 / 15, key-value 22 / 20, reading 16/27 / 15/24, body 15/24 / 14/21, supporting 14 / 13, meta·label 13 / 12 |
| 간격·크기 | 섹션 40 / 32, 제목→카드 12 / 8, 카드 패딩 20 / 16, 관련 항목 8. 컨트롤 48 / 44, 터치 최소 44 |
| 반경 (밀도와 독립) | badge 6, control 10, inset 12, card 16, sheet 24. Carelog LOCK card 12는 라이브 제품에 그대로 둠 |

- Carelog 다크 신규 후보 대비: Teal strong 위 어두운 글자 7.63, deep on subtle 9.53. 청색 A는 7.05, 9.46.
- 전체 대비 행렬: `verification/contrast-matrix.md` (35쌍 × 6조합, 미달 0, 최저 텍스트 5.02 = danger on danger-bg)
- 이름 대응(v1 → vNext-2), 삭제·신설 토큰: `docs/08-change-inventory.md` §1
  - 주요 변경 1: surface-subtle #f7f8fa → inset #f2f4f6
  - 주요 변경 2: text.body 신설
  - 주요 변경 3: Compact 컨트롤 40 → 44
  - 주요 변경 4: 상태 테두리 6개, primary-border, 중복 별칭 삭제
  - 주요 변경 5: Carelog C 삭제
- OKLCH 원본 → sRGB 변환표: `docs/03-oklch-conversion.md`
  - vNext 토큰 색차: A 0.06, B 0.05
  - B 원본은 sRGB 범위를 약간 벗어나 클리핑됨
  - Carelog 다크 상속값은 2.50 / 2.37 / 1.06:1. 원인은 설계 문제야

---

## 6. B: 공통 문법과 명세

- **공통 문법:** `docs/02-foundation.md`
  - 계층, 해석 규칙, 네이밍(분류.속성.수식어.상태)
  - 레이어: inset만 중첩 허용
  - 스케일: 간격 9단계, 글자 9단계
  - 타이포 역할 9개
  - 행동 강조: 진한 버튼 화면당 1개, 예외 2개
  - 정보 배치 10패턴
  - Density와 Responsive 구분
- **문구·표기·반응형·예외 목록:** `docs/04-guidelines.md`
- **명세:** `docs/05-specs.md`
  - Token Spec 표본 4개
  - Button, Modal
  - Interaction 1: Finance 초안 저장 충돌 9단계(서버 초안은 승인 전 제안·모의)
  - Interaction 2: Carelog 일정 상태 전환 (LOCK의 상태 3개 유지)
- **QA 체크리스트:** `docs/06-qa-checklist.md`, 30항목. 확인 방법과 합격 기준 포함
- **레퍼런스·스킬 추적:** `docs/07-reference-trace.md`

---

## 7. 검증 근거

| 검증 | 수행자 | 환경 | 결과 |
|---|---|---|---|
| 게시본 v1.1 렌더·대비·320·375·Modal·계약 | Haiku 하위 에이전트 | 게시본 파일 + 재현 tokens.css | 전부 PASS |
| 후보 3개 × 2모드 × 2폭 | Architect | 로컬 Chromium | 넘침·미달·24px 미만 대상 0 |
| 6화면 × 2모드 × 3폭 + 데스크톱 2개 | 제작 에이전트 실행 → Architect 수정 후 재실행 | 로컬 Chromium | 0 / 0 / 0 |
| DTCG 해석·CSS 대조·대비 행렬·리터럴·금지어 | Haiku 하위 에이전트 (Architect 재실행) | `verification/check.py` | 불일치 0, 미달 0, 금지어 0. 리터럴은 예외 목록으로 정리 |
| 시각 품질 | Architect | 비교 이미지 | §3, §4 |

- **NOT_RUN:**
  - 스크린리더
  - 실기기
  - 색각 시뮬레이션
  - 200% 확대
  - 2.4.11 포커스 가림
  - vitest
  - 캔버스가 실제 생성하는 tokens.css로의 렌더
  - 토스 원 이미지 직접 분석
- **NOT_VERIFIABLE:** 아래 원문은 이 세션에서 접속할 수 없었어(DNS 실패).
  - DTCG 2025.10 원문: color 객체, dimension 객체, typography·shadow 복합 타입, 그룹 `$type` 상속, Resolver 형식
  - WCAG 3.3.7·3.3.8 원문
  - 원문 대조가 필요하면 환경 네트워크에 designtokens.org와 www.w3.org를 허용해야 해

### 7.1 한계 (검수자가 반드시 알아야 할 것)

1. **공식 디자인 스킬: 미사용.**
   - 대상: `design:design-system`, `design:design-critique`, `design:accessibility-review`, `design:ux-copy`, `frontend-design:frontend-design`, `design:design-handoff`
   - 원문 열람 아니오, 로드 아니오, 사용 아니오. 이 세션의 사용 가능 스킬 목록에 없었어.
   - 같은 범위(비평, 접근성, 문구, 시스템 설계)는 작성자 판단으로 직접 했어. 근거는 `docs/07-reference-trace.md` §3.
2. **토스 원 이미지 직접 분석: 미실행.**
   - 마스킹 이미지가 이 세션에 첨부되지 않았어. 메인 세션이 쓴 관찰 메모(배율 환산 추정치)만 썼어.
3. **공식 원문 대조: 미완료.**
   - DTCG 2025.10은 Format·Color·Resolver 모두 원문과 대조하지 못했어.
   - WCAG 3.3.7·3.3.8 원문도 확인하지 못했어.
   - 둘 다 이 세션에서 DNS 해석이 실패해 접속할 수 없었어.
4. **모든 검증은 이 세션 내부 실행이야. 독립 검증이 아니야.**
   - Haiku·Sonnet 하위 에이전트도 이 세션이 띄운 거야.
   - 같은 스크립트 계열(shoot.js, check.py, modal.js)과 같은 재현 환경(로컬 Chromium, 재현 tokens.css)을 썼어.
   - 그래서 독립 검증은 Sol 검수가 처음이야.
5. **변경 전후 비교 이미지는 붙이기만 한 거야.**
   - `images/compare-before-after-*.png`는 기존 렌더 두 개를 나란히 붙인 거야. 왼쪽은 게시본 v1.1 렌더, 오른쪽은 추천안 C 렌더야.
   - v1.1 "검토 결과" 렌더에서 하단 고정 영역이 화면 중간에 찍혀 있어. 852px 창 높이로 전체 페이지를 캡처해서 생긴 결과야. 실제 화면에서는 하단에 붙어 있어.

---

## 8. 검수 질문 (근거는 위 절)

1. 추천 C의 위계(머리 = 내 판단 문장, 이유는 reading, 복기는 타임라인)가 Finance 계약과 사용자에게 맞는가? 진한 버튼 1개 허용은 타당한가? (§3)
2. 결과 화면의 체크를 읽기 전용으로 바꾼 것은 계약 §4("Checklist를 직접 검토한다")와 충돌하지 않는가? 통합 시안 기준에 맞춘 거야. (`08` §3)
3. DTCG 파일 형식이 2025.10 원문과 맞는가? 특히 color 객체, typography lineHeight 비율, 그룹 `$type`. (§5, `07`)
4. Density 해석이 D2를 지키는가? Compact 컨트롤 40 → 44가 Carelog 업무 밀도를 해치지 않는가?
5. 상태색과 브랜드의 독립(D3), 그리고 Carelog 예정 레일을 info로 둔 것이 B Teal 결정과 무관하게 안전한가?
6. Carelog Dark 브랜드 후보값과 어두운 on-strong 글자가 받아들일 만한가?
7. 리터럴 예외 목록(`04` §5)이 지나치게 넓지 않은가?
8. QA 체크리스트가 개발자가 판정할 수 있는 수준인가?

---

## 9. Owner 결정 대기 (추천 포함, 정말 필요한 것만)

| # | 결정 | 추천 |
|---|---|---|
| 1 | 최종 시각 방향 A / B / C | **C** (비교 이미지 확인 후 승인) |
| 2 | Carelog 브랜드: 현행 청색 대 Teal | 상태가 브랜드와 독립이 된 지금은 두 안 모두 안전해. 제품 구분이 목적이면 B(`compare-carelog-brand.png`) |
| 3 | 결과 화면 체크: 읽기 전용(통합 시안) 대 조작 가능 | 읽기 전용 |
| 4 | 캔버스를 vNext-2로 교체하는 작업 착수 (Sol 검수 후) | 승인 시 `prompts/sonnet-apply.md` → `haiku-verify.md` |

- 계속 대기 중인 결정:
  - 반경 최종값(D3): 대표 화면 비교로는 card 16 / control 10 유지를 추천
  - Carelog "가로 1100" 조건
  - 이어쓰기 교체 시점
  - 서버 초안의 Privacy 승인
  - FE 결함 7건

---

## 10. 실행 프롬프트

- `prompts/sonnet-apply.md`: 캔버스 적용 제작. 아직 실행하지 않음
- `prompts/haiku-verify.md`: 게시본 검증. 아직 실행하지 않음

## 11. 파일 목록

```
ranikun-ds-vnext2/
  handoff/SOL_REVIEW.md        ← 이 파일
  docs/01~09 *.md              ← 분석·설계·명세·QA·추적·변경·재사용
  tokens/*.tokens.json, README ← DTCG 초안 (11개)
  preview/tokens.css, ds.css   ← 미리보기 매핑과 컴포넌트 (수작업)
  preview/candidates/          ← 후보 A/B/C 소스와 생성기
  preview/screens/             ← 추천안 화면 13개와 생성기 사본
  images/                      ← 비교 시트 9장(전후 2장, C 대 Delta 2장 포함), 개별 렌더 PNG, before/(게시본 v1.1 렌더 6장)
  verification/                ← check.py, qa_static.py, interaction-test.js와 결과 md·json (토큰 대조, 대비 행렬, 리터럴, 금지어, 정적 QA, 계약 문자열, 사실 선택 상호작용)
  prompts/                     ← 제작·검증 실행 프롬프트
```
