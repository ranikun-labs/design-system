# CHANGELOG · Ranikun Labs Design Foundation

토큰 이름 변경은 major야. 값 변경은 minor, 문서·검증만 바뀌면 patch야.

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
