# v0.2 HTML hex 색 → 토큰 매핑

- 목적: 세 시안 HTML에서 토큰으로 정의되지 않은 hex 색을 찾아, 가장 가까운 토큰 경로와 계약 충돌 여부를 기록한다. 상세 디자인 단계에서 토큰으로 바꿀 대상을 고르기 위한 인계 자료다.
- 범위: `finance/index.html`, `carelog/index.html`, `devai/index.html` (2026-12-10 기준). 이 문서는 HTML을 수정하지 않는다.
- 방법: `tokens/*.json`의 `$value`를 `{...}` 참조까지 풀어 hex 값 목록을 만들고, 시안의 hex와 RGB 거리를 비교했다.
  - exact: 같은 hex 값이 토큰에 있다.
  - approx: 가장 가까운 토큰과 RGB 거리 12 이하. 자동 치환하지 않고 시각 확인이 필요하다.
  - none: 거리 12 초과. 토큰 신설 또는 예외 판단이 필요하다.
- 제외: 시안이 `:root`에서 CSS 변수로 정의한 값은 "토큰 CSS 변수 정의"로 보고, 아래 Carelog 항목에서만 토큰 JSON과 대조했다. Finance와 Dev AI의 변수 정의 값은 모두 토큰 JSON에 exact로 있다.
- 한계: `tokens/*.json`의 의미(어느 역할에 쓰는지)까지는 검증하지 않았다. 사용 위치는 시안 줄 번호 기준이다. 대비 수치는 측정하지 않았다 (NOT_RUN).

## 요약

| 제품 | 변수 밖 hex 리터럴 | CSS 변수 정의 값 | 토큰 JSON에 없는 변수 값 |
|---|---|---|---|
| Finance | 9종 (32회, 전부 썸네일 SVG) | 47종 (전부 exact) | 0 |
| Carelog | 0 | 48종 | 22종 (아래 표) |
| Dev AI | 0 | 42종 (전부 exact) | 0 |

## 표

