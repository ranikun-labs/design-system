# 통합 Finding Closure: v1.0.0-rc2

- 작성: Design Architect 세션, 2026-11-24. 대상: `VERSION` = v1.0.0-rc2. rc1(ZIP SHA-256 `4df91a3a…d24fe`)은 따로 보존했어.
- 입력:
  - Fable 독립 검수 원문(CHANGES_REQUIRED, M1~M3, 후속·Owner 결정)
  - Sol 독립 검수 원문(CHANGES_REQUIRED, BLOCKER 0 / MAJOR 4 / MINOR 2)
  - 메인 세션 rc2 Closure 지시(요약 전달, 승인 아님)
- **원문 한계:** 이 세션에 첨부된 Sol 원문은 MAJOR-02 중간("§4의 서버 초안 인…")에서 끊겨 있었어. MAJOR-02 뒷부분, MAJOR-03, MAJOR-04, MINOR-01, MINOR-02와 "F2·F4·F6·R3 PARTIALLY_CLOSED" 판정의 세부 근거는 메인 세션 요약을 기준으로 처리했어. 아래 표에서 그 행에 "(요약 기준)"을 붙였어. Delta Review에서 Sol 원문 전체와 대조해 줘.

## 상태와 증거 종류

- 상태:
  - CLOSED: 이번 Foundation 범위에서 해결하고 증거가 있음
  - PARTIALLY_CLOSED: 일부만 해결. 남은 범위를 적었어
  - DEFERRED: rc2에서 일부러 하지 않음. 후속 또는 Owner 결정
  - OPEN: 해결 안 됨
  - NOT_VERIFIABLE: 이 세션에서 판정할 수 없음
- 증거 종류:
  - 직접 실행 PASS: Opus 세션이 rc2 최종본에서 직접 실행
  - 정적 검토: 문서·코드를 읽고 판단
  - 이전 증거 재사용: rc1 또는 검수자 결과를 그대로 씀
  - 제작자 보고: Sonnet 제작 에이전트 보고. 직접 재실행하지 않은 것
  - NOT_RUN, NOT_VERIFIABLE
- **Foundation 명세 해결과 실제 제품 검증은 다른 것이야.** 제품 검증(작성 화면, React, 실기기)은 "남은 검증"에 따로 적었어.

## 게이트 증거 요약 (직접 실행 PASS, rc2 최종본)

| 실행 | 결과 |
|---|---|
| `bash verification/run-gate.sh` | **exit 0**. check 93 PASS / 0 FAIL / 1 WARN(known_debt 45건), qa_static 96 PASS, interaction 172 PASS / NOT_RUN 0 / MISSING 0 |
| `bash verification/fault-inject.sh` | **9/9 기대대로**: 타이포(1), 터치(2), 정적(3), assertion(4), 입력 누락(5), 결과 누락 exit 3(6), 정상 exit 0(7), 실행 예외 exit 2(8), 글자 잘림(9) |
| 렌더 `preview/shoot.js` | 폰 21개 × 393·375·320 + 데스크톱 2개 × 1360. 가로 넘침 0, 렌더 대비 미달 0, 24px 미만 0, JS 오류 0, 폰트 로드 OK |
| X3b 조작 영역 | 규범 폰 9화면, 대상 74개, 점 검사 148개(화면 밖 생략 0): 44 미만 0, 가림 0, 겹침 0 |
| X8 computed style | 규범 6화면의 모든 버튼·칩: 불일치 0, 밀도×변형 커버리지 7/7 |
| X9 글자 잘림 | 규범 16화면 × 320·393: 잘림 0 |
| 토큰 동일성 | `tokens/` 12개 파일(토큰 11 + README) sha256이 rc1과 같음 |
| Carelog 계약 | carelog-fe@c4d67d4 `src/domain/customerEvent.ts` `editCustomerEvent`, `docs/design/carelog/README.md` LOCK을 읽기 전용으로 대조(정적 검토, 원문 직접) |

## 1. Fable 필수 (M1~M3)

