# CHANGELOG · Ranikun Labs Design Foundation

토큰 이름 변경은 major야. 값 변경은 minor, 문서·검증만 바뀌면 patch야.

## v1.1.6 (2026-12-08): 규칙 등급과 아이콘·문서 표기를 맞춰 AI와 사람이 같은 기준을 읽게 (patch)

- **성격:** 문서·검증 주석·표기만 바뀌었어. 토큰 값·이름, 시안, 제품 LOCK은 v1.1.5와 같아(patch).
- **규칙 등급:** `docs/rules/README.md` 표에 등급(강제성: 필수·권장·자유, 비규범)과 검증 방법(자동·수동·혼합) 열을 나눠 넣었어. 7개 정식 규칙은 모두 필수야. 사람 판정 항목이 있어도 등급은 낮추지 않았어. 등급은 검수 심각도(BLOCKER·MAJOR·MINOR·NOTE)와 다른 축이야.
- **아이콘 표기:** `docs/06` D1을 `docs/04` §1 5번과 맞췄어. "허용 5종"이라는 서술을 없앴어(기능 아이콘 4종과 탭 내비게이션 아이콘, 위험·오류 경고 아이콘 예외).
- **X10 예약 메모:** `docs/06` 표 아래에 X10을 정보/장식 이미지 대체 텍스트 검사용으로 예약한다는 한 줄을 넣었어(RPL-232). 행과 항목 수(42)는 그대로야.
- **검증 주석:** `verification/interaction-test.js` N1 주석의 "6px"을 "0px"로 고쳤어. v1.1.4 한계 정정과 같은 측정 시점 착오 설명이야. 검사 로직은 바뀌지 않았어.
- **제품 적용 현황:** `products.md`를 v1.1.6 기준으로 바꾸고, Finance·Carelog `origin/dev` 머리 주석과 HEAD를 2026-12-08에 읽기 전용으로 다시 확인했어. 두 머리 주석은 모두 v1.0.0이고, 토큰 값 대조는 NOT_RUN이야. 제품 저장소는 건드리지 않았어.
- **무결성:** `README.md`의 MANIFEST 파일 수를 226에서 실제 229로, 원본 수 216을 215로 고쳤어. `AI_START_HERE.md`는 버전 표기만 바꿨어. `MANIFEST.sha256`을 다시 만들었고 대상 파일 목록은 같아.

## v1.1.5 (2026-12-08): 떠 있는 알림 자동 검사를 엄격하게 (patch)

- **성격:** 검사 스크립트(`verification/interaction-test.js`)·문서 표기만 바뀌었어. 시안(`float-notice-preview.html`)·토큰 값·이름은 v1.1.4와 같아(patch).
- **N1 간격:** 알림 아래 끝과 하단 메뉴 위 끝 간격을 `space-8`(8px, `motion.md` §1.6) ±1px로 검사해. 이전에는 "알림이 메뉴 위에 있음"만 확인했어.
- **측정 시점 수정:** 등장 움직임(200ms) 중에 재면 알림이 8px 아래로 밀려 있어 간격이 0px로 읽혔어. 검사는 움직임이 끝난 뒤 재도록 바꿨어. 정지 상태 간격은 8px이라 시안은 고치지 않았어.
- **N2 표식:** `[비규범 시안] v1.1 떠 있는 알림` 주석이나 규칙 블록이 없으면 FAIL해. 전에는 빈 블록을 "리터럴 0개"로 통과시킬 수 있었어.
- **FAIL→PASS 근거:** (1) 움직임 중 측정(수정 전 방식)으로 같은 시안을 재면 N1 간격 0px로 FAIL, 수정 뒤 8px로 PASS. (2) 표식을 지운 사본에서 N2 표식·블록 검사 2개가 FAIL.
- **v1.1.4 알려진 한계 정정:** 간격 0px는 실제 결함이 아니라 측정 시점 착오였어. v1.1.4 항목의 "알려진 한계"는 이 버전에서 닫혔어.
- **무결성:** `AI_START_HERE.md`·`VERSION`·`CHANGELOG.md`와 `MANIFEST.sha256`을 다시 만들었어. 파일 수 변화 없음.

## v1.1.4 (2026-12-08): 떠 있는 알림 시안에 움직임을 넣고 N1~N3를 시안 기준 자동 검사로 (patch)

