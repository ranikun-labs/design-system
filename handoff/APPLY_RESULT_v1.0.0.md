# 게시본 적용 결과: Design Foundation v1.0.0 → Design System 캔버스

- 작성: Design Architect 세션, 2026-11-24
- 승인: Owner가 이 세션에서 직접 승인했어. 내용은 Fable Delta Review PASS에 따른 v1 확정, v1.0.0 스탬프, `APPLY_AND_REVERIFY_rc2.md` 절차로 게시본 적용·재검증이야. Sol Delta Review는 생략했어.
- 대상 캔버스: https://claude.ai/artifact/BT6c7c5PNY8RQYLaxWuXgU. 새 캔버스는 만들지 않았어.

## 1. 버전

| 시점 | 캔버스 버전 id | 내용 |
|---|---|---|
| 적용 전 | `1795500023-8f64` | v1.1 (캔버스 버전 기록에 남아 있음) |
| 적용 1차 | `1795520180-9c94` | 변경 101개 + 옮김 30개(archived 사본 30 + 원래 경로 삭제 30) |
| **적용 최종** | **`1795520200-aa00`** | 인덱스 `design-system.json`의 `lastChange`만 갱신(다른 키는 그대로) |

- Writer는 Architect 하나였어.
- Sonnet은 로컬 스테이지만 만들었고 게시하지 않았어.

## 2. 무엇을 바꿨나

| 묶음 | 내용 |
|---|---|
| 토큰 `tokens.json` | 테마 6개: finance, finance-dark, carelog-b, carelog-b-dark, carelog-a(비교 전용), carelog-a-dark. 색 토큰 이름은 rc2 CSS 변수 이름과 같아(`color-text-strong` 등). 값은 DTCG를 해석한 hex이고, 모든 usage에 DTCG 경로와 v1.0.0을 적었어 |
| 밀도 | 캔버스 테마는 색만 바꿀 수 있어. 그래서 밀도 값은 `density-comfortable` / `density-compact` 두 가족(각 44)에 두었어. `bundle.css`가 테마 접두어로 고르게 했어(finance* → Comfortable, carelog* → Compact) |
| `components/bundle.css` | `preview/ds.css` 규칙을 그대로 쓰고 밀도 매핑 블록만 더했어. 옛 클래스 별칭은 없어 |
| 컴포넌트 15 | Button, Field, Choice(Checkbox·Select Chip), Card, StatusLabel(신규, Badge 대체), InfoRow, Notice(inset + 상태 문장으로 통합), Modal(키보드 계약 유지), BottomSheet, Navigation, StateViews, ListItem, PageHeader(신규), Timeline(신규), BrandThemes |
| 패턴 13 | 기존 12개를 새 클래스로 다시 썼어 + PatRecordFlow(검토 결과 → 판단 기록 / 학습 노트) |
| 화면 17 | 규범 15: Finance 시작·결과(+사실 6개 quiet)·저널·저널 빈 상태, Carelog 목록·고객·일정 × Light/Dark. 비규범 데스크톱 참고 2 |
| 문서 | README(브랜드 북), 02~07 다시 씀, 08 결정 로그는 기존 텍스트를 바이트 그대로 두고 v2.0 항목만 추가, Cover |
| 옮김 | v1.1 화면 카드 14개(28 파일)와 Badge(2 파일)를 `project/archived/`로 옮겼어. 읽은 바이트 그대로이고 삭제한 것은 없어 |
| 그대로 | 폰트 파일, `tokens.css`·`manifest.json`·`api/`(쓰지 않음), Carelog LOCK |

## 3. 재검증

| 검증 | 실행 | 결과 |
|---|---|---|
| 스테이지 자체 검증 (Sonnet, 제작자 보고) | 토큰 582 대조, 렌더 46, 화면 본문·높이, 계약 문자열, 모달 | 모두 PASS (`verification/canvas-apply/stage-report.md`) |
| Architect 검토 (Opus, 직접) | 토큰 6테마·샘플값, `bundle.css`와 `ds.css` 차이(규칙 손실 0), 미리보기 리터럴 색 0, 렌더 5장 눈으로 확인 | PASS |
| **게시본 재검증 (Haiku Medium 요청, 실효 claude-haiku-5-5, 직접 실행)** | 게시본 132개 sha가 게시 묶음과 일치, 옮긴 30개 부재, archived 30개가 v1.1과 바이트 동일, **게시된 바이트로** 렌더 46개(JS 오류·넘침·대비·24px·44px·잘림 0), 화면 17/17 본문 일치, 계약 문자열, 모달 키보드 12/12, 인덱스 키 보존 | PASS. 폰트 바이트 대조 1건만 NOT_RUN(목록 해시로 확인) (`verification/canvas-apply/HAIKU_CANVAS_CHECK_v1.0.0.md`) |

**한계:**
- 렌더 검사는 `format.md`의 "tokens.css as compiled" 설명대로 tokens.css를 직접 재현해서 했어. 캔버스 페이지가 실제로 만든 tokens.css와 실제 미리보기 프레임에서 확인한 것은 아니야(NOT_RUN).
- 스크린리더, 실기기, 200% 확대는 NOT_RUN이야.
- Haiku 검증 에이전트가 작업 중 send_message를 빈 인자로 한 번 잘못 호출했어. 권한 분류기가 거부해서 전송되지 않았어.

## 4. 판단이 필요했던 곳 (Architect 결정)

1. 밀도는 토큰 두 가족에 두고 `bundle.css` 매핑으로 처리했어.
   - 이유: 캔버스는 색 외의 값을 테마별로 바꿀 수 없어.
2. 화면은 모드별로 따로 카드를 만들었어(Light와 Dark를 한 카드에 넣지 않음).
   - 이유: 같은 id를 쓰는 스크립트가 한 카드 안에서 충돌하지 않게 하려고.
3. 모달 패널, 스크림, 바텀시트, 스켈레톤, 입력 오류, Radio·Segmented는 `ds.css`에 클래스가 없어.
   - 해당 미리보기 안에서 토큰만 써서 정의했어.
   - 공통 CSS로 올릴지는 후속(FD-1)에서 정해.
4. 비활성 칩(`aria-disabled`)은 대비 검사에서 뺐어. WCAG 1.4.3의 비활성 컴포넌트 예외야.

## 5. 되돌리기

- 직전 버전은 `1795500023-8f64`(v1.1)야.
- 되돌릴지는 Owner가 정해.
- 로컬 rc1·rc2·v1.0.0 ZIP은 모두 보존돼 있어.
