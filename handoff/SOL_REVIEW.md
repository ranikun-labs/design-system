# Sol High 독립 검수 자료: Ranikun Labs 공통 디자인 시스템 v1.0.0-rc1

- 작성: Design Architect 세션, 2026-11-24
- 대상 버전: **v1.0.0-rc1** (`VERSION`, 파일 해시 `MANIFEST.sha256`). 게시본(캔버스 v1.1, 버전 id `1795500023-8f64`)에는 아직 적용하지 않았어.
- Sol 범위:
  - DTCG 규격
  - 제품 기능 계약
  - 접근성
  - 기존 Finding Closure
  - 검증 스크립트와 실제 증거
- 시각 품질과 철학은 Fable 몫이야(`FABLE_REVIEW.md`).
- 이전 판(rc1 이전)은 `handoff/archive/SOL_REVIEW_before-rc1.md`에 그대로 보관했어. 게시본 v1.1 수정 26개의 근거와 vNext-2 설계 배경은 그쪽에 있어.
- 표기: 판정 PASS / FAIL, 상태 CONFIRMED / NOT_VERIFIABLE / NOT_RUN, 종류 정적 / 상호작용, 주체 "이 세션"(자체 검증).

## 0. 무엇이 고정됐나 (v1.0.0-rc1)

| 묶음 | 위치 | 내용 |
|---|---|---|
| DTCG 토큰 | `tokens/*.tokens.json` 11개 | foundation, semantic light/dark, brand finance·carelog-a·carelog-b × light/dark, density comfortable/compact |
| 해석 규칙 | `docs/02` §2 | foundation → semantic.mode → brand.product.mode → density, 지원 4조합 |
| 미리보기 소스 | `preview/tokens.css`(수작업 매핑), `preview/ds.css`, `preview/screens/*.html`, 생성기 `_build.py` | |
| v1 후보 화면 | `fin-journal-d(-empty)`, `fin-result-d`(사실 4개 이상은 `d6q`), `care-customer-d`, `fin-start`, `care-list`, `care-event`, 데스크톱 2개 | Light·Dark |
| 명세·QA | `docs/05`, `docs/06`(36항목) | |
| 증거 | `verification/`: 스크립트 3개 + 결과 md·json | |

## 1. Finding Closure