- **성격:** 시안(`docs/rules/assets/float-notice-preview.html`)·검사·문서만 바뀌었어. 토큰 값·이름은 v1.1.3과 같아(patch).
- **시안 움직임:** 등장 200ms `ease-out`(8px 올라오며 투명도), 퇴장 120ms `ease-in`. 감소 모드(`prefers-reduced-motion: reduce`)는 이동 없이 투명도만 120ms. 시간은 `--motion-duration-*` 토큰을 쓰고, 없으면 같은 값을 기본값으로 둬. 정적 모습(위치·모양·문구)은 그대로야. 퇴장 재생은 `?notice=hide` 쿼리로 볼 수 있어(시안 확인용).
- **자동 검사(`verification/interaction-test.js`, `N1-N3`):** N1 알림 표시 전후 본문 `top` 동일·클릭 통과·하단 메뉴 위, N2 알림 규칙의 색·그림자 리터럴 0과 라이트·다크 글자 대비 4.5:1 이상, N3 등장·퇴장 시간·이징과 감소 모드 이동 0을 확인해. FAIL→PASS: 시안의 등장 시간을 300ms로, 글자색을 밝게 바꾼 사본에서 새 검사 3개가 FAIL이었고 원본은 PASS였어.
- **QA 체크리스트(`docs/06`) N1~N3:** 자동(시안) + 사람(제품 근거) 표기로 바꿨어. 이 세 항목은 시안 기준 게이트에 들어가 FAIL이면 게이트가 FAIL이 돼. 제품 적용은 여전히 사람 판정이야.
- **알려진 한계:** 시안의 알림 아래 끝과 하단 메뉴 위 간격은 측정상 0px야. `docs/rules/motion.md` §1.7 설명의 8px과 달라. 정적 모습을 바꾸지 않는 조건이라 이번에는 고치지 않았어(후속 확인).
- **무결성:** `MANIFEST.sha256` 해시 갱신, 대상 파일 수 변화 없음(새 파일 없음).

## v1.1.3 (2026-12-08): 넓은 화면 증거와 떠 있는 알림 QA 추가 (patch)

- **성격:** 문서·검증·캡처만 바뀌었어. 토큰 값·이름은 v1.1.2와 같아(patch).
- **넓은 화면 증거(`docs/rules/responsive-layout.md` R5):** 규칙은 375·1440 확인 그대로 두고, 게이트 증거 폭을 1360에서 1440으로 맞췄어. 데스크톱 참조 시안 2개를 1440 폭으로 캡처해 `images/screens/check-1440.json`과 PNG 2개를 추가했고, `verification/check.py`가 가로 넘침·대비·에러 0을 확인해(없거나 어기면 FAIL). Owner 결정: "규칙은 1440 유지, 게이트에 1440 추가". 기존 1360 증거는 그대로 둬.
- **QA 체크리스트(`docs/06-qa-checklist.md`) 39→42:** 떠 있는 알림 N1(본문을 밀지 않음·클릭 통과), N2(토큰만 사용·글자 대비 4.5:1 이상), N3(움직임 시간·이징·감소 모드)을 추가했어. 세 항목은 사람 판정·제품 근거 항목이라 자동 판정 필수 항목이 아니야(자동 필수로 두면 게이트 미구현으로 전체 FAIL).
- **요일 오류:** 2026년 달력과 안 맞던 요일을 고쳤어. `docs/04-guidelines.md` §3 예시 11월 25일 (화)→(수), `docs/rules/assets/float-notice-preview.html`의 11월 25일 (화)→(수), 11월 22일 (토)→(일), 11월 28일 (금)→(토), 12월 2일 (화)→(수).
- **무결성:** `MANIFEST.sha256` 해시 갱신, 대상 파일 226→229(새 캡처 파일 3개 추가, 삭제 0).

## v1.1.2 (2026-12-08): 규칙 문서 상태와 시안 요일을 실제와 맞춤 (patch)