| ID | 원래 발견 | 통합 수정 | 변경 파일 | 실제 증거 | 영향 제품·화면 | 상태 | 남은 검증 | 후속·Owner |
|---|---|---|---|---|---|---|---|---|
| Fable M1 | 44px 터치 규칙과 구현 불일치(`.btn--small` 36, 확장 없음). QA X3가 24만 판정 | Small에 `::after` 4px 투명 확장(시각 36 / 조작 44). Small·Text·Text-neutral·Danger-text·Chip 최소 너비 44. X3를 X3a(WCAG 24)와 X3b(자체 44)로 나눔 | `preview/ds.css`, `docs/05` §2, `docs/06` X3a·X3b, `docs/04` §5 | 직접 실행 PASS: X3b 74대상·148점 위반 0. 실패 주입 2(확장 삭제 → FAIL) | Finance·Carelog 전 화면의 Small·Text 버튼, 칩 | CLOSED (미리보기) | 실기기 터치, React 구현 | RE-6 |
| Fable M2 | 데스크톱 2화면이 rc1 규칙과 어긋남(복기 진입점 첫 화면 밖, 줄 길이 약 850, Key Block 미적용, 행동 전용 카드, 타임라인 중복) | 지우지 않고 **"비규범 참고 시안"으로 표기**. 규범 화면 목록에서 뺌. 고치지 않았고 PASS로 보지 않음 | 데스크톱 2개 HTML(표기·용어만), `AI_START_HERE.md` §4, qa_static reference 분류 | 정적 검토: `.anno` 표기 2/2 | Finance 저널 데스크톱, Carelog 고객 데스크톱 | DEFERRED | 다시 만든 뒤 전체 검증 | FN-11. **Owner 결정 D2** |
| Fable M3 | 용어가 정본과 다름("학습 기록", "판단 기록 쓰기", "학습 기록 쓰기"). 맥락 토글이 학습 기록 CTA와 같은 카드 | 정본 용어로 맞춤: "학습 노트", "판단 기록 남기기", "학습 노트로 남기기". 결과 화면을 "판단 기록으로 남기기"(맥락·사실 선택) 섹션과 "학습 노트" 섹션으로 나눔. "쓰기"는 Owner 후보로만 표시 | `docs/02` §10·§10.5, `docs/04` §2, `docs/05` §2·§3a·§3b, `_build.py`, `fin-result-d*` 4화면 | 직접 실행 PASS: 계약 문자열 48/48(정본 용어, "학습 기록" 0, 칩·맥락이 학습 노트 섹션 밖). 실패 주입 4 | Finance 검토 결과, 저널 | CLOSED (용어·화면) | Finance 정본 원문은 이 세션에서 직접 열지 못함(권한 분류기 거부). 검수자 인용 기준 | **Owner 결정 D1**(CTA "쓰기" 개정 여부) |

## 2. Sol MAJOR·MINOR

