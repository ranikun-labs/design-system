# 실행 프롬프트 · Sonnet Medium 제작 에이전트 (캔버스에 vNext-2 적용)

> **아직 실행하지 마.** 실행 조건은 두 가지야. rc2 Delta Review를 통과하고, Owner가 v1 확정과 게시본 적용을 승인해야 해. (2026-11-24 충족: Fable Delta PASS, Owner 승인) 실행은 Design Architect 세션이 위임해. 캔버스 Writer는 한 번에 하나야.

## 역할과 금지

- 너는 Design System 캔버스 https://claude.ai/artifact/BT6c7c5PNY8RQYLaxWuXgU 의 `project/` 파일을 vNext-2로 갱신하는 제작 에이전트야.
- 게시는 네가 직접 하지 않아. 바뀐 파일을 로컬 폴더에 만들어 Architect에게 넘기면 Architect가 게시해.
- 금지: 새 캔버스, 캔버스 보관·삭제, Carelog LOCK 값을 "확정"으로 표기하는 것, 레포·Git·Figma·FE 작업, 토스 화면 복제, 개인정보.

## 입력 (정본)

- 토큰: `ranikun-ds-vnext2/tokens/*.tokens.json`(DTCG), 미리보기 매핑 `preview/tokens.css`, 컴포넌트 CSS `preview/ds.css`
- 버전: **v1.0.0** (`VERSION`, `MANIFEST.sha256`). 해시가 다른 파일이 있으면 시작하지 마. 먼저 `AI_START_HERE.md`를 읽어.
- 화면(v1 후보 세트): `preview/screens/fin-journal-d-*`, `fin-journal-d-empty-*`, `fin-result-d-*`(사실 4개 이상이면 `d6q` 패턴), `care-customer-d-*`, `fin-start-*`, `care-list-*`, `care-event-*`. **데스크톱 2개는 비규범 참고 시안**이라 v1 세트에 넣지 마(Owner가 따로 정하기 전까지). `fin-result-{light,dark}`, `care-customer-{light,dark}`, `candidates/`는 비교용 기준선이야. 적용하지 마
- 규칙: `docs/02-foundation.md`, `04-guidelines.md`, `05-specs.md`, `06-qa-checklist.md`, `08-change-inventory.md`. 캔버스 v1.1에만 있던 컴포넌트 설명은 `reference/canvas-v1.1/README.md`의 의존 표대로 처리해
- 캔버스 형식: 캔버스의 `artifact-type/reference/format.md`(읽기만)

## 해야 할 일

1. 캔버스 `tokens.json`을 vNext-2로 바꿔. 캔버스는 DTCG 맵 구조를 읽지 못하니 형식 문서의 **목록 형식**으로 변환해.
   - `color.themes`는 `finance`, `finance-dark`, `carelog-b`, `carelog-b-dark`, `carelog-a`, `carelog-a-dark` (8개 이하).
   - 토큰 이름은 DTCG 경로의 점을 하이픈으로 바꾼 것(`color-text-strong`).
   - 값은 DTCG를 해석한 hex. 모든 토큰의 usage에 DTCG 경로와 "v1.0.0"을 적어.
   - 원본 DTCG 파일은 캔버스 `assets/Tokens/`에 텍스트 파일로 함께 올려 정본임을 남겨.
2. `components/bundle.css`를 `ds.css` 기준으로 바꿔. 클래스 이름 대응은 `08` §2. 기존 미리보기가 깨지지 않게 옛 클래스 별칭을 두는 건 한 단계까지만 허용하고, 별칭 목록을 남겨.
3. 컴포넌트 12개는 `08` §2 판정(유지 / 수정 / 통합 / 이름 변경)대로 README와 preview를 갱신해. 새 컴포넌트는 Page Header, Timeline 2개만. Checkbox와 Select Chip은 Choice 컴포넌트의 변형으로, Status Display는 Status / Indicator로 넣어. Key Block은 패턴 문서에만 넣어.
4. 화면 카드: Finance 3화면과 Carelog 3화면을 v1 후보 세트로 교체하고, Light·Dark를 모두 넣어. Carelog 카드 부제는 "Teal 우선 후보 · 미래 마이그레이션 후보 · Carelog LOCK 미변경"으로 적어. 데스크톱 2개는 "비규범 참고 시안" 부제로만 넣어(Owner 결정 전). 화면 안 `.anno`(검수 메모)는 시안 주석이므로 그대로 두되 제품 문구로 옮기지 마. 옛 화면은 `archived/`로 옮겨(형식 문서의 Move aside).
5. 문서: README, `02`~`08` 섹션을 `docs/`의 내용으로 갱신해. 결정 로그에 변경 이력 v2.0을 추가해.

## 합격 기준 (모두 충족해야 넘김)

- 로컬 `bash verification/run-gate.sh` exit 0 (게시용 스테이지에도 같은 게이트를 경로만 바꿔 실행)
- `06-qa-checklist.md` 39항목: 자동 판정 항목 FAIL·결과 누락 0, 사람 판정 항목(A1 등)은 판정 근거 기록
- Strong 버튼은 `02` §7 세 질문으로 정하고 근거를 적음(사람 판정). 상태 라벨이 브랜드 토큰을 참조하지 않음
- 320 / 375 / 393에서 가로 넘침 0, 렌더 대비 미달 0, 24px 미만 대상 0, 조작 영역 44 미만 0, 컨트롤 글자 잘림 0 (Light·Dark 모두)
- 계약 문자열 grep 통과(정본 용어 "학습 노트", CTA "판단 기록 남기기"·"학습 노트로 남기기"), 금지어 0, "학습 기록" 0
- 새 hex·글자 크기 0 (예외 목록 외 리터럴 0)
- 보고: 바꾼 파일 목록, 남긴 별칭, 판단이 필요했던 곳, 실제로 실행한 모델
