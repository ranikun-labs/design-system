# Delta Review 인계: v1.0.0-rc2

- 작성: Design Architect 세션, 2026-11-24
- 대상: **v1.0.0-rc2만.** `VERSION`, `MANIFEST.sha256`으로 고정돼 있어. 게시본(캔버스 v1.1)에는 적용하지 않았어.
- **종합 검수를 반복하지 마.** rc1에서 바뀐 곳과 그 간접 영향만 봐 줘.
- 디자인 방향, 토큰, B·C 규칙은 두 검수에서 이미 "유지"로 판정됐고, rc2에서 바꾸지 않았어.

## 1. 먼저 실행할 것 (5분)

```
sha256sum -c MANIFEST.sha256 --quiet && echo MANIFEST OK
bash verification/run-gate.sh        # 기대: exit 0
bash verification/fault-inject.sh    # 기대: 9/9 (약 2분)
```

- 필요 환경: Python 3, Node, Playwright + Chromium.
- 경로는 모두 상대 경로야. 압축을 푼 위치에서 그대로 돌아가.

## 2. 검수 범위

| 묶음 | 원 Finding | 무엇이 바뀌었나 | 볼 곳 |
|---|---|---|---|
| A | Fable M1, Sol MAJOR-01 | 버튼 리셋 우선순위(`:where`), Small `::after` 44 조작 영역, 최소 너비 44, 칩 `flex-shrink:0` | `preview/ds.css` 12·82~97·152~161행 근처, `docs/05` §2·§3a, `docs/06` X3a·X3b·X8·X9 |
| B | Fable M3, Sol MAJOR-02 | 정본 용어와 CTA, 판단 기록과 학습 노트 분리, Decision Context 범위와 최소 맥락, Guest 복귀 §3c, DTO 한계 명시 | `docs/05` §3a·§3b·§3c·§4, `docs/02` §10.5, `docs/04` §2, `fin-result-d*` 화면 |
| C | Sol MAJOR-03 | Carelog 시간 수정 규칙, Responsive 우선순위, Carelog 후보 표기 | `docs/05` §5, `docs/02` §2·§9, `docs/04` §4 |
| D | Sol MAJOR-04 | 검증 게이트(결과 종류, exit, computed style, 조작 영역, 겹침, 잘림, style 속성 리터럴, 상대 경로), 실패 주입 9건 | `verification/run-gate.sh`, `fault-inject.sh`, `check.py`, `qa_static.py`, `interaction-test.js`, `literal-exceptions.json` |
| E | Fable M2, Sol MINOR-01 | 데스크톱 2개를 "비규범 참고 시안"으로 표기. 고치지 않음 | 데스크톱 HTML 2개, `AI_START_HERE.md` §4 |
| F | Fable AI 제안, Sol MINOR-02 | AI 진입 문서, 캔버스 v1.1 컴포넌트 문서 동봉과 의존 표, 문서·화면 모순 정리, 검수 주석 `.anno` 분리 | `AI_START_HERE.md`, `reference/canvas-v1.1/README.md`, `docs/09`, 화면의 `.anno` |

- Finding별 상태와 증거: `handoff/FINDING_CLOSURE_rc2.md`
- 바뀐 파일 전체: `handoff/CHANGED_FILES_rc2.md`
- 후속(구현 안 함): `docs/10-followups.md`

## 3. 먼저 볼 이미지

- `images/compare-rc2-finance.png`: 검토 결과와 저널 상세, rc1 대 rc2 (Light 393)
- `images/compare-rc2-carelog.png`: 고객 목록·고객 상세·일정 상세, rc1 대 rc2
- `images/compare-rc2-dark.png`: 검토 결과·고객 상세, Dark
- `images/screens/*-{393,375,320}.png`, `*-desktop-light-1360.png`: rc2 전체 렌더

## 4. 검수자에게 묻는 것

**Sol (규격·계약·접근성·증거)**