| # | Finding | 처리 | 증거 (주체 · 종류) | 판정 |
|---|---|---|---|---|
| F1 | DTCG letterSpacing em 6건 | px로 변경(em × 글자 크기, 시각 동일). 원래 값은 `$description`에 | `token-compare.md`: letterSpacing 18노드 중 em 0, 굵기·자간 108건 일치 (이 세션 · 정적) | PASS, 원문 대조는 Sol |
| F2 | 확인된 사실 선택 저장 UX | 결과 화면에서 고르고, 작성 화면에서 최종 확인·수정. 실제 저장은 기록 저장 때만(`05` §3b 1~7) | 1~4단계: `interaction-fact-select.md` (이 세션 · 상호작용) | 1~4 PASS, 5~7 NOT_RUN(작성 화면 없음) |
| F3 | 체크 3종 구분 | Checkbox(Choice, role=checkbox), Status Display(Status / Indicator, 컨트롤 아님), Select Chip(Choice, aria-pressed) | `qa-static.md` (정적): `.check` 안 포커스 요소 0, 역할 속성 위반 0 | PASS |
| F4 | Carelog 기존 기능 보존 | 고객 목록 "고객 추가", 일정 상세 "메모 수정", 메모 저장 실패 유지 | `contract-strings.md` (정적) | PASS |
| F5 | 정적과 상호작용 구분 | 모든 결과에 표기, QA V1 | 이 문서 | PASS |
| F6 | 토큰과 CSS 일치 | 굵기·자간 변수 추가, check.py 대조 | `token-compare.md` (정적): 색·치수·행간 79 × 6조합 불일치 0, CSS에만 있는 변수 0 | PASS |
| F7 | 자체 검증과 독립 검수 구분 | 모든 주체를 "이 세션"으로 표기, QA V2 | 이 문서 §5 | PASS |
| F8 | 미확인·정책 결정 유지 | §6 한계, §8 Owner 결정 | | PASS |
| R1 | Select Chip 라벨·상태·문구 (메인 세션 스킬 검토 필수 1) | 라벨 "함께 남기기" 고정, 상태는 aria-pressed + 체크 + Subtle 면, "남김" 삭제, aria-labelledby(라벨 + 사실), 요약 해요체, "남기다"·"저장" 구분(QA K3) | `interaction-fact-select.md` a·b·c·d·g (상호작용), `contract-strings.md` (정적) | PASS |
| R2 | status.neutral 정합화 (필수 2) | 토큰 존재·참조 확인. Primitive 직접 참조를 `color.text.secondary`·`color.surface.control` 별칭으로 바꿈(값 동일). Status Display는 Status / Indicator로 재분류 | `run-output.txt` "neutral alias check: PASS", 6조합 해석 일치 (정적) | PASS |
| R3 | 복기 0건 (필수 3) | 빈 상태 문장 + Subtle 진입점. 1건 이상이면 복기 목록보다 위, 0건이면 섹션 첫 카드 안 빈 상태 문장 다음 | `contract-strings.md` 18/18 (정적), 렌더 3폭 (정적) | PASS. 0건 배치는 아래 메모 참고 |
| C1 | 사실 6개 이상 | 기본 칩과 quiet 칩(꺼짐은 중립 텍스트) 렌더 비교. 4개 이상이면 quiet 추천 | `images/compare-closure-light.png`, `interaction-fact-select.md` d6·d6q (상호작용) | PASS |
| C2 | 비활성 이유 전달 | `disabled` 대신 `aria-disabled` + `aria-describedby`("맥락을 함께 남겨야 사실을 고를 수 있어요."), 포커스 유지, 클릭 무시 | `interaction-fact-select.md` e·f (상호작용) | PASS |
| C3 | K1 판정 기준 | 영역 단위로 셈(겹친 요소는 한 영역). 세는 것과 세지 않는 것을 명시 | `qa-static.md`: K1 > 2 인 파일 0 (정적) | PASS |
| C4 | Key Block | 컴포넌트가 아니라 패턴으로 문서화 | `docs/02` §10.5 | PASS |
| C5 | 2.4.11 | `scroll-padding-bottom` 96 ≥ 고정 하단 높이, 명세 반영 | `interaction-fact-select.md` h: Tab 이동 중 고정 하단과 겹침 0, html scroll-padding-bottom 96px (상호작용 · 헤드리스) | PASS (에뮬레이터), 실기기 NOT_RUN |

**R3 메모:** 메인 세션 요청 문구는 "진입점을 복기 섹션 맨 위"야. 0건 상태는 빈 상태 패턴(지금 상태 → 할 수 있는 행동)을 따라 문장 다음에 버튼을 뒀어. 문장과 버튼이 같은 카드 안에 있고 그 카드가 섹션의 첫 요소라서, 둘 다 섹션 맨 위에 있어. 이 세션의 첫 검사 기준(버튼이 문장보다 먼저)이 이 규칙과 맞지 않아 FAIL 2건이 났고, 검사 기준을 규칙에 맞게 고친 뒤 다시 돌렸어. 이 해석이 맞는지 판정해 줘.

**함께 고친 것(재검증 중 발견):** Carelog 고객 상세에서 K1이 4로 셈해졌어. 고객 메모를 읽기용 강조(reading)에서 일반 본문(body)으로 낮췄어. 메모는 화면의 목적이 아니기 때문이야. reading은 "화면의 목적인 사용자 글"(판단 이유)에만 쓰도록 `02` §6을 고쳤어.

## 2. DTCG 규격 (원문 대조는 Sol에게 요청)

- **작성 기준:** 작성자가 아는 DTCG Format 2025.10. 이 세션에서는 designtokens.org 접속이 막혀 원문을 열지 못했어(NOT_VERIFIABLE).
- **확인해 줘야 할 형식:**
  1. color `$value` = `{"colorSpace":"srgb","components":[r,g,b],"hex":"#rrggbb"}`, alpha는 선택
  2. dimension = `{"value":N,"unit":"px"}` (px·rem만 허용한다고 봤어)
  3. typography 복합 타입 = fontFamily(alias), fontSize(alias), fontWeight(alias), lineHeight(비율 숫자), letterSpacing(dimension)
  4. shadow 복합 타입 = color, offsetX, offsetY, blur, spread
  5. 그룹 `$type` 상속
  6. 중괄호 alias `{group.token}`
  7. 의미 토큰이 다른 의미 토큰을 가리키는 alias(`color.status.neutral.fg` → `{color.text.secondary}`)