- **성격:** 문서·시안만 바뀌었어. 토큰 값·이름은 v1.1.1과 같아(patch).
- **움직임 상태(`docs/rules/motion.md`):** Carelog 감소 모드 fade의 "미충족"(RPL-367 후속) 문장을 실제 코드 기준 "충족"으로 바꿨어. 패널·확인창 감소 모드 fade와 저장 알림 감소 모드 등장이 120ms로 바뀌었어(carelog-fe dev `3c052d6`, 코드·단위 테스트 기준). 런타임 실측은 아직 NOT_RUN이야. 규칙 값은 그대로야.
- **시안 요일(`preview/screens/`):** 2026년 달력과 안 맞던 요일 5종을 고쳤어. 11월 25일 (화)→(수), 11월 22일 (토)→(일), 11월 28일 (금)→(토), 12월 2일 (화)→(수), 2026년 11월 24일 (월)→(화). 시안 15개 파일과 생성기 사본 `_build.py`에 28곳을 직접 고쳤고, 요일 글자 외 변경은 없어. 생성기는 다시 돌리지 않았어.
- **남은 것(후속):** `docs/04-guidelines.md` §3 예시의 `11월 25일 (화)`와 `docs/rules/assets/float-notice-preview.html`의 같은 요일 오류는 이번 범위 밖이라 그대로 뒀어.
- **무결성:** `MANIFEST.sha256` 해시만 갱신. 대상 226개 목록은 그대로야.

## v1.1.1 (2026-12-08): 날짜 표기 정리와 검증 강화 (patch)

- **성격:** 문서·검증·시안만 바뀌었어. 토큰 값·이름은 v1.1.0과 같아(patch).
- **검증 강화:** `verification/check.py`가 `tokens/foundation.tokens.json`의 `motion` 그룹을 뺀 값 지문을 `tokens-baseline.json`의 `v1_0_0_value_fingerprint`와 대조해. v1.1.0 sha·지문을 같이 고쳐도 기존 토큰 값 변경을 잡아(실패 주입으로 확인).
- **시안 날짜 표기:** `preview/screens/`(규범 시안)의 옛 날짜 문자열을 `docs/rules/date-display.md` 형식으로 바꿨어. `2026.09.30`·`2026-09-30` → `2026. 09. 30.`, `2026-11-24 14:05` → `2026. 11. 24. 14:05`, 시각만 있던 `11월 10일 14:10` → `11월 10일 (화) 14:10`(요일은 2026년 기준 계산). 생성기 사본 `preview/screens/_build.py`도 같이 바꿨어.
- **문서:** `docs/04` §3의 "섞여 있어" 문장을 이력으로 고쳤어(새 규칙 없음).
- **무결성:** `MANIFEST.sha256` 해시만 갱신. 대상 파일 목록은 226개 그대로.

## v1.1.0 (2026-12-08): v1.1 규칙 층 연결과 움직임 시간 토큰

- **근거:** Owner 2026-12-07 "v1.1.0 일괄" 결정, 2026-12-08 진행 지시(Jira RPL-391, 상위 RPL-148). 병합 전 Design Engineering Main 독립 검수.
- **규칙 7개(`docs/rules/`):** 저장 결과와 다음 행동, 움직임 최소 규칙과 체감 기준선, 화면 요소 전환(`motion.md` §1.9)·화면 이동(§1.10), 반응형 레이아웃(R1~R5), UX 문구, 날짜 표기(기본형·정밀형), 넓은 화면 두 칸 동작(W3~W7). 목록·승격 기록은 `docs/rules/README.md`, 변경 기록은 `docs/rules/CHANGELOG.md`. 각 문서의 "다음 단계 계획" 절은 비규범이야.
- **토큰 3개 추가(minor):** `motion.duration.short` 120ms, `motion.duration.medium` 200ms, `motion.duration.long` 280ms(`$type: duration`, 상한). 이징은 키워드 유지. 기존 토큰 값·이름은 v1.0.0과 같아(motion 그룹을 뺀 값 지문 일치). 문구는 최상위 버전 설명과 `shadow.overlay-light`(떠 있는 알림 추가)만 바뀌었어. 기준선 `verification/tokens-baseline.json`·`.md`.
- **연결:**
  - `AI_START_HERE.md`: §2 읽는 순서 3번에 `docs/rules/`, §3 우선순위 `docs/02` > `docs/rules/` > `docs/05` > `docs/04` > `docs/06`, §6 새 화면 절차.
  - `docs/04`: §3 날짜 행을 기본형·정밀형으로 갱신(정본 `date-display.md`), §4에 R1~R5·W3~W7 요약과 링크, §5 폭 1024.
  - `docs/02`: §4 오버레이 행에 떠 있는 알림, §1·§3·§5에 `motion` 분류와 `motion.md` 링크.
