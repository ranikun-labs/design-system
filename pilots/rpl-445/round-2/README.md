# RPL-445 2라운드: Finance 홈 "최근 기록" 빈 상태 장식 시안

> [비규범 시안] 승인 전 초안이에요. `docs/rules/decoration.md`(정식 규칙, 승격 조건은 PR #32·RPL-453)의 제약을 따른 시안이고, 제품 적용·정식 자산 등록은 아니에요.

## 0. 해결하려는 문제

- Finance 홈의 "최근 기록"이 비어 있을 때, 밋밋하지 않으면서 로딩·경고·버튼으로 읽히지 않는 장식 1개가 필요해요.
- 1라운드(원 1개, 막대, 원호)는 빈 아바타, 스켈레톤, 스피너로 읽혔어요(Jira RPL-445 코멘트 11325).
- 이번 라운드는 "기록이 쌓인다"는 의미가 읽히는 면 조합 3안을 만들어 비교했어요.

## 1. 방향별 비교 (375 Light 기준 캡처)

| 방향 | 파일 | 개념 | 장점 | 오인 위험 | 판단 |
|---|---|---|---|---|---|
| 쌓이는 기록 (stack) | `decor-home-empty-stack.svg` (v2), `decor-home-empty-stack-v1.svg` (v1) | 세로형 둥근 시트 3장을 계단식으로 겹침 | "쌓인 기록·문서 더미"로 읽힘. 세로 비율이라 기록 의미가 분명함 | 낮음. 파일 아이콘으로 읽힐 수 있으나 글자·아이콘 모양은 아님 | **추천** |
| 판단과 복기의 순환 (cycle) | `decor-home-empty-cycle.svg` | 엇갈린 반원 면 2개 | 면만으로 구성되어 선·호 스트로크 없음 | 높음. 반달이 끊긴 로딩 표시나 진행 아이콘처럼 읽힘 | 비추천 |
| 차분한 여백 (horizon) | `decor-home-empty-horizon.svg` | 낮은 둥근 지평 위로 작은 원이 반쯤 떠오름 | 차분하고 낮아서 화면을 가리지 않음 | 높음. 원 1개가 남아 있어 빈 아바타(1라운드 A 실패)와 같은 형태 | 비추천 |

## 2. 추천안과 이유

- 추천: **쌓이는 기록 (stack)**, v2.
- 이유: 세 방향 중 유일하게 "기록"이 쌓인다는 의미가 읽히고, 단일 원이나 호가 없어서 1라운드 실패 형태를 피해요.
- 버리는 것: cycle은 로딩 표시와 혼동되고, horizon은 원이 남아 아바타로 읽혀요.
- 숨은 비용: 면 3장이라 제품 slot 값으로 확정하면 장식 크기와 색 조합을 함께 관리해야 해요. 중립 토큰 안에서는 면 간 대비가 1.1~1.6:1로 낮아, 어두운 배경이나 다른 제품 색에서는 다시 확인해야 해요.

## 3. 측정 (`measure.json`, 캡처 14장)

측정 기준: 장식 높이 ÷ 빈 상태 블록(장식·제목·설명·버튼을 감싼 EmptyState 컨테이너) 높이. 이 분모는 `decoration.md` §1.1의 화면 높이 대신 빈 상태 블록 높이를 쓴 대체 산식이다. 블록은 화면보다 작아서 이 산식이 더 보수적이다. 겹침은 장식과 버튼의 boundingBox 교차 면적. 넘침은 scrollWidth > clientWidth. 대비는 장식 면 색과 카드 배경(`--color-surface-card`) 색의 WCAG 상대 휘도비.

| 항목 | 결과 |
|---|---|
| 장식 높이 / 빈 상태 블록 높이 | 64px / 320px = **0.20** (상한 1/3 = 0.33 이하) |
| 장식과 제목 사이 간격 | 40px (comfortable, `space-40`. compact는 `space-32`) |
| 버튼과 겹침 | 0px (전 캡처 공통) |
| 가로 넘침 | 없음 (320·375·393·1440, Light·Dark) |
| stack v2 면 대비 Light | 뒤 시트 1.46:1, 중간 시트 1.10:1, 앞 시트 1.19:1 |
| stack v2 면 대비 Dark | 뒤 시트 1.62:1, 중간 시트 1.11:1, 앞 시트 1.25:1 |

- 중간 시트 대비 1.10~1.11:1은 목표 범위(1.3~2.0:1)보다 낮아요. 중립 토큰 안에서 이 면은 카드와 거의 구분되지 않아요. 이 한계는 알려진 문제로 남겨요.
- v1 stack 측정(`cap-stack-v1-375-light.png`, `cap-stack-v1-375-dark.png`, `measure.json`의 `stack-v1` 항목): 높이 비율 0.20, 버튼 겹침 0px, 가로 넘침 없음. 면 대비 Light 1.46 / 1.19 / 1.10, Dark 1.62 / 1.25 / 1.11. 이번 수정 전 장식-제목 간격은 12px였어요.

## 4. 개선 1라운드 기록

- 관찰(v1 stack, Light 375 캡처 `cap-stack-375-light-v1.png`): 앞 시트(`--color-surface-inset`, 1.10:1)가 카드 배경과 거의 구분되지 않아 장이 2장처럼 보임.
- 변경: 중간 시트를 `--color-surface-inset`, 앞 시트를 `--color-surface-control`로 바꿈. 형태·크기·위치는 그대로.
- 변경 후 관찰(v2 `cap-stack-375-light.png`, `cap-stack-375-dark.png`): 앞 시트 가장자리가 보여 3장 구조가 읽힘. 중간 시트 대비 1.10:1은 여전히 낮아 알려진 한계로 남김.
- 전후 파일: v1 `decor-home-empty-stack-v1.svg`, `cap-stack-v1-375-light.png`, `cap-stack-v1-375-dark.png` / v2 `decor-home-empty-stack.svg`, `cap-stack-375-light.png`, `cap-stack-375-dark.png`.
- cycle과 horizon은 개선 라운드 대상이 아니라서 v1 상태 그대로예요.

1라운드 원 A(r=34 원 1개)와 비교한 개선점:

- 높이: 1라운드 약 0.36(상한 초과) → 이번 0.20(상한 이내).
- 형태: 원 1개 → 면 3장 겹침(horizon은 원 1개가 남아 같은 위험이 있음).
- 대비: 원 1.19~1.25:1(안 보임) 또는 3.04~3.61:1(버튼과 경쟁) → 면 1.10~1.62:1(두 면 겹침으로 형태가 읽힘). 1.3:1 미만인 면이 남아 있음.
- 겹침: 1라운드 버튼 옆 간섭 → 버튼과 0px 겹침.

## 5. 장식 에셋 5항목 (decoration.md §4)

| 항목 | 내용 |
|---|---|
| 출처 | 내부 제작 (RPL-445) |
| 권리 | 내부 소유, 상업 사용 가능, 수정 가능 |
| 승인 상태 | 초안 (승인 대기). 승인자·날짜 없음 |
| 버전 | `decor-home-empty-stack.svg` v2 `560d376288d6209ce76932978b6267222d8e7f7f36c6a0e6f312e49d276783be`. 시안 전 방향: `decor-home-empty-cycle.svg` v1 `9b7a80faf9f0365f8b7851a7a65c7988a47960ecd8b7e3bcd405bd7630d99508`, `decor-home-empty-horizon.svg` v1 `f9f0155a189e4169f919c3e6bbf25d26e0cb5d410ddc67324fd975ceacae843f`, `decor-home-empty-stack-v1.svg` v1 `3e7a2ce53ab34594916b990094d4b5fe3c2cb7e97e6bd3c350deb87d1907c35d` |
| 대체 텍스트 | 장식 (빈 값). `aria-hidden="true" focusable="false"` |

## 6. 상태 범위 (decoration.md §6)

- 이 시안은 **빈 상태만** 렌더했어요.
- Guest·로딩·오류·성공 상태에는 장식이 없어요. 이 시안에서는 해당 상태를 렌더하지 않았어요(NOT_RUN).
- 장식이 있는 빈 상태만 캡처했고, 상태 전환 움직임(motion.md §1.9)은 없어요. 장식은 움직이지 않아요.
- 여백: 장식-제목 간격은 장식 wrapper의 `margin-bottom`으로 준다(comfortable 40px = `space-40`, compact 32px = `space-32`). gap 12px를 뺀 나머지를 장식에만 더한다.

## 7. 규칙 영향과 미확인 사항

- 색: 전부 기존 중립 토큰(`--color-surface-inset`, `--color-surface-control`, `--color-line-border`). 새 토큰·브랜드색·상태색 없음.
- 선·그림자·그라디언트·글자: 없음. 면(rect·circle·path)만 사용.
- 허용 화면: Finance 홈 빈 상태 한 곳. 장식 1개.
- `docs/06` D1-c: 허용 밖 모양으로 판정될 수 있어요(decoration.md §10 영향). 제품 적용 전에 허용 목록 후속 작업이 필요해요.
- Playwright 캡처는 기본 번들 chromium이 아니라 시스템 `google-chrome`으로 실행했어요(환경 차이).
- standalone SVG 파일은 `fill="var(--...)"` 속성을 썼어요. 파일 단독 렌더는 확인하지 않았고, 미리보기 HTML은 같은 면을 `style`로 인라인해 확인했어요. 단독 파일 렌더는 NOT_RUN이에요.
- 시안 대상 화면은 finance-harness-fe의 `dev` 참고용이고, 이 PR에서 수정하지 않았어요.

## 8. 알려진 한계

- 중간 시트 대비 1.10~1.11:1은 목표(1.3~2.0:1)보다 낮다. 중립 토큰 안에서 더 올릴 수 없어 그대로 둔다.
- `--color-line-border`(뒤 시트)를 면 fill로 쓴 것은 Owner 확인 항목이다. 규칙은 선 토큰을 면에 쓰는 것을 따로 정하지 않았다.
- horizon 방향에는 원 1개가 남아 있어 아바타로 읽힐 위험이 있다. cycle은 로딩 표시로 읽힐 수 있다.