- **해석 검증 (이 세션 · 정적):**
  - 6조합(Finance L·D, Carelog-B L·D, 비교용 Carelog-A L·D) 각 157 토큰
  - 미해결 alias 0, 순환 0
  - `preview/tokens.css`와 대조한 79개 항목 불일치 0
- **재현 명령:** 작업 폴더 `ranikun-ds-vnext2/`에서 `python3 -I verification/check.py`. 결과는 `token-compare.md`, `contrast-matrix.md`, `literal-values.md`, `forbidden-words.md`, `contract-strings.md`.

## 3. 메인 세션 스킬 검토 반영 (`SKILL_REVIEW_vNext2-delta.md` 요지)

- 메인 세션이 design-system, design-critique, accessibility-review, ux-copy 스킬로 검토했어. 이 세션은 그 파일 원문을 받지 못했고, 전달받은 요지로만 반영했어.
- **필수 3건:** R1, R2, R3 (§1)
- **점검 항목:** C1~C5 (§1)
- **선택 항목(Button 강조 × 의도 행렬):** `05` §2에 반영
- **선택 개선(후속 목록, v1 고정 범위 밖):**
  - 기록 작성 화면에서 사실 선택 최종 확인 UI 구현
  - Select Chip 묶음의 "모두 고르기" 필요성 검토
  - quiet 칩을 4개 미만에서도 쓸지 사용성 확인
  - 데스크톱 저널의 선택 행에 `aria-current` 추가

## 4. 제품 기능 계약 대조

| 계약 | v1.0.0-rc1 | 판정 근거 |
|---|---|---|
| FROZEN §3 2탭(검토·저널), Home 없음 | 유지 | grep (정적) |
| FROZEN §5 Fact·Inference·Unknown 구분, source/as-of | 유지. 해석에 근거 사실 연결 | 화면 |
| FROZEN §6·§9 복기는 새 기록, 원본 불변 | 타임라인 + 문장 | 화면, 문자열 |
| FROZEN §7 Snapshot은 Journal 저장 때만, 선택 = 보존한 Fact | 고르기는 저장 전 준비, 생성은 기록 저장 때(`05` §3b) | 명세. 충돌 없음 |
| FROZEN §8 임시 상태는 세션 수명 | 서버 초안은 "제안 · 모의 동작" 표시 유지, Privacy 승인 대기 | 명세 |
| Guard 2 Snapshot 용어 미노출, 금지어 | 화면 텍스트 0건 | `forbidden-words.md` (정적) |
| Guard 3 저장 기대치 격차 | 남는 것과 남지 않는 것 요약이 즉시 바뀜 | 상호작용 |
| 통합 시안: 작성 화면에서 사실 선택 | 작성 화면 최종 확인·수정 단계로 유지 | 명세 |
| 저널 수정·숨김·복원 | 앱바 Text + 확인 모달 danger-strong | 명세. 복원 목록 화면은 전체 적용 때 |
| Carelog LOCK: 상태 3개 + 표현 2개, 순서, 레일 + 텍스트 | 유지. 라이브 제품 card 12 그대로 | `contract-strings.md`, 화면 |
| Carelog 신규 브랜드 Teal 우선(Owner) | brand.carelog-b 우선, A는 비교 | 토큰 |

**결정 요청이 필요한 계약 충돌: 0건.**

## 5. 접근성 (WCAG 2.2 AA + APG) 증거

