# 캔버스 v1.1 컴포넌트·패턴 문서 사본 (비규범 참고)

- **규범이 아니야.** rc2 규범은 `tokens/`, `docs/02`, `docs/05`, `docs/04`, `docs/06`이야. 내용이 다르면 rc2가 우선해(`AI_START_HERE.md` §3).
- 출처: 게시된 Design System 캔버스 v1.1 `project/` (결정 로그 2026-11-24 v1.1 항목이 있는 판). 이 세션이 게시본을 읽어 받은 로컬 사본을 그대로 복사했어. 내용은 고치지 않았어.
- 왜 넣었나: rc1의 `docs/05`는 Button, Modal, 체크 3종만 자세히 적고, 나머지 컴포넌트는 ZIP 밖 캔버스 문서에 기대고 있었어(Fable §5, Sol MINOR-02). rc2는 그 의존을 ZIP 안으로 옮기고, 어느 부분이 아직 유효한지 아래에 적었어.
- 통합(한 벌로 합치기)은 후속 FD-1이야(`docs/10-followups.md`).

## 컴포넌트별 의존 정리 (원문 직접 확인)

| 컴포넌트 | v1.1 원문 | rc2에서 우선하는 곳 | 그대로 유효한 v1.1 내용 | v1.1과 rc2가 다른 점 |
|---|---|---|---|---|
| Button | `components/Button/README.md` | `docs/05` §2 Button | — | 위계 이름(Primary 등) → 강도 variant(strong, subtle, neutral, text, text-neutral, danger-text, danger-strong). small 36 시각, 44 조작 영역 |
| Modal | `components/Modal/README.md`, `03-components.md` 모달 동작 계약 | `docs/05` §3 Modal | 포커스 이동, 배경 inert, Tab 순환, ESC=취소, 포커스 복귀 | 없음. rc2는 동작 계약을 그대로 재사용 |
| Choice | `components/Choice/README.md` | `docs/05` §3a (Checkbox, Select Chip) | 터치 44, 라벨 전체 반응, 네이티브 select, 3개 이하 배타 선택은 Segmented | Select Chip(aria-pressed) 신설. Status Display는 Choice가 아니라 Status / Indicator |
| Badge | `components/Badge/README.md` | `docs/02` §10, `docs/05` §5 | 읽기 전용, 누를 수 있게 만들지 않음 | 상태색은 브랜드를 참조하지 않음(rc2 토큰) |
| Card | `components/Card/README.md` | `docs/02` §4, §10.2 | 한 가지 일, 섹션 제목은 카드 밖 | 테두리·그림자 없음, 반경 16 |
| InfoRow | `components/InfoRow/README.md` | — | 라벨 낮은 위계, 값 높은 위계 | 열 폭은 rc2 `ds.css`의 `.kv` 규칙 |
| ListItem | `components/ListItem/README.md` | — | 카드 안 divider로만 나눔, 행 56 이상 | rc2와 따로 대조하지 않음 |
| Notice | `components/Notice/README.md` | — | 연한 배경 안내, role status/alert | rc2와 따로 대조하지 않음 |
| Field | `components/Field/README.md` | — | 라벨 위, 도움말·오류 아래, 플레이스홀더는 라벨이 아님 | Carelog Input 최종 계약은 미정(v1.1 그대로) |
| BottomSheet | `components/BottomSheet/README.md` | — | 폰 전용, 데스크톱은 Popover 등 | rc2와 따로 대조하지 않음 |
| Navigation | `components/Navigation/README.md` | `docs/02` §9 (Host 우선) | 기기 폭에 따라 Host가 고름 | 공통 Responsive는 기본 권고, 제품 Host·LOCK이 우선 |
| StateViews | `components/StateViews/README.md` | — | Empty·Loading·Error가 같은 자리에서 바뀜 | rc2와 따로 대조하지 않음 |

"—"는 rc2 규범 문서에 따로 명세가 없다는 뜻이야. 그 컴포넌트는 지금 이 v1.1 원문을 참고하되, 토큰·클래스는 rc2(`preview/ds.css`)를 써.

## 낡은 표현 (그대로 따라 쓰지 마)

- `04-patterns.md`의 "학습 기록"은 옛 용어야. 정본은 **"학습 노트"**야(`docs/04` §2).
- `04-patterns.md` 패턴 7 "판단 / 학습 / 다시 검토" 버튼 묶음은 rc2에서 바뀌었어. 결과 화면의 Strong은 "판단 기록 남기기" 하나이고, "학습 노트로 남기기"는 별도 카드의 Subtle이야(`docs/02` §10.5).
- `03-components.md`의 Carelog "B안 적용 예"는 rc2에서 "Teal 우선 후보, 미래 마이그레이션 후보"야. Carelog LOCK은 바뀌지 않았어.
- Toast, Tooltip, Date picker, Table은 v1.1에도 rc2에도 없어(후속).
