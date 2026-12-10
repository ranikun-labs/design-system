# Carelog v0.3 토큰 결정 (v0.2 시안 밖 hex 22종)

- 목적: v0.2 `token-mapping.md`에서 토큰 JSON에 없던 CSS 변수 값 22종을 의미 기준으로 결정한다. 새 토큰은 만들지 않았다.
- 결정 기준
  - (a) 같은 역할의 기존 토큰이 있으면 그 토큰 값으로 바꾼다. v0.3 HTML에 실제 반영했다.
  - (b) 제품 예외: 역할이 맞는 토큰이 없어 유지해야 하는 값. 이번에는 0건이다.
  - (c) 정본 충돌: 토큰이 없거나 제안 상태라 Owner 또는 DS 결정이 필요한 값.
- 해석 원천: `tokens/foundation.tokens.json`, `tokens/semantic.light.tokens.json`, `tokens/semantic.dark.tokens.json`의 `$value`를 참조 끝까지 풀어 얻은 hex.

## 집계

| 결정 | 개수 | 비고 |
|---|---|---|
| (a) 기존 토큰으로 대체 | 20 | v0.3 HTML에 반영 |
| (b) 제품 예외 | 0 | 모든 값이 같은 역할 토큰으로 설명됨 |
| (c) 정본 충돌 | 2 | #2a6b65(Dark brand border, 제안 미확정), #9fcfcb(Light brand border, README "border(후보)") |

## 표

| v0.2 hex | 역할 (변수) | 결정 | 대체 토큰 경로 | 대체 hex | 거리 (v0.2→대체) | 메모 |
|---|---|---|---|---|---|---|
| #12281d | status success bg (dark) | (a) | color.status.success.bg (dark) | #12301f | 8.2 | |
| #15223a | status info bg (dark) | (a) | color.status.info.bg (dark) | #172538 | 4.1 | |
| #171a1e | surface card (dark) | (a) | color.surface.card (dark) | #1a1d21 | 5.2 | |
| #24193a | status conflict bg (dark) | (a) | color.status.conflict.bg (dark) | #261a40 | 6.4 | |
| #262a30 | surface control / neutral bg (dark) | (a) | color.surface.control (dark) | #2a2f35 | 7.5 | 두 변수가 같은 토큰을 씀 |
| #2a6b65 | brand border (dark) | (c) | 없음 | (유지 #2a6b65) | - | 정본 제안 미확정. DS 결정 필요 |
| #2b2012 | status warning bg (dark) | (a) | color.status.warning.bg (dark) | #33260c | 11.7 | |
| #2c3037 | line divider (dark) | (a) | color.line.divider (dark) | #2a2f35 | 3.0 | |
| #2e1619 | status danger bg (dark) | (a) | color.status.danger.bg (dark) | #3a1519 | 12.0 | 경계값. 역할은 정확히 일치 |
| #3d434c | line border / rail neutral (dark) | (a) | color.line.border (dark) | #3a4048 | 5.8 | |
| #6b7684 | line control (dark) | (a) | color.line.control (dark) | #7f8995 | 4.1 | 비텍스트 3:1 대비는 NOT_RUN |
| #7fd9a6 | status success fg (dark) | (a) | color.status.success.fg (dark) | #5fd08f | 40.4 | 시각 변화 큼. 확인 필요 |
| #9cc0ff | status info fg / planned rail (dark) | (a) | color.status.info.fg (dark) | #8fb2ea | 2.0 | |
| #9fcfcb | brand border (light 후보) | (c) | 없음 | (유지 #9fcfcb) | - | README "border(후보)". DS 결정 필요 |
| #c9a8ff | status conflict fg (dark) | (a) | color.status.conflict.fg (dark) | #b79cf0 | 26.3 | 시각 변화 큼. 확인 필요 |
| #e3f3ea | status success bg (light) | (a) | palette.green.50 (= color.status.success.bg light) | #e5f4ec | 3.0 | |
| #e6edf8 | status info bg (light) | (a) | palette.indigo.50 (= color.status.info.bg light) | #e9eff8 | 3.6 | |
| #eef1f4 | surface control / neutral bg (light) | (a) | color.surface.control (light) | #e9ecef | 5.4 | |
| #f0eafa | status conflict bg (light) | (a) | palette.purple.50 (= color.status.conflict.bg light) | #f0eafb | 1.0 | |
| #f5c27a | status warning fg (dark) | (a) | color.status.warning.fg (dark) | #f0b44c | 48.3 | 시각 변화 큼. 확인 필요 |
| #fdeaec | status danger bg (light) | (a) | palette.red.50 (= color.status.danger.bg light) | #fdebed | 1.4 | |
| #fdf0e0 | status warning bg (light) | (a) | palette.orange.50 (= color.status.warning.bg light) | #fff1d6 | 10.2 | |

## 확인 필요 (Owner / DS)

- (c) #2a6b65: Dark brand border 값. 정본 제안 미확정. 확정되면 토큰 이름을 정해 반영한다. 지금은 테두리에만 쓴다.
- (c) #9fcfcb: Light brand border 값. 정본 토큰이 없다. DS에서 토큰 신설 또는 기존 값 중 선택이 필요하다.
- (a) 중 거리 30 이상인 항목(#7fd9a6→#5fd08f, #c9a8ff→#b79cf0, #f5c27a→#f0b44c): 역할은 맞지만 색 차이가 커서 시안 시각 확인이 필요하다. 대비는 v0.3 렌더 검증에서 4.5 이상을 확인했다(아래).
- 대비 검증: 1440·375 뷰포트, Light·Dark에서 대표 텍스트 요소 계산값 기준 최소 대비 Light 4.95, Dark 5.6. 4.5 미만 0건. 비텍스트 대비(3:1)는 NOT_RUN.

## 한계

- 값 대조는 hex 거리와 토큰의 역할 이름으로만 했다. 실제 사용 위치의 의미 검증은 하지 않았다(v0.2 `token-mapping.md`의 한계와 동일).
- 팔레트 hex는 foundation JSON 참조를 풀어 얻은 값이다. Carelog 구현 CSS의 실제 값과 다르면 구현 쪽 확인이 필요하다.