| ID | 원래 발견 | 통합 수정 | 변경 파일 | 실제 증거 | 영향 | 상태 | 남은 검증 | 후속·Owner |
|---|---|---|---|---|---|---|---|---|
| MAJOR-01 | `.ds button{font:inherit}` 우선순위 때문에 칩이 15/400/24(명세 14/600/20). Small 36에 확장 없음 | 리셋을 `:where(.ds) :where(button)`(우선순위 0)으로 바꿈. M1과 같은 확장. X8을 모든 요소와 커버리지 기준으로 실측. Opus 리뷰에서 600 적용 뒤 선택 칩이 flex 안에서 눌려 글자가 잘리는 2차 결함을 찾아 `flex-shrink:0`으로 고치고 X9를 추가 | `preview/ds.css`, `docs/05` §2·§3a, `docs/06` X8·X9, `verification/interaction-test.js` | 직접 실행 PASS: X8 7/7, X9 0. 실패 주입 1(리셋 되돌림 → X8 FAIL), 9(shrink 되돌림 → X9 FAIL) | 모든 버튼·칩 | CLOSED (미리보기) | React 컴포넌트 computed style | RE-1~3 |
| MAJOR-02 | Decision Context가 판단 기록에 한정되지 않음, 최소 맥락(체크리스트 버전·시각) 설명 부족, Guest 인증 취소·실패·복귀 계약 없음 | §3b 재작성: 판단 기록과 학습 노트 표, 흐름 1~7(5a/5b), 최소 맥락, 선택은 저장이 아님, 자동 저장 금지. §3c Guest 복귀 신설(서버 초안 인증 실패 §4와 분리). FE DTO에 맥락 필드가 없고 질문 원문 저장은 미결정이라고 명시 | `docs/05` §3a·§3b·§3c·§4, `docs/02` §10.5, 결과 화면 4개 | 정적 검토(명세). 직접 실행 PASS(결과 화면 문자열·상호작용) | Finance 결과 → 작성, Guest | PARTIALLY_CLOSED | 작성 화면(5~7), Guest 복귀 화면·상호작용 없음. DTO·API·Privacy는 Gate C | FN-6, FN-9, RE-7. **Owner D5·D6**. (요약 기준: 원문 뒷부분 끊김) |
| MAJOR-03 | Carelog 시간 수정 명세 오류. Responsive가 제품 Host보다 앞서는 것처럼 읽힘. Teal·Compact·반경이 확정처럼 읽힘 | §5: PLANNED→scheduledAt, OCCURRED→occurredAt + scheduledAt 보존, CANCELLED→시간 수정 없음·occurredAt 생성 금지. Responsive는 "공통 기본 권고", Host·LOCK 우선. Teal·Compact·16/10은 "미래 마이그레이션 후보" | `docs/05` §5, `docs/02` §2·§9, `docs/04` §4 | 정적 검토, **원문 직접 대조**: carelog-fe@c4d67d4 `editCustomerEvent`(PLANNED는 scheduledAt 변경, CANCELLED는 scheduledAt 고정, OCCURRED는 occurredAt 변경 + scheduledAt 유지). LOCK 카드 12, 컨트롤 8, 2단 1100 | Carelog 일정 상세, 반응형 전체 | CLOSED (명세) | 시간 수정 UI(Date/Time picker) 미제작 | CM-6. LOCK 변경은 **Owner D4** (요약 기준) |
| MAJOR-04 | 검증 스크립트가 실패해도 성공처럼 끝남, 예외·누락 구분 없음, computed style·조작 영역 검사 없음, style 속성 리터럴 미검사, 절대 경로 | 기존 3개 스크립트 확장 + `run-gate.sh`: 상대 경로, PASS/FAIL/ERROR/NOT_RUN/MISSING, exit 1·2·3, 시작 시 이전 결과 삭제. 리터럴은 ds.css·`<style>`·`style=`까지 보고 `literal-exceptions.json`과 대조(UNLISTED 0, known_debt 45 WARN). Strong은 보고만. `fault-inject.sh` 9건. 새 QA 엔진 없음 | `verification/*` | 직접 실행 PASS: gate exit 0, 실패 주입 9/9. 트리 안 절대 경로 0 | 검증 체계 | CLOSED | known_debt 45를 0으로(공통화) | FN-5 (요약 기준) |
| MINOR-01 | 데스크톱 화면 문제(R3 잔여 포함) | Fable M2와 같이 비규범 참고로 표기 | (M2와 같음) | 정적 검토 | 데스크톱 2개 | DEFERRED | — | FN-11, **Owner D2** (요약 기준) |
| MINOR-02 | 진입 문서 없음, 문서 간 우선순위, 캔버스 v1.1 의존, 문서·화면 모순 | `AI_START_HERE.md`(버전·읽는 순서·충돌 우선순위·화면 구분·계약 SHA·절차·재사용·검증·경계·LOCK·미검증). 캔버스 v1.1 컴포넌트 문서 12개 + 03·04를 원문 그대로 `reference/canvas-v1.1/`에 넣고 컴포넌트별 의존 표 작성. 모순 정리는 아래 §5 | `AI_START_HERE.md`, `reference/canvas-v1.1/`, `docs/04`·`05`·`09`, 화면 | 정적 검토 | 문서 전체 | CLOSED (진입·의존 정리) | 명세 한 벌 통합은 안 함 | FD-1 (요약 기준) |

## 3. 기존 F1~F8 (rc1 Closure 항목)

| ID | 원래 발견 | rc2 처리 | 변경 파일 | 실제 증거 | 상태 | 남은 범위 |
|---|---|---|---|---|---|---|
| F1 | DTCG letterSpacing em | 변경 없음 | — | 이전 증거 재사용: Sol DTCG 942/942, letterSpacing CLOSED. 직접 실행 PASS: em 0, 굵기·자간 108/108 | CLOSED | — |
| F2 | 사실 선택 저장 UX | **Sol PARTIALLY_CLOSED (요약 기준).** 맥락·사실을 판단 기록에만 둠, 최소 맥락, 학습 노트 분리, 선택≠저장 | `docs/05` §3b, 결과 화면 | 직접 실행 PASS: 흐름 1~4(칩·맥락 상호작용, 결과 화면) | PARTIALLY_CLOSED | **5~7단계(작성 화면 최종 확인·수정·저장)** 미실증, DTO 미지원 → FN-6, RE-7 |
| F3 | 체크 3종 구분 | 변경 없음(칩 shrink만 보정) | `ds.css` | 직접 실행 PASS: 역할 속성 위반 0 | CLOSED | — |
| F4 | Carelog 기존 기능 보존 | **Sol PARTIALLY_CLOSED (요약 기준).** 시간 수정 규칙을 원문과 맞춤. 고객 추가·메모 수정·저장 실패 유지 | `docs/05` §5 | 정적 검토(원문 직접 대조), 직접 실행 PASS: 계약 문자열 | CLOSED (명세) | 메모 저장 실패 실제 연동, 시간 수정 UI는 제품 단계(CM-6) |
| F5 | 정적과 상호작용 구분 | 결과 종류 5개로 확대 | `verification/*` | 직접 실행 PASS | CLOSED | — |
| F6 | 토큰과 CSS 일치 | **Sol PARTIALLY_CLOSED (요약 기준).** 변수 값은 맞았지만 computed style이 달랐어. 리셋 수정 + X8·X9 실측 | `ds.css`, `interaction-test.js` | 직접 실행 PASS: 변수 대조 79×6 불일치 0 + X8 7/7 + X9 0 | CLOSED (미리보기) | React 컴포넌트에서 다시 실측 |
| F7 | 자체 검증과 독립 검수 구분 | 증거 종류 6개로 표기 | 이 문서 | 정적 검토 | CLOSED | — |
| F8 | 미확인·정책 결정 유지 | Owner 결정 8개로 갱신 | 이 문서 §7, `AI_START_HERE.md` §9 | 정적 검토 | CLOSED | — |