1. rc2의 게이트가 MAJOR-04 요구를 충족하는가?
   - 실패가 성공처럼 끝나는 경로가 남아 있는가?
   - 실패 주입 9건 외에 잡지 못하는 결함 유형이 있는가?
2. MAJOR-02의 §3b·§3c가 Finance UX 계약 §3~§7과 맞는가?
   - 이 세션은 finance-harness-docs·fe 원문을 직접 열지 못했어(권한 거부). 그래서 검수자 인용을 기준으로 썼어.
3. F2·F4·F6·R3의 잔여 판정(Closure §3·§4)에 동의하는가?
   - 첨부된 Sol 원문이 MAJOR-02 중간에서 끊겨 있었어. 그래서 MAJOR-03 이후는 메인 세션 요약을 기준으로 처리했어. 원문과 다른 점을 짚어 줘.
4. X3b 방식이 프로젝트 44 계약을 판정하기에 충분한가?
   - 방식: 시각 박스 + `::after`, 가장자리 위·아래 1px `elementFromPoint`, 겹침 0.
   - WCAG 2.5.8(24, AA)은 X3a로 따로 판정해.

**Fable (제품·시각·운영)**

1. 검토 결과의 "판단 기록으로 남기기" / "학습 노트" 분리가 핵심 순환(검토 → 기록 → 복기)을 약하게 만들지 않는가?
   - 학습 노트 카드가 화면 길이를 늘렸어(393에서 rc1 1743px → rc2 약 1919px).
2. `.anno` 표기가 시안 검토에는 보이고 AI 구현에는 혼동을 주지 않는가?
3. `AI_START_HERE.md`만으로 새 화면을 만들 때 아직 흔들리는 곳이 있는가?
4. 데스크톱 처리(D2)에 대해 "표기만" 추천을 유지하는가?

## 5. 증거 종류와 한계

- **직접 실행 PASS**(Opus Architect 세션이 rc2 최종본에서 실행): 게이트, 실패 주입, 렌더 4폭, 토큰 sha 동일성, rc1 무결성.
- **제작자 보고**(Sonnet 제작 에이전트): 화면 생성과 게이트 초안. 그 뒤 Opus가 결함 2건을 찾아 고치고(칩 잘림, X8 커버리지) 전체를 다시 실행했어.
- **독립 확인**(Haiku 검증 에이전트): 완성된 rc2 ZIP을 새 위치에 풀어 MANIFEST, 게이트 exit, 실패 주입, 토큰 동일성을 다시 실행했어. ZIP을 만든 뒤에 한 검증이라 결과는 ZIP 밖 별도 파일 `HAIKU_CHECK_rc2.md`로 전달해.
- **원문 직접 대조:** carelog-fe@c4d67d4 `customerEvent.ts`, `docs/design/carelog/README.md`(읽기 전용).
- **NOT_VERIFIABLE:** finance-harness-docs·fe 원문(이 세션 권한 거부), Sol 원문 MAJOR-02 이후(첨부가 끊김).
- **NOT_RUN:** 스크린리더, 실기기, 200%, 색각, 작성 화면·Guest 복귀 흐름, Figma·React.
- 공식 디자인 Skill은 이 세션에서 쓰지 않았어.
- rc2 작업 중 제작 에이전트가 rc1 `verification/` md 5개의 mtime을 바꿨어. 내용은 같고 rc1 MANIFEST는 175/175 그대로야(Closure §6).
- 이전 비교안(`fin-result-{light,dark}`, `care-customer-{light,dark}`, `carelogA`)도 같은 생성기로 다시 만들어져서 용어와 `.anno`만 바뀌었어. 배치는 같아. rc1 원본은 rc1 ZIP에 있어.

## 6. 판정 요청 형식

- 최종 판정: PASS / CHANGES_REQUIRED
- Finding별 동의 여부: CLOSED 동의 / 이견
- 새 Finding: BLOCKER / MAJOR / MINOR, 파일·줄, 최소 수정
- **v1 확정 가능 여부와 조건**
