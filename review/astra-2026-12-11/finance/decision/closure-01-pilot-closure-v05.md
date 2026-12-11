# Finance Direction Pilot v0.5 종결 보고 (2026-12-11)

## 결론
- Pilot 판정: **PARTIAL**. Owner 판정을 그대로 기록한다.
- v0.5는 **대표 디자인 후보**로 보존한다. 최종 제품 디자인 승인과 Pilot 성공 선언은 보류 상태다.
- 기존 Pilot 기준은 "현재 제품 대비 5개 중 4개 이상 개선"이다. 결과는 3개 우세, 2개 유사여서 기준에 닿지 않았다.
- 비교 조건(데이터·질문·언어)이 달랐다. 그래서 3개 우세도 디자인 자체 효과로 단정하지 않는다.
- 이번 회차 수정: R1(1440 기준일 말줄임)과 고정 예시 고지만 최소 수정했다. 독립 Delta 검수 결과는 `04-review-r1/delta-r1.md`에 있다.

## 1. 보존 상태
| 항목 | 위치 | 고정값 |
|---|---|---|
| v0.5 검수 대상 | `06-preserved/v05-original/index.html` | sha256 `49c4e6c1ed6aa2681a1b5d319c9cb519f3f046a615c0488a74744738c81c5e5d` (Owner가 ChatGPT에서 확인한 값과 같음) |
| v0.5.1 (R1 수정본) | `01-design/index.html` | sha256 `be06aedd105c53033d272dc913f26e7c25d774292a7bf1b051e47a3ef688f762` |
| v0.1–v0.4 캡처 | `06-preserved/product-design-v0.4-captures.zip` | `preserve-manifest.sha256` 132개 해시 |
| 방향 와이어프레임 | `06-preserved/finance-direction-wireframes.zip` | — |
| 이전 통합본 | `06-preserved/finance-direction-pilot-v05.zip` | 93개 파일, 전 회차 산출물 전체 |
| 전략 검토(Fable) | 이전 통합본 안 `pilot-zip` 핸드오프 | 재조사 안 함 |

## 2. 같은 조건 비교 가능성 (요청 5)
| 조건 | 현재 제품 | v0.5 | 같게 맞출 수 있나 |
|---|---|---|---|
| 질문 | FE fixture 고정 질문 (ETF 예시) | 자유 입력, 결과는 한결반도체 고정 | 아니오 |
| 데이터 | 수치 없는 ETF fixture | 합성 재무 3사 × 8분기 | 아니오. FE에 같은 데이터를 넣으려면 fixture 코드를 바꿔야 함. 이번 범위에서 제품 코드 변경은 금지 |
| 언어 | 한국어 | 한국어 | 예 |
| viewport | 375·1440 캡처 있음 | 375·1440·1280·320·393 | 예 |
| Runtime | 스냅샷(5a1b65b)은 있으나 개발 서버 꺼짐 | 정적 HTML | 서버 재기동은 가능, 데이터 주입은 불가 |

- 판정: 동일 조건 비교는 **실행하지 않음(NOT_RUN)**. 이유: 같은 데이터 주입에 제품 코드 수정이 필요하다.
- 모의 기준 화면(현재 제품 구조에 합성 데이터를 얹은 가짜 화면)은 만들지 않았다. 만든다면 "모의 기준 화면"으로 표시해야 하고, 현재 제품 화면이라고 부르면 안 된다.
- 기존 비교 캡처(`02-current-product/`)는 2026-12-10 실제 Runtime 캡처다. 비교 조건 차이를 표시한 채로 유지한다.

## 3. 효과 구분 (요청 5)
| 구분 | 효과 | 근거 |
|---|---|---|
| 확인됨 | 제품 계약 대조 | contract-delta.md. 760 본문, 300 보조 열, 2탭, 폰 context back을 코드 줄 단위로 대조. 독립 검수 계약 10/10 PASS |
| 확인됨 | 대표 화면 선택 | 와이어프레임 A/B/C 중 A+C 결정 후 고품질 1회. v0.4는 보조 화면 위주였고, v0.5는 계약상 핵심 화면(/app/ask 결과)을 그림 |
| 확인됨 | 방향 재작업 감소 | v0.4는 고품질 4회 재작업 후 반려. v0.5는 방향 재작업 0회, 결함 수정 1회와 좁은 수정 1회 |
| 확인됨 | 계약 불일치 후보 발견 | 판단 기록으로 넘길 때 FE는 사실 전부를 기본으로 넘김. 문서는 명시 선택을 요구함. 확정 버그로 보지 않음(§6) |
| 부분 확인 | 시각 품질 | 독립 검수자와 Owner가 v0.4보다 낫다고 봄. 현재 제품 대비 비교는 조건이 달랐음 |
| 부분 확인 | 정보 밀도 | 현재 제품과 "유사" 판정 |
| 부분 확인 | 데이터 표현 | 합성 데이터에서 수치 정합 0 불일치, 결측 "미확인" 표기 확인. 실제 공시 데이터로는 미확인 |
| 미검증 | 실제 공시 데이터 활용 | DART 이용 조건 불명확. 완전한 행 0/24. 실제 데이터 Lane BLOCKED |
| 미검증 | 실제 사용자 평가 | 참가자 없음. NOT_RUN |
| 미검증 | 쓰론 대비 품질 | UNKNOWN |
| 미검증 | 다른 제품 재현성 | Carelog·Dev AI 미적용 |

