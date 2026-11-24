# 07 공식 레퍼런스 · 스킬 반영 추적표

## 1. 상태 표기

| 표기 | 뜻 |
|---|---|
| CONFIRMED | 메인 세션이 이미 확인한 내용이야. 근거는 대부분 검색 스니펫이고, 재조사하지 않았어. |
| SNIPPET | 이번 세션의 Haiku 조사에서도 검색 스니펫으로만 확인했어. |
| NOT_VERIFIABLE | 이번 세션에서는 원문 확인이 불가능해. designtokens.org와 www.w3.org는 DNS 해석 실패로 접속할 수 없었어. |
| 작성자 지식 | 원문 확인 없이 작성자가 아는 규격대로 적용했어. 검수 대상이야. |

## 2. 추적표

| 출처 | 확인 상태 | 채택 원칙 | 반영 위치 | 검증 방법 | 결과 |
|---|---|---|---|---|---|
| DTCG Format 2025.10 | 안정판 사실: CONFIRMED. 세부 형식: 작성자 지식 + NOT_VERIFIABLE | `$type`, `$value`, `$description`, 중괄호 alias `{a.b}`, 그룹 `$type` 상속, color `{colorSpace, components, hex}`, dimension `{value, unit}` | `tokens/*.tokens.json` 11개 | alias 해석, CSS 매핑 대조(Haiku) | `verification/` 결과 참조 |
| DTCG dimension 단위 (Delta) | 작성자 지식(px·rem만 허용), 원문 NOT_VERIFIABLE | letterSpacing을 em → px로 변경 | `density.*` typography 6건 | check.py에서 em 잔존 0, CSS 자간 일치 | `verification/token-compare.md` |
| DTCG 복합 타입 (typography, shadow) | SNIPPET (용어집에 복합 타입으로 나옴) | 정식 타입으로 사용. typography는 fontFamily, fontSize, fontWeight, lineHeight(비율), letterSpacing. shadow는 color, offsetX, offsetY, blur, spread | `density.*`의 `typography`, `foundation.shadow` | 원문 대조 필요 | UNKNOWN. 원문과 다르면 typography를 `font.size` + `font.weight` + `lineHeight` 개별 토큰으로 풀어 쓰는 대안을 씀 |
| DTCG Color module (OKLCH 지원) | CONFIRMED (메인 세션) | sRGB 중심 관리, OKLCH 원본은 문서로 보존 | `docs/03-oklch-conversion.md`, `palette.cyan`·`teal`의 `$description` | 변환 색차·대비 계산 | 색차 0.02~0.40, 대비 기록 |
| DTCG Resolver 2025.10 | `sets`·`modifiers` 존재: CONFIRMED. 세부: NOT_VERIFIABLE | 해석 규칙을 문서·매핑표로만 둠(엔진 없음) | `docs/02-foundation.md` §2 | 4조합 해석 재현(Haiku) | 결과 참조 |
| IBM Carbon | CONFIRMED (테마 4종, 역할 토큰, 레이어) | 역할 기반 색 이름, 모드별 재정의, 레이어 단계(page → card → inset → overlay) | `semantic.*`, `02` §4 | 레이어 중첩 QA (G3) | 대표 화면 위반 0 |
| Atlassian | 네이밍 구조: CONFIRMED. 테마·밀도: UNKNOWN | `분류.속성.수식어.상태`. 강조(bold/subtle)와 의미 분리 | `02` §3, §7 | 이름 규칙 검토 | 적용 |
| USWDS | CONFIRMED (제한 spacing·font 스케일) | 간격 9단계, 글자 9단계, 스케일 밖 값은 예외 기록 | `foundation.space`, `font.size`, `04` §5 | CSS 리터럴 검사(Haiku) | 결과 참조 |
| 토스 UI 관찰 | 공식 가이드: NOT_FOUND. 이미지: 이 세션 미첨부, 메인 세션 관찰만 받음(NOT_VERIFIABLE) | 배경 위 페이지 머리, 카드 밖 섹션 제목, 테두리·그림자 없는 카드, inset, 아껴 쓰는 브랜드색, 연한 주요 버튼 | 후보 B, 추천 C, `01` §2 | 후보 비교 | C에 부분 채택. 진한 버튼은 1개 허용 |
| Figma Variables | OKLCH 지원: NOT_FOUND. 모드 수: UNKNOWN (포럼 기준 Pro 4) | sRGB hex를 정본 값으로. 모드는 product × mode 4조합으로 쓰면 Pro 4 안에 듦 | `08` §4 | 이관 단계 | 후속 |
| WCAG 2.2 AA | 2.5.8, 1.4.10, 1.4.4, 1.4.11, 2.4.11: CONFIRMED (메인). 3.3.7, 3.3.8: NOT_VERIFIABLE (3.3.8 AA는 SNIPPET) | 4.5:1, 3:1, 24px 대상, 320 Reflow, 포커스 가림 방지, 중복 입력 방지, 인지 기능 테스트 없는 인증 | `05` 명세, `06` QA X1~X7 | 렌더 대비, 320 넘침, 대상 크기 | 대표 화면 미달 0. 2.4.11, 1.4.4, 3.3.7, 3.3.8은 FE 단계(NOT_RUN) |
| WAI-ARIA APG (Dialog) | 작성자 지식 | 포커스 진입, 순환, ESC, 복귀, `aria-modal` | `05` §3 | Modal 키보드 스크립트 | 게시본 통과 |

## 3. 스킬 활용

요청된 스킬은 다음 6개야: `design:design-system`, `design:design-critique`, `design:accessibility-review`, `frontend-design:frontend-design`, `design:ux-copy`, `design:design-handoff`.

| 스킬 | 원문 열람 | 실제 로드 | 실제 사용 |
|---|---|---|---|
| design:design-system | 아니오 | 아니오. 이 세션의 사용 가능 스킬 목록에 없음 | 아니오. 같은 범위(토큰 계층·명세)를 작성자 판단으로 수행 |
| design:design-critique | 아니오 | 아니오. 목록에 없음 | 아니오. 비평은 `01`에 직접 작성 |
| design:accessibility-review | 아니오 | 아니오. 목록에 없음 | 아니오. WCAG 2.2 AA 기준으로 직접 검증 |
| frontend-design:frontend-design | 아니오 | 아니오. 목록에 없음 | 아니오 |
| design:ux-copy | 아니오 | 아니오. 목록에 없음 | 아니오. `04` §2 직접 작성 |
| design:design-handoff | 아니오 | 아니오. 후속 단계 | 아니오 |
| (참고) artifact-design | 아니오 | 아니오 | 아니오. 캔버스는 Design System 유형 지침을 따름 |

스킬을 설치하는 일은 별도 승인 범위라 하지 않았어.