| 기준 | 증거 (이 세션) | 종류 | 결과 |
|---|---|---|---|
| 1.4.3 텍스트 대비 | 토큰 35쌍 × 6조합 = 210건. 렌더한 화면의 실제 전경·배경 대비 | 정적 | 미달 0 |
| 1.4.11 비텍스트 대비 | line.control, focus, 레일 | 정적 | 미달 0 (최저 3.25) |
| 1.4.10 Reflow | 폰 화면 전부 320에서 가로 스크롤 0 | 정적 | PASS |
| 1.4.1 색만으로 전달 금지 | 모든 상태에 텍스트 라벨 | 정적 | PASS |
| 2.5.8 대상 크기 | 렌더 측정 24px 미만 0. Select Chip은 시각 36 + 투명 확장 = 44 | 정적 | PASS (투명 확장 판정은 Sol에게 확인 요청) |
| 2.4.11 포커스 가림 | scroll-padding-bottom 96, Tab 이동 중 겹침 0 | 상호작용(헤드리스) | PASS (실기기 NOT_RUN) |
| 4.1.2 이름·역할·값 | Checkbox role·aria-checked, Select Chip aria-pressed + aria-labelledby, 비활성은 aria-disabled + aria-describedby, 요약 aria-live polite | 상호작용(접근 가능한 이름은 CDP로 계산) | 92/92 PASS |
| APG Dialog | 게시본 v1.1 Modal: 포커스 이동, inert, 순환, ESC, 복귀 | 상호작용 | PASS (이전 검증 재사용, 이번 변경과 무관) |
| 3.3.7·3.3.8 | 명세 수준(`05` §4). 원문 NOT_VERIFIABLE | 없음 | NOT_RUN |
| 1.4.4 200%, 스크린리더, 색각 | | | NOT_RUN |

## 6. 한계

1. 이 세션은 공식 디자인 스킬을 사용하지 않았어(원문 열람·로드·사용 모두 아니오).
2. 토스 원 이미지는 직접 분석하지 않았어. 메인 세션의 관찰 메모만 썼어.
3. DTCG 2025.10과 WCAG 3.3.7·3.3.8은 원문과 대조하지 않았어.
4. 모든 검증은 이 세션 안의 자체 검증이야. 이 세션의 하위 에이전트가 같은 재현 환경(로컬 Chromium, 수작업 tokens.css)에서 실행했어. 캔버스가 생성하는 tokens.css로는 렌더하지 않았어.
5. 상호작용 검증은 `fin-result-d` 계열(4개 파일)과 게시본 Modal에서만 했어. 나머지는 정적 렌더야.

## 7. Sol에게 묻는 것 (중복 조사 요청은 뺐어)

1. §2의 DTCG 형식 7항목이 2025.10 원문과 맞는가? 틀린 항목은 무엇으로 고쳐야 하는가?
2. 사실 선택 흐름(`05` §3b)이 FROZEN §7과 Guard 3을 지키는가?
3. Select Chip의 투명 터치 확장, aria-disabled 유지(포커스 가능)가 2.5.8과 4.1.2 판정에 맞는가?
4. R3의 0건 배치 해석(§1 메모)을 받아들일 수 있는가?
5. Finding Closure 표(§1)에서 증거가 부족한 항목이 있는가?

## 8. Owner 결정 (남은 것)

- **확정됨(이번 반영):**
  - Strong은 중요도 원칙
  - 사실은 결과 화면에서 고르고 작성 화면에서 최종 확인
  - 복기하기는 Subtle
  - Carelog는 Teal 우선, 카드 16 / 컨트롤 10으로 검수
- **남음:**
  - v1.0.0-rc1을 v1으로 확정할지(Fable·Sol 검수 후)
  - 게시본 교체 착수
  - 기존 대기 항목: Carelog 가로 1100 조건, 초안 교체 시점, 서버 초안 Privacy 승인, FE 결함 7건, "AI에게 물어보기" 계약 여부

## 9. 파일

```
ranikun-ds-vnext2/  (v1.0.0-rc1)
  VERSION, MANIFEST.sha256
  handoff/SOL_REVIEW.md (이 파일), FABLE_REVIEW.md, archive/SOL_REVIEW_before-rc1.md
  docs/01~09, tokens/ (11 + README), preview/ (tokens.css, ds.css, shoot.js, 폰트, candidates/, screens/)
  images/ (비교 시트 11장, cand/, screens/, before/), verification/ (check.py, qa_static.py, interaction-test.js + 결과)
  prompts/ (sonnet-apply.md, haiku-verify.md)
```
