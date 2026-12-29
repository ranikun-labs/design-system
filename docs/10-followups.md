# 10. 후속 작업 목록 (v1.0.0에서 구현하지 않음)

- 기준: v1.0.0 (rc2 + v1 스탬프). 출처는 Fable 검수 §5·§6, Sol 검수, 메인 세션 rc2 Closure 지시, Fable Delta Review(N1)야.
- 이 목록에 있는 항목은 **rc2에서 고친 것이 아니야.** Finding Closure에서는 DEFERRED로 표시해.
- 각 항목에는 처리 시점, 완료 조건, 근거를 적었어.

## 1. Foundation 정착 (v1 확정 직후 ~ 게시본 적용 때)

| # | 항목 | 완료 조건 | 근거 |
|---|---|---|---|
| FD-1 | 컴포넌트 명세를 한 벌로 통합 | 캔버스 v1.1에만 있는 10개 컴포넌트(Badge, BottomSheet, Card, Choice, Field, InfoRow, ListItem, Navigation, Notice, StateViews)를 `docs/05`에 옮기고 rc2 클래스·토큰으로 갱신. `reference/canvas-v1.1/` 의존 0 | Fable §5, Sol MINOR-02. rc2는 원문을 비규범 참고로 동봉만 함 |
| FD-2 | 규범 문서·AI 진입 문서를 정본으로 고정 | `AI_START_HERE.md`가 Git 정본에 있고, 게시본 README가 그 문서를 가리킴 | Fable §6-4 |
| FD-3 | 버전·CHANGELOG | `CHANGELOG.md`에 rc1→rc2→v1 기록. 토큰 이름 변경은 major | Fable §6-4 |
| FD-4 | Git 정본 위치 (**Owner 결정**) | 저장소 하나에 승인된 DTCG·규범 문서·검증 스크립트·이력을 둠. Figma·React는 단방향 파생이고 Drift를 추적. 양방향 동기화·플랫폼·새 Harness는 만들지 않음 | Fable §6-4, 메인 지시 |
| FD-5 | ~~게시본(캔버스) 적용~~ **v1.0.0에서 완료** (캔버스 버전 `1795520200-aa00`) | Haiku 게시본 재검증 PASS | `handoff/APPLY_RESULT_v1.0.0.md` |
| FD-6 | ~~토큰 `$description`의 "DRAFT" 정리~~ **v1.0.0에서 완료** | 값 지문 동일, sha 변경은 `verification/tokens-baseline.md` | Fable §5 |
| FD-7 | 캔버스 미리보기 전용 스타일 공통화 | 모달 패널·스크림·바텀시트·스켈레톤·입력 오류·Radio·Segmented를 `ds.css`에 올리거나 명세에 두고 미리보기 인라인 0 | v1.0.0 캔버스 적용 중 발견(`APPLY_RESULT` §4) |

## 2. Finance 전체 디자인 (v1 확정 뒤)

| # | 항목 | 완료 조건 | 근거 |
|---|---|---|---|
| FN-1 | 사실 선택과 요약 사이 거리 | 사실 섹션 머리에 "기록에 함께 남길 사실 · N개 고름"을 두거나, 선택 순간 요약이 화면 안에 있음(393×852) | Fable §3: 칩과 요약 사이 879px |
| FN-2 | 선택 개수 즉시 확인 | 선택 수가 칩 근처에서 바로 바뀌고 aria-live로 전달됨 | 메인 지시 |
| FN-3 | Quiet Chip 개수별 일관성 | 개수와 상관없이 칩 모양 한 가지 | Fable §5 |
| FN-4 | 긴 질문·판단 제목 | 페이지 제목 최대 줄 수와 말줄임·펼침 규칙 | Fable §5 |
| FN-5 | 인라인 보정 공통화 | `literal-exceptions.json`의 `known_debt` 0 (예: `margin-right:-8px` 반복) | Fable §5, Sol MAJOR-04 |
| FN-6 | 판단 기록 작성 화면 (흐름 5~7) | 맥락·사실 최종 확인·수정, 저장, 실패. 상호작용 시험 통과 | Sol F2 잔여 |
| FN-7 | 학습 노트 상세·편집 | 독립 초안 경로. 맥락 없음 | Fable M3, Sol MAJOR-02 |
| FN-8 | 온보딩, 로그인 | | Fable §6 누락 |
| FN-9 | Guest 인증 취소·실패·성공 복귀 화면 | `docs/05` §3c 계약대로 동작하는 상호작용 시험 | Sol MAJOR-02 |
| FN-10 | 설정·숨김·복원 | | Sol §6.1 |
| FN-11 | 데스크톱·제품별 Responsive | 비규범 데스크톱 참고 2개를 rc2 규칙으로 새로 만듦. Tablet Portrait 상단 내비 보존 | Fable M2, Sol MINOR-01 |
| FN-12 | 결과 화면 "기록으로 이어가기" 제목 (Fable Delta N1, MINOR) | 규범 결과 화면(`fin-result-d*`)에 정본 §3.2와 FE `handoff.heading`의 "기록으로 이어가기" 제목을 두고, rc2의 "판단 기록으로 남기기"·"학습 노트" 두 섹션을 그 아래로 묶음. 계약 문자열 검사에 추가 | Fable Delta Review N1. v1.0.0은 화면을 바꾸지 않고 후속으로 둠 |

