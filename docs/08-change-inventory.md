# 08 변경 목록 · 기능 계약 비교 · 이관 제약 · 적용 범위

## 1. 토큰 이름 대응 (v1 게시본 → vNext-2 초안)

| v1 | vNext-2 | 값 변화 |
|---|---|---|
| bg-page | color.bg.page | 같음 |
| surface | color.surface.card | 같음 |
| surface-subtle (#f7f8fa) | color.surface.inset (#f2f4f6) | **바뀜**: 카드 안에서 보이게 진하게. #f7f8fa는 Primitive `palette.gray.50`으로 남김 |
| surface-sunken | color.surface.control | 같음 |
| text-primary | color.text.strong | 같음 |
| (없음) | color.text.body #333d4b / #d1d6db | **신설**: 본문과 제목의 톤 위계 |
| text-secondary / tertiary / disabled | color.text.* | 같음 |
| divider / border-default / border-control | color.line.divider / border / control | 같음 |
| primary / primary-deep / primary-bg | color.brand.strong / deep / subtle | 같음. Carelog C(Green) 삭제(Owner 결정) |
| primary-border | (삭제) | 선택 표시는 면으로 함 |
| on-primary | color.brand.on-strong | 같음 |
| focus | color.focus | 같음 |
| success / warning / error / conflict / info (+bg) | color.status.success / warning / danger / conflict / info .fg / .bg | 같음. `-border` 6개 삭제(안내 면에 테두리를 쓰지 않음) |
| error-solid / on-error-solid | color.status.danger.solid / on-solid | 같음 |
| (없음) | color.status.neutral.fg / bg | 신설(취소됨 등) |
| secondary, secondary-fg, muted, muted-fg | (삭제) | 중복 별칭 정리. 버튼 강조는 컴포넌트 variant로 |
| (없음) | Carelog 다크 브랜드: cyan / teal `dark-*` | **신설 후보** (대비 검증 완료, Owner 확정 대기) |
| sp-* | space.* (Primitive) + layout.* (Density) | 값 같음. 역할 토큰 신설 |
| radius-* | radius.* | 같음 (D3 후보) |
| control-h / control-h-compact 48 / 40 | size.control-comfortable 48 / compact **44** | **Compact 40 → 44**: 모바일 터치 영역을 줄이지 않음(D2). 데스크톱은 반응형 예외로 40 |
| 타입 8단 (display 28 등) | typography 9역할 × 2밀도 | display 28 삭제. page-title 24/22, reading·label 신설 |
| shadow-none / shadow-overlay | shadow.overlay | none은 기본값이라 삭제 |
| icon-*, bp-*, content-max, rail-width | size.touch-min, size.rail (나머지는 반응형 Host 결정) | 브레이크포인트는 문서 규칙으로 |

## 2. 컴포넌트·패턴: 유지 / 수정 / 추가 / 통합

| 기존 | 판정 | 내용 |
|---|---|---|
| Button | 수정 | 강조 5종 + danger 2종. 의미와 강조 분리. Compact 높이 44 |
| Field | 유지 | 입력 글자 16, 경계 `line.control` |
| Choice | 수정 | 체크 표시를 중립색으로(브랜드 채움 삭제). 읽기 전용 체크 상태 표시 추가 |
| Card | 수정 | 페이지 머리 카드 금지, `inset`이 유일한 중첩 |
| Badge | 수정 → Status Label로 이름 변경 | 상태 전용. 메타 배지 삭제 |
| InfoRow | 수정 | 고정 라벨 열 → `kv-row` / `kv-stack` |
| Notice | 통합 | 중립 안내는 `inset`으로. 상태 안내는 Status Label + 문장 |
| Modal | 유지 + 보강 | 3택 배치, 취소 문구 규칙 |
| BottomSheet | 유지 | |
| Navigation | 수정 | 탭 아이콘 + 라벨, 선택 탭은 `text.strong`(브랜드색 아님) |
| StateViews | 유지 | |
| ListItem | 수정 | 레일 색을 상태 토큰으로(info / warning / neutral) |
| (신규) Page Header | 추가 | 메타 → 제목 → 보조 |
| (신규) Timeline | 추가 | 원래 기록 → 복기, 방문 기록 |
| (신규 후보) Chips, Selected Row, sr-only | 보강 후보 | 화면 제작 중 인라인으로 만든 것. `ds.css`로 올릴지는 검수 후 결정 |
| 패턴 12개 | 11개 유지, 1개 통합 | "카드 내부 안내"는 `inset`으로 통합. "상태 + 다음 행동"은 Status Label 규칙으로 갱신. 새 패턴: 페이지 머리, 기록 흐름 |

## 3. 기능 계약 비교

| 계약 | v1 게시본 | vNext-2 대표 화면 | 판정 |
|---|---|---|---|
| Finance 검토/저널 2탭, Home 없음 | 있음 | 탭 2개(아이콘 + 라벨) | 보존 |
| 확인할 것 / 확인된 사실(출처·기준일) / 해석 / 모르는 것 | 있음 | 있음 + 해석의 근거 사실 연결 복원 | 보존(보강) |
| 결과 화면 체크 상태 | 조작 가능 | 읽기 전용("검토 시점의 내 확인 상태") | 통합 시안에 맞춤. **Owner 확인** |
| 확인된 사실 선택 저장 | v1.1에서 문구 수정 | 같은 문구 | 보존 |
| 판단 기록 작성 진입 | "판단 기록 남기기"(즉시 저장으로 오해 가능) | "판단 기록 쓰기"(작성 화면으로 이동) | 보존(문구 개선) |
| 복기는 새 기록, 원본 보존 | 문장 2개 | 타임라인 + 문장 1개 | 보존 |
| 학습 기록 복기 진입 | 판단 기록 화면에 함께 표시 | 학습 기록 상세에서 표시(데스크톱 안내 문장) | 보존. 폰 학습 기록 상세는 Finance 전체 적용 때 만듦 |
| 저널 수정·삭제(숨김·복원) | 앱바 아이콘 | 앱바 텍스트 "수정"·"숨기기" | 보존. 복원 목록은 전체 적용 때 |
| 다음에 확인할 질문 | 학습 기록 예시에만 | 판단 기록에도 표시 + 추가 | 통합 시안에 맞춤 |
| 이어쓰기, 교체, 충돌 | 제안 · 모의 표시 | 같은 표시, 입력 카드 다음에 배치 | 보존 |
| 온보딩 "시작하기", 로그아웃, 인증 실패, 지연 응답 | 대표 화면에 없음 | 명세(`05` §4)에만 있음 | Finance 전체 적용 때 검증 |
| 금지어 | 없음 | 없음 | 보존 |
| Carelog 상태 3개 + 표현 2개, 순서, 레일 + 텍스트 | 있음 | 있음. "예정 · 준비됨"을 한 라벨로 | 보존. LOCK 값 변경 없음 |
| Carelog "AI에게 물어보기" | 현행 유지 표시 | 현행 유지 표시 | 계약 확인 대기 |
| Carelog 카드 반경 12 (LOCK) | 비교안 16 | 후보 화면만 16, LOCK은 12 유지 | 대표 화면 비교로 결정(D3) |

## 4. Figma 이관 제약 (후속 작업용)

| 항목 | 제약 | 대응 |
|---|---|---|
| 색 공간 | Figma Variables의 OKLCH 지원: NOT_FOUND | 정본 값을 sRGB hex로 둠(이미 그렇게 함) |
| 모드 수 | 플랜별 상한 UNKNOWN (포럼 기준 Pro 4) | Color 컬렉션은 4모드(Finance L·D, Carelog L·D). Carelog A/B 비교는 별도 파일이나 브랜치로 |
| 밀도 | 같은 컬렉션에 두면 모드가 늘어남 | Density는 별도 Number·Typography 컬렉션(2모드) |
| 복합 typography | Variables는 단일 값만 다룸 | Text Styles 9 × 2로 만들고, 크기·줄높이는 Number Variable에 연결 |
| shadow | Variables로 못 씀 | Effect Style 1개(overlay) |
| alias | Variables alias 지원 | Primitive → Semantic 연결을 그대로 유지 |
| 정본 | DTCG JSON이 단일 데이터 정본 | Figma와 React에서 값을 독립 수정하지 않음. 변경은 토큰 파일 → 양쪽 반영 순서로 |
| 컴포넌트 | Variants = 강조 × 크기 × 상태 | Button은 7 × 2 × 4. 의미는 Variant로 만들지 않음(조합 폭증 방지) |
| Auto Layout | 간격·패딩을 `layout.*` Variable에 연결 | |

## 5. 장기 재사용 원칙

- 공통 Foundation · Components · Patterns · Guidelines와 제품 기능 화면을 분리해. 제품 화면은 공통 클래스·토큰만 조합하고, 새 색·크기·컴포넌트를 만들지 않아.
- 승인된 DTCG 토큰 파일이 버전 관리되는 단일 정본이야. 저장소 위치와 변환 도구는 후속(범위 밖).
- 새 화면에서 필요한 게 생기면 "보강 후보"로 기록하고, 검수를 거쳐 공통으로 올려.

## 6. 실제 적용 범위와 검증 조건

| 단계 | 범위 | 조건 |
|---|---|---|
| 지금 (완료) | 게시본 v1.1 수정 26개 | Owner 승인됨. 게시본 검증 통과 |
| 지금 (검수용) | vNext-2 토큰 초안, 후보 비교, 대표 화면, 명세, QA | 게시본에 적용하지 않음. 로컬 파일 |
| 다음 | 캔버스 구조를 vNext-2로 교체 | Sol High 검수 + Owner 승인 후. `prompts/sonnet-apply.md` |
| 이후 | Finance 전체 화면 적용 → Figma → React | 별도 승인. Carelog 마이그레이션과 LOCK 변경은 별도 승인 |

## 7. Delta 변경 내역 (v1 확정 전 마지막 주요 개선, 2026-11-24)

| 대상 | 변경 | 이유 |
|---|---|---|
| `tokens/density.*` | typography letterSpacing 6건 `em` → `px` (page-title −0.48 / −0.44, section-title −0.18, key-value −0.22 / −0.20). `$description`에 원래 em 값 기록 | DTCG dimension은 px·rem만 허용(작성자 지식, 원문 대조는 Sol 검수). 시각 결과는 같음 |
| `preview/tokens.css` | 역할 9개 × 밀도 2의 `--type-*-weight`, `--type-*-tracking` 추가 | 이전에는 굵기·자간이 ds.css 리터럴이라 토큰과 대조할 수 없었음(Finding 6) |
| `preview/ds.css` | 타이포 역할과 버튼이 굵기·자간 토큰을 읽음. 신규: `.checkbox`, `.select-chip`, `.key-block`. 제작 피드백에서 채택: `.chips`, `.list-row.sel`, `.sr` | Finding 3, 6. 새 토큰은 없음 |
| `docs/02` | §7 행동 강조 갱신(완료 화면과 탐색 화면 구분, 위험 행동 의미 보존), §10 표현 강도 규칙 신설(Content Hierarchy, Surface, Rhythm, 체크 3종, Composition Patterns) | Owner 방향(B·C 통합) |
| `docs/04` | 표현 원칙 0번 추가, 선택된 컨트롤의 브랜드색 허용, 예외 목록 2개 추가 | |
| `docs/05` | §3a Checkbox · Status Display · Select Chip 명세, §3b 확인된 사실 선택 저장 상호작용, Button 사용 규칙 갱신 | Finding 2, 3 |
| `docs/06` | A1 수정, A5·K1·K2·V1·V2 추가 (30 → 35항목) | Finding 5, 7 |
| 화면 | Delta 3화면 신설(`fin-journal-d`, `fin-result-d`, `care-customer-d`, Light·Dark). Carelog 고객 목록에 "고객 추가", 일정 상세에 "메모 수정" | 우선 화면 비교, Finding 4 |
| 컴포넌트 수 | 추가 없음(체크 2종은 기존 Choice 컴포넌트의 변형으로 분류). 새 토큰 없음 | 과설계 방지 |

## 8. Delta Closure (v1.0.0-rc1 고정, 2026-11-24)

### 8.1 Owner 확정 방향 반영

| 방향 | 반영 위치 | 기존 계약과 대조 |
|---|---|---|
| Strong은 "완료 화면 전용" 규칙이 아니라 행동 중요도 원칙 + 예시 | `02` §7(세 질문), `05` Button 사용·강조 × 의도 행렬, `06` A1 | 충돌 없음 |
| 확인된 사실: 결과 화면에서 고르고, 작성 화면에서 최종 확인·수정, 실제 저장은 기록 저장 때만 | `05` §3b 1~7단계 | FROZEN §7, Guard 3, 통합 시안(작성 화면 선택)과 충돌 없음. 작성 화면 6단계가 통합 시안 역할을 유지함 |
| 복기하기: 기본 Subtle, 0건이면 안내와 발견성 강화 | `02` §10.5, 화면 `fin-journal-d`, `fin-journal-d-empty` | FROZEN §4·§9(저널 상세에서 복기하기로 진입, 복기는 새 기록)와 충돌 없음 |
| Carelog 신규 브랜드는 Teal(B) 우선, 카드 16 / 컨트롤 10 유지로 검수 | `tokens/brand.carelog-b.*` 우선, A는 비교안 유지. 반경 토큰 그대로 | Carelog LOCK 변경 없음(라이브 제품 card 12 유지). 신규 디자인 시스템 후보값일 뿐 |

결정 요청이 필요한 계약 충돌은 0건이야.

### 8.2 필수 3건과 함께 점검 항목

| # | 항목 | 처리 |
|---|---|---|
| R1 | Select Chip 라벨 고정, 상태 표현, 문구 | 라벨 "함께 남기기" 고정. 상태는 `aria-pressed` + 체크 아이콘 + Subtle 면. "남김" 삭제. `aria-labelledby`로 사실 문장 연결. 요약은 해요체 문장. "남기다"와 "저장" 구분(`04` §2, QA K3) |
| R2 | status.neutral 정합화 | 토큰 파일에 있고 실제로 참조돼(`.status` 기본, Status Display 체크). 값은 Primitive 직접 참조 대신 `color.text.secondary`·`color.surface.control` 별칭으로 바꿨어(값 동일). Status Display는 Status / Indicator로 재분류 |
| R3 | 복기 0건 | 빈 상태 문장 + Subtle "복기하기". 1건 이상일 때도 진입점은 복기 섹션 맨 위 |
| C1 | 사실 6개 이상 | 기본 칩과 quiet 변형(꺼짐이 텍스트 강도)을 6개 데이터로 렌더해 비교했어. 4개 이상이면 quiet 추천 |
| C2 | 비활성 이유 | `disabled` 대신 `aria-disabled` + `aria-describedby` 이유 문장(포커스 유지) |
| C3 | K1 판정 기준 | 세는 것과 세지 않는 것을 명시(`02` §10.1, `06` K1) |
| C4 | Key Block | 컴포넌트가 아니라 패턴으로 문서화(`02` §10.5) |
| C5 | 2.4.11 | `scroll-padding-bottom` ≥ 고정 하단 높이를 명세와 ds.css에 넣음 |
| 선택 | Button 강조 × 의도 행렬 | `05` §2에 반영 |


## 9. rc2 Closure (v1.0.0-rc2, 2026-11-24)

- 입력: Fable 독립 검수(CHANGES_REQUIRED, M1~M3)와 Sol 독립 검수(CHANGES_REQUIRED, BLOCKER 0 / MAJOR 4 / MINOR 2).
- 두 검수 모두 재설계가 필요 없다고 판정했어. rc2는 지적된 곳만 고쳤어.
- **토큰 11개 파일은 rc1과 바이트가 같아**(sha256 대조는 `verification/out/` 참조). 해석 순서, 브랜드·모드·밀도 분리, B·C 규칙도 바꾸지 않았어.

**§8.1 정정:** rc1은 "결정 요청이 필요한 계약 충돌은 0건"이라고 적었는데, 이건 틀렸어. 용어("학습 기록" 대 정본 "학습 노트"), CTA("쓰기" 대 정본 "남기기"), 맥락 범위(학습 노트에도 적용되는 것처럼 보임)가 정본과 달랐어(Fable M3, Sol MAJOR-02). rc2는 정본 쪽에 맞췄어. "쓰기"는 Owner 결정 후보로만 남겨.

| 묶음 | 원 Finding | rc2 수정 | 주요 파일 |
|---|---|---|---|
| A | Fable M1, Sol MAJOR-01 | 버튼 리셋을 `:where(.ds) :where(button)`로 낮춰 컴포넌트 타이포가 적용되게 함. Small 36 시각 + `::after` 4px 확장으로 44 조작 영역. Small·Text·Chip 최소 너비 44. computed style과 조작 영역은 X8·X3b로 실측 | `preview/ds.css`, `docs/05` §2, `docs/06` X3a·X3b·X8 |
| B | Fable M3, Sol MAJOR-02 | 정본 용어·CTA로 맞춤. 판단 기록과 학습 노트를 나눔. Decision Context는 판단 기록에만 둠(최소 맥락: 질문, 체크리스트 문구·버전, 확인 상태, 기록 시점). Guest 인증 복귀(§3c)는 서버 초안 인증 실패(§4)와 따로 둠. FE DTO에 맥락 필드가 없다는 점을 명시 | `docs/02` §10·§10.5, `docs/04` §2, `docs/05` §3a·§3b·§3c·§4, `fin-result-d*` 화면 |
| C | Sol MAJOR-03 | Carelog 시간 수정 규칙(PLANNED→scheduledAt, OCCURRED→occurredAt + scheduledAt 보존, CANCELLED→수정 없음·occurredAt 만들지 않음). 공통 Responsive는 기본 권고이고 제품 Host·LOCK이 우선. Teal·Compact·반경은 미래 마이그레이션 후보 | `docs/02` §2·§9, `docs/04` §4, `docs/05` §5 |
| D | Sol MAJOR-04 | 기존 스크립트 3개를 확장해 게이트를 만듦: 상대 경로, PASS/FAIL/ERROR/NOT_RUN/MISSING, 필수 결과가 하나라도 PASS가 아니면 non-zero 종료, computed style·조작 영역·중첩 검사, style 속성까지 리터럴 검사(예외 목록과 대조), 실패 주입 9건. 새 QA 엔진은 만들지 않음. Strong은 사람 판정으로 둠 | `verification/*` |
| E | Fable M2, Sol MINOR-01 | 데스크톱 2개를 "비규범 참고 시안"으로 표기. 지우지 않고 고치지도 않음. PASS로 보지 않음 | 데스크톱 2개 화면, `AI_START_HERE.md` §4 |
| F | Fable AI 제안, Sol MINOR-02 | AI 진입 문서. 캔버스 v1.1 컴포넌트 문서를 비규범 참고로 동봉하고 의존을 정리. 문서·화면 모순 정리(고객 메모 body, 인라인 스타일 서술, 검수 주석을 `.anno`로 분리) | `AI_START_HERE.md`, `reference/canvas-v1.1/`, `docs/05` §1, `docs/09`, 화면 |

후속(구현하지 않음)은 `docs/10-followups.md`, Finding별 상태는 `handoff/FINDING_CLOSURE_rc2.md`에 있어.

## 10. v1.0.0 확정 (2026-11-24)

- 근거:
  - Fable Delta Review가 rc2를 PASS로 판정했어. 필수 결함 0이고 v1 확정을 추천했어.
  - Owner가 v1 확정과 게시본 적용을 승인했어.
  - Sol Delta Review는 Owner 결정으로 생략했어.
- **한계로 남겨:** Sol rc1 원문은 이 세션에 MAJOR-02 이후가 잘린 채 첨부됐어. MAJOR-03 이후는 메인 세션 요약을 기준으로 처리했고, Sol의 rc2 재검수는 하지 않았어.
- 바뀐 것은 값이 아니라 표기뿐이야.
  - 토큰 11개 파일: `$description`의 "DRAFT, not approved"를 v1.0.0으로 바꿈. **값·타입·참조는 같아**(값 지문 대조는 `verification/tokens-baseline.md`).
  - 문서 상태 줄(`01`, `02`, `05`, `tokens/README.md`, `AI_START_HERE.md`), `VERSION`, `prompts/sonnet-apply.md`의 버전 표기.
  - 토큰 동일성 검사의 기준을 `MANIFEST.sha256`에서 고정 파일 `verification/tokens-baseline.json`(바이트 sha + 값 지문)으로 옮김. MANIFEST를 다시 만들어도 토큰 변경을 숨길 수 없게 하려는 거야. 실패 주입에 케이스 10(토큰 값 변경 → `tokens.values` FAIL)을 더해 10/10을 확인했어.
- Fable Delta Review 비차단 지적
  - N1(MINOR, 결과 화면 "기록으로 이어가기" 제목): 화면은 바꾸지 않고 후속 FN-12로 둠.
  - N2(오탈자 4건): 모두 고침.
    - 이 문서 §9 실패 주입 7건 → 9건
    - `05` §5 원문 대조 표기
    - `05` §3c 근거 절 번호 §3.2·§6
    - `reference/canvas-v1.1/README.md` Button 강도 이름
- 게시본 적용: Design System 캔버스 v1.1(`1795500023-8f64`) → v1.0.0(`1795520200-aa00`). Haiku 게시본 재검증 PASS(`handoff/APPLY_RESULT_v1.0.0.md`).
- 변경 이력 전체는 `CHANGELOG.md`에 있어.