## 4. R1~R3, C1~C5

| ID | rc2 처리 | 실제 증거 | 상태 | 남은 범위 |
|---|---|---|---|---|
| R1 Select Chip 라벨·상태 | 라벨 "함께 남기기" 고정 유지. 600 굵기 적용 뒤 잘림을 고침 | 직접 실행 PASS: 칩 상호작용 + X9 | CLOSED | — |
| R2 status.neutral | 변경 없음 | 직접 실행 PASS: neutral 별칭 검사 | CLOSED | — |
| R3 복기 0건 | 모바일 배치는 Sol이 수용(재설계 없음). **잔여(데스크톱 저널의 복기 진입점이 첫 화면 밖)는 데스크톱을 비규범으로 돌려 범위에서 뺌** | 직접 실행 PASS: 모바일 계약 문자열·렌더 | PARTIALLY_CLOSED (요약 기준) | 데스크톱 재제작 때 진입점 위치 → FN-11, Owner D2 |
| C1 사실 6개 이상 | 변경 없음 | 직접 실행 PASS: d6·d6q 상호작용, X9 | CLOSED | quiet 칩 모양 통일은 FN-3 |
| C2 비활성 이유 | 변경 없음 | 직접 실행 PASS | CLOSED | — |
| C3 K1 판정 | 변경 없음 | 직접 실행 PASS: qa_static | CLOSED | — |
| C4 Key Block | 변경 없음 | 정적 검토 | CLOSED | — |
| C5 2.4.11 | 변경 없음 | 직접 실행 PASS: 고정 하단 겹침 0 | CLOSED (에뮬레이터) | 실기기 NOT_RUN |

## 5. Fable 추가 지적·후속 제안

| 원래 지적 | rc2 처리 | 상태 | 시점 |
|---|---|---|---|
| `05` §1·`09` §5.3 "고객 메모 = reading"(02는 body) | 둘 다 body로 정정 | CLOSED | — |
| 아이콘 4종/5종 불일치 | `04` §1-5를 "기능 아이콘 4종 + 탭 내비게이션"으로 통일 | CLOSED | — |
| 토큰 `$description`의 "DRAFT" | **토큰 동결 원칙으로 바꾸지 않음.** v1 확정 때 정리 | DEFERRED | FD-6 |
| `qa-static.md` 끝의 모순 메모 | 게이트 출력으로 다시 생성(Strong은 보고만) | CLOSED | — |
| `09` "인라인은 .sr 1종뿐" 오류, 리터럴 검사가 style 속성을 안 봄 | `09` 정정, 리터럴 검사에 `style=` 포함. 인라인 보정 45건은 known_debt | CLOSED (서술·검사) / 공통화 DEFERRED | FN-5 |
| 화면 속 검수 주석이 UI 문구와 섞임 | `.anno`("검수 메모" 접두, 점선)로 분리. 계약 검사는 `.anno` 제외 | CLOSED | — |
| 컴포넌트 명세가 ZIP 밖 캔버스에 의존 | 원문 동봉 + 의존 표 | PARTIALLY_CLOSED | 통합 FD-1 |
| AI 진입 문서 | `AI_START_HERE.md` | CLOSED | — |
| 사실 칩과 요약 거리(879px) | 하지 않음 | DEFERRED | FN-1 |
| quiet 칩 개수별 모양 | 하지 않음 | DEFERRED | FN-3 |
| 긴 사용자 문장 제목 규칙 | 하지 않음 | DEFERRED | FN-4 |
| 작성 화면, 학습 노트 상세, 온보딩, 인증 실패 | 하지 않음 | DEFERRED | FN-6~9 |
| Tailwind·shadcn 별칭, JSON→CSS, hover·pressed, native checkbox, 접근성 실측 | 하지 않음 | DEFERRED | RE-1~6 |
| Carelog 웜 배경, 예정 레일, 12/8, 라벨, 정리 필요 라벨 수, Date/Time picker | 하지 않음 | DEFERRED | CM-1~6 |
| 제품별 표현 폭(배경 틴트 슬롯) | 하지 않음 | DEFERRED | 향후 확장 |
| 정본 위치(Git) | 하지 않음 | DEFERRED | FD-4, **Owner D3** |
| 중립 회색이 토스 공개 그레이와 같다는 기억 | 원문 대조 안 함. FE에서 물려받은 값 | NOT_VERIFIABLE | — |