## 3. Figma (Finance 전체 디자인과 병행 가능)

| # | 항목 | 완료 조건 |
|---|---|---|
| FG-1 | Variables (컬렉션: 모드·브랜드·밀도) | 6개 지원 조합(Dev AI 2개 포함)의 값이 토큰 해석값과 일치 (자동 대조) |
| FG-2 | 복합 토큰 변환 (typography, shadow) | Text Style·Effect Style로 변환하고 대조표 |
| FG-3 | Alias·매핑 검증 | 별칭 유지 여부를 기록 |
| FG-4 | Components·Variants, Auto Layout | Button(크기·강도), Choice(Checkbox, Select Chip), Status, Card, Modal, Timeline |
| FG-5 | 2~3화면 Pilot | `fin-result-d`, `fin-journal-d`, `care-customer-d`를 Figma로 재현해 렌더와 비교 |

## 4. React (Gate C)

| # | 항목 | 완료 조건 |
|---|---|---|
| RE-1 | Tailwind v4·shadcn 변수(`--primary`, `--muted` 등) 대응표 | 별칭 층으로 점진 이전. 컴포넌트를 전면 재작성하지 않음 |
| RE-2 | JSON → CSS 변수 변환 | 스크립트 1개. 별도 플랫폼 없음 |
| RE-3 | hover·pressed 토큰 | 정하고 대비를 확인 |
| RE-4 | 맥락 토글 | native checkbox (정본 §7.2) |
| RE-5 | 기존 라우팅·인증·API·상태·DTO·테스트 보존 | 기존 테스트 통과 |
| RE-6 | E2E, 200%, 실기기, 스크린리더, 키보드, 색각 | 결과 기록 |
| RE-7 | Decision Context 영속화 (**Owner·BE·Privacy 결정 뒤**) | DTO 필드, 질문 원문 저장 여부가 결정됨 |

## 5. Carelog 마이그레이션 (별도 승인)

| # | 항목 | 완료 조건 |
|---|---|---|
| CM-1 | 웜 배경(#f6f5f2) 대 중립 배경 | Owner 결정 |
| CM-2 | 예정 레일 표현(브랜드 → 상태색) | Owner 결정 |
| CM-3 | ~~반경 12/8 대 16/10~~ **종결**: 2026-11-24 Owner 결정으로 16/10 적용(canon 4e777ac) | Owner 결정 (LOCK 변경) |
| CM-4 | "준비됨" 대 "예정 · 준비됨" 라벨 | 규칙 한 줄 |
| CM-5 | "정리 필요" 라벨 수 일관성 (목록 1개, 일정 상세 2개) | 규칙 한 줄 |
| CM-6 | Date/Time Picker, 업무 밀도 | 명세와 시안 |

LOCK 변경은 별도 Owner 승인 없이는 하지 않아.

## 6. 향후 확장

- 세 번째 제품이 생길 때 제품별 Semantic·배경 틴트 슬롯을 검토해. **지금 미리 추가하지 마.**
- 완료 조건: 실제 필요가 두 제품 이상에서 확인되고, 기존 제품 해석값이 바뀌지 않음.