| 제품 | hex | 사용 위치 | 가장 가까운 토큰 경로 (tokens/*.json) | 일치 | 계약 충돌 여부 |
|---|---|---|---|---|---|
| finance | #ffffff | 썸네일 SVG 속성 (line 610, 611, 614, 615) (8회) | color.brand.on-strong (brand.carelog-a.light) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #e9ecef | 썸네일 SVG 속성 (line 610, 614, 615) (7회) | palette.gray.150 (foundation) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #1d64d8 | 썸네일 SVG 속성 (line 614, 615, 616) (6회) | color.brand.strong (brand.finance.light) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #d1d6db | 썸네일 SVG 속성 (line 614, 615, 616) (4회) | palette.gray.300 (foundation) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #b0b8c1 | 썸네일 SVG 속성 (line 611) (3회) | palette.gray-dark.700 (foundation) | approx | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #8a4a00 | 썸네일 SVG 속성 (line 615) (1회) | palette.orange.700 (foundation) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #e8f0fd | 썸네일 SVG 속성 (line 614) (1회) | color.brand.subtle (brand.finance.light) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #f2f4f6 | 썸네일 SVG 속성 (line 616) (1회) | palette.gray.100 (foundation) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| finance | #fff1d6 | 썸네일 SVG 속성 (line 614) (1회) | palette.orange.50 (foundation) | exact | 아니오 (장식 썸네일, 제품 UI 아님). 치환 시 토큰 사용 권장 |
| carelog | #12281d | CSS 변수 정의 --color-status-success-bg (1회) | palette.green.dark-bg (foundation) | approx (거리 8.2) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #15223a | CSS 변수 정의 --color-status-info-bg (1회) | palette.indigo.dark-bg (foundation) | approx (거리 4.1) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #171a1e | CSS 변수 정의 --color-surface-card (1회) | palette.gray-dark.50 (foundation) | approx (거리 5.2) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #24193a | CSS 변수 정의 --color-status-conflict-bg (1회) | palette.purple.dark-bg (foundation) | approx (거리 6.4) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #262a30 | CSS 변수 정의 --color-status-neutral-bg, --color-surface-control (2회) | palette.gray-dark.100 (foundation) | approx (거리 7.5) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #2a6b65 | CSS 변수 정의 --color-brand-border (1회) | palette.gray.700 (foundation) | none (거리 40.4) | 예 · 제안(미확정) 값 (Carelog 계약 충돌 목록: dark border) |
| carelog | #2b2012 | CSS 변수 정의 --color-status-warning-bg (1회) | palette.orange.dark-bg (foundation) | approx (거리 11.7) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #2c3037 | CSS 변수 정의 --color-line-divider (1회) | palette.gray-dark.150 (foundation) | approx (거리 3.0) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #2e1619 | CSS 변수 정의 --color-status-danger-bg (1회) | palette.red.dark-bg (foundation) | none (거리 12.0) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #3d434c | CSS 변수 정의 --color-line-border, --rail-neutral (2회) | palette.gray-dark.300 (foundation) | approx (거리 5.8) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #6b7684 | CSS 변수 정의 --color-line-control (1회) | palette.gray-dark.400 (foundation) | approx (거리 4.1) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #7fd9a6 | CSS 변수 정의 --color-status-success-fg (1회) | palette.green.dark-fg (foundation) | none (거리 40.4) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #9cc0ff | CSS 변수 정의 --color-status-info-fg, --rail-planned (2회) | color.brand.deep (brand.finance.dark) | approx (거리 2.0) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #9fcfcb | CSS 변수 정의 --color-brand-border (1회) | color.brand.deep (brand.carelog-b.dark) | none (거리 25.8) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #c9a8ff | CSS 변수 정의 --color-status-conflict-fg (1회) | palette.purple.dark-fg (foundation) | none (거리 26.3) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #e3f3ea | CSS 변수 정의 --color-status-success-bg (1회) | palette.green.50 (foundation) | approx (거리 3.0) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #e6edf8 | CSS 변수 정의 --color-status-info-bg (1회) | palette.indigo.50 (foundation) | approx (거리 3.6) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #eef1f4 | CSS 변수 정의 --color-status-neutral-bg, --color-surface-control (2회) | palette.gray.100 (foundation) | approx (거리 5.4) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #f0eafa | CSS 변수 정의 --color-status-conflict-bg (1회) | palette.purple.50 (foundation) | approx (거리 1.0) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #f5c27a | CSS 변수 정의 --color-status-warning-fg, --rail-warning (2회) | palette.orange.dark-fg (foundation) | none (거리 48.3) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #fdeaec | CSS 변수 정의 --color-status-danger-bg (1회) | palette.red.50 (foundation) | approx (거리 1.4) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |
| carelog | #fdf0e0 | CSS 변수 정의 --color-status-warning-bg (1회) | palette.orange.50 (foundation) | approx (거리 10.2) | 확인 필요 · 토큰 JSON에 없는 값 (Carelog Main이 승인 토큰 사용 원칙 적용 여부 결정) |

## 판정 요약

- Finance 썸네일 hex는 제품 UI가 아니라 미리보기용 장식이다. 치환 우선순위는 낮지만, 토큰 사용 원칙에는 맞지 않으므로 상세 디자인 단계에서 토큰으로 바꾼다.
- Carelog의 토큰 밖 변수 값 22종은 시안이 자체 정의한 상태색·배경색이다. 승인 토큰(`tokens/*.json`)에 없으므로, Carelog Main이 토큰 추가·대체·예외 중 하나를 정해야 한다.
- 계약 충돌로 확정된 항목은 `#2a6b65`(Dark brand border, 제안 · 미확정)뿐이다. 나머지는 "확인 필요"다.
- Dev AI는 변수 정의 값과 토큰이 모두 일치한다. 본문 hex 리터럴도 없다.