## 6. 이번 rc2 작업 중 사고·추가 발견

- **rc1 파일 mtime 변경(내용 동일):**
  - Sonnet 제작 에이전트가 rc2의 check.py를 처음 실행할 때, 스크립트에 rc1 절대 경로가 남아 있었어. 그래서 rc1 `verification/` md 5개를 다시 썼어.
  - 내용은 rc1과 바이트가 같아. Opus 세션이 직접 확인한 결과는 이래.
    - rc1 `MANIFEST.sha256` 175/175 일치
    - rc1 ZIP sha256 `4df91a3a…d24fe` 그대로
  - 바뀐 것은 파일 수정 시각뿐이야. 이 결함은 MAJOR-04의 "절대 경로" 지적이 실제로 위험하다는 증거이고, rc2에서 상대 경로로 고쳤어.
- **2차 결함(Opus 리뷰에서 발견):**
  - 굵기 600이 적용되자 선택된 칩이 flex 행 안에서 393에서 2px, 320에서 19px 눌려 글자가 잘렸어.
  - 제작자 게이트는 이걸 잡지 못했어. X9를 추가하고 실패 주입 9로 검사가 실제로 잡는지 확인했어.
- **X8 커버리지 구멍(Opus 리뷰에서 발견):**
  - 원래 X8은 페이지당 첫 요소만 보고, 변형이 없으면 NOT_RUN을 남긴 채 통과할 수 있었어.
  - 이제는 모든 요소를 보고, 밀도×변형마다 PASS가 하나도 없으면 FAIL이야.

## 7. Owner 결정 (기술적으로 해결할 수 없는 것만)

| # | 결정 | 추천 | 버리는 것 |
|---|---|---|---|
| D1 | CTA를 정본 "남기기"로 둘지, "판단 기록 쓰기/학습 노트 쓰기"로 정본을 개정할지 | rc2는 정본 유지. 개정은 Fable 추천이 있지만 계약 변경이라 Owner 몫 | 개정 시 정본 문서·FE `ko.ts` 수정 비용 |
| D2 | 데스크톱 2화면 처리 | **표기만(현재 rc2)**: 비용 0이고, Finance 전체 디자인에서 작성 화면과 함께 한 번에 다시 만듦. 대안은 아주 작은 수정(저널 복기 진입점을 판단 아래로, 본문 폭 720 제한, 고객 상세 행동 카드·중복 목록 제거)인데 약 반나절이 들고, 작성 화면 없이 2-pane을 두 번 손보게 돼 | 당분간 데스크톱 기준 화면이 없음 |
| D3 | Git 정본 위치 | 승인된 DTCG·규범·검증·이력을 저장소 한 곳에 두고 Figma·React는 단방향 파생 | 저장소 운영 비용 |
| D4 | Carelog LOCK 변경 | 지금은 바꾸지 않음. 마이그레이션 때 CM-1~5를 묶어 결정 | 당분간 두 제품의 반경·배경이 다름 |
| D5 | 초안 교체 시점 | 결정 전까지 §4 제안 상태 유지 | — |
| D6 | 서버 초안·질문 원문 저장·Privacy·Decision Context 영속화 | Gate C에서 BE·Privacy와 함께 | 그 전까지 맥락 저장은 미리보기 명세로만 존재 |
| D7 | "AI에게 물어보기" 계약 여부 | 현행 FE 항목이라 화면에 유지하고 `.anno`로 "계약 확인 필요" 표시 | — |
| D8 | 기존 FE 결함 수정 범위 | React 단계에서 별도 목록으로 | — |