- 추가 고품질 제작으로 PASS를 만들지 않는다.

## 4. 이번 회차 수정과 검수
- Writer: Haiku Medium 1명, 수정 1회. 원본은 보존하고 사본(`finance-dir-r1`)만 수정했다.
- 변경 범위
  - `.claim .src`의 줄바꿈 금지를 해제했다.
  - "기준일 날짜"를 한 덩어리(`.asof`, nowrap)로 묶었다.
  - 결과 머리에 고지 1줄을 추가했다: "시연용 고정 예시예요. 입력한 질문을 실제로 분석하지 않고 같은 합성 결과를 보여줘요."
  - 검토 시작 도움말 끝에 "이 시안은 고정 예시 결과를 보여줘요."를 추가했다.
- Writer 자체 점검 r4(독립 검수 아님)
  - 가로 넘침 0
  - JS 오류 0
  - 수치 불일치 0
  - 대비 4.5 미만 0 (최저 5.3)
  - 1280·1440 light/dark 16행 모두 잘림 없음. 2줄로 줄바꿈된다.
- 독립 Delta 검수: Haiku Medium, 대상 해시 be06aedd 고정. 판정 **READY_FOR_OWNER**. 결과는 `04-review-r1/delta-r1.md`.
  - 출처·기준일 PASS: 1280·1440 light/dark 4행 모두 "기준일 2026.09.30"까지 보이고 기준일 덩어리가 끊기지 않음
  - 모바일 PASS: 320·375 light/dark 페이지 가로 넘침 0
  - 회귀 PASS: 펼치기, 근거 시트 열기 → Esc 닫기 → 포커스 복귀, 담기 0→1
  - 고지 PASS: 임의 질문을 넣어도 고지가 375·1440 첫 화면에 보임
  - 범위 이탈: 없음
- 알려진 한계
  - MINOR-1: 375에서 고지 문장의 "같은"이 "같 / 은"으로 음절 단위로 끊긴다. 제안은 `word-break: keep-all`이다. 승인된 수정 1회를 다 써서 고치지 않았다.
  - NOTE-1: 고지가 보조 텍스트 강도라서 눈에 덜 띌 수 있다.
- 검증하지 않은 것(NOT_RUN): 320·375 dark와 1280의 육안 확인, 대비·키보드 재측정(Writer r4에서만 측정)
- Main 직접 확인: 두 해시를 재계산했다. 1440 light 캡처 1장을 직접 봤다. 기준일 2줄 표기와 고지 1줄을 확인했다.

## 5. 재현 정보 (375MB 스냅샷은 넣지 않음)
| 항목 | 값 |
|---|---|
| 현재 제품 기준 | finance-harness-fe origin/dev `5a1b65b225247a244d1848416607e375e600d6ef` (nav-map blob 58ad9656, product-policy blob 83427873) |
| 정책 문서 | finance-harness-docs origin/main `8d0a951`, origin/dev `23b90a4` |
| Design System | ds `claude/product-design-v02` 8bb7896 (변경 없음), origin/dev 82fd3c0 |
| 현재 제품 캡처 재현 | `git -C finance-harness-fe archive 5a1b65b` → `npm ci` → `npm run dev` → `/app`, `/app/ask` 375·1440 캡처. 인증 우회 없이 도달 가능 |
| 시안 재현 | `01-design/index.html`을 그대로 연다. 외부 의존 없음. 캡처는 `node cap.js <round>` (Playwright + Chromium) |
| 글꼴 | 캡처 환경에 Noto Sans CJK(apt `fonts-noto-cjk`)와 fontconfig 별칭 "Noto Sans KR"→"Noto Sans CJK KR"을 씀. Pretendard 렌더는 NOT_RUN |

## 6. 후속 인계 (쓰기 안 함)
- 실제 데이터: Finance Main의 기존 **RPL-298**에서 DART 이용 조건과 실제 데이터를 해결한다. 시장 데이터는 **RPL-293·301** 범위로 따로 둔다. 디자인 쪽 Lane은 BLOCKED로 유지한다.
- 근거 선택 기본값: Finance Main에 넘길 확인 항목이다. 확정 버그로 보지 않는다.
  - 결과 화면에서 기록 작성 화면까지 실제 선택·저장 계약이 무엇인지 확인한다.
  - 대상 코드는 AskPage L202와 decisionContext.ts L39다. 문서는 ux-delta L57-58/107-109/174다.
- Jira·Confluence 반영은 후보만 둔다(`02-direction-skill-v2.md` §6).