- **검증:** `preview/tokens.css`에 `--motion-duration-*`, `check.py`가 `ms` 값을 대조(조합당 토큰 해석 157 → 160, CSS 대조 79 → 82, `verification/token-compare.md` 갱신). `MANIFEST.sha256`에 `docs/rules/` 11개 파일 추가(215 → 226).
- **v1.1.x 후속:** `docs/06` QA N1~N3(떠 있는 알림·움직임), `preview/screens/` 규범 시안의 날짜 문자열을 새 형식으로, 게시본(캔버스) 반영, 제품 코드의 시간 상수를 토큰으로 옮기기(각 제품).

## v1.0.0 (2026-11-24): 확정

- **확정 근거:** Fable Delta Review PASS(필수 결함 0)와 Owner 승인. Sol Delta Review는 Owner 결정으로 생략했어.
- **토큰:** 값은 rc1·rc2와 같아. `$description`의 상태 문구만 DRAFT에서 v1.0.0으로 바꿨어. 11개 파일의 바이트 sha는 바뀌었어(`verification/tokens-baseline.md`).
- **검증:** 토큰 동일성 기준을 고정 파일 `verification/tokens-baseline.json`으로 옮겼어. 바이트 sha와 값 지문을 함께 봐. 실패 주입 케이스 10(토큰 값 변경)을 추가해 10/10.
- **문서:**
  - 상태 줄을 v1.0.0으로 바꿨어.
  - Fable Delta N2 오탈자 4건을 고쳤어.
  - N1은 후속 FN-12로 등록했어.
- **게시본:** Design System 캔버스에 적용했어(v1.1 `1795500023-8f64` → v1.0.0 `1795520200-aa00`). 테마 6개, 컴포넌트 15, 패턴 13, 화면 카드 17. v1.1 화면 카드와 Badge는 `archived/`로 옮겼어. Haiku 게시본 재검증 PASS. 적용 기록은 `handoff/APPLY_RESULT_v1.0.0.md`에 있어.

## v1.0.0-rc2 (2026-11-24): rc1 검수 Closure

- **입력:** Fable(CHANGES_REQUIRED, M1~M3)과 Sol(CHANGES_REQUIRED, MAJOR 4 / MINOR 2)의 독립 검수.
- **버튼:**
  - 전역 리셋을 우선순위 0(`:where`)으로 낮춰 컴포넌트 타이포가 실제로 적용되게 했어.
  - Small은 시각 36에 투명 확장을 더해 조작 영역 44가 되게 했어.
  - Small·Text·Chip의 최소 너비를 44로 맞췄어.
  - 칩이 줄 안에서 줄어들지 않게 했어(`flex-shrink:0`).
- **Finance:**
  - 정본 용어로 맞췄어: "학습 노트", "판단 기록 남기기", "학습 노트로 남기기".
  - 판단 기록과 학습 노트를 나눴고, Decision Context는 판단 기록에만 둬.
  - Guest 인증 복귀 명세를 새로 썼어(서버 초안 인증 실패와 분리).
- **Carelog:**
  - 상태별 시간 수정 규칙을 정했어.
  - Responsive는 기본 권고로 두고, 제품 Host·LOCK이 우선해.
  - Teal·Compact·16/10은 미래 마이그레이션 후보로 표기했어.
- **검증:**
  - `run-gate.sh`를 만들었어. 결과 5종 PASS/FAIL/ERROR/NOT_RUN/MISSING을 구분하고, exit 코드는 0·1·2·3이야.
  - 새 검사를 넣었어: computed style(X8), 조작 영역·겹침(X3b), 글자 잘림(X9), style 속성 리터럴 검사.
  - `fault-inject.sh`로 실패 주입 9건을 돌려.
  - 모든 경로는 상대 경로야.
- **화면 구분:**
  - 데스크톱 2개는 "비규범 참고 시안"으로 표기했어.
  - 검수 주석은 `.anno`로 UI 문구와 분리했어.
- **문서:**
  - `AI_START_HERE.md`를 새로 만들었어.
  - 캔버스 v1.1 컴포넌트 문서를 비규범 참고로 동봉했어(`reference/canvas-v1.1/`).
  - 후속 목록 `docs/10`을 만들었어.
  - 문서와 화면 사이의 모순을 정리했어.
- **토큰:** rc1과 바이트까지 같아.

## v1.0.0-rc1 (2026-11-24): Delta Closure 고정

- vNext-2 후보 C, B·C 표현 강도 통합, Delta Closure(사실 선택 칩, status.neutral, 복기 0건 등)를 고정했어.
- DTCG 2025.10 토큰 11개 파일, 화면 23개, QA 36항목.
