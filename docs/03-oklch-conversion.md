# 03 OKLCH → sRGB 변환표

원칙(D1): 색은 sRGB(hex)로 관리해(Figma 호환). 기존 OKLCH 값은 원본과 출처를 그대로 남겨. 변환할 때는 색차와 대비를 함께 기록해.

- **계산:** OKLCH → OKLab → 선형 sRGB → 감마 sRGB 순서로 변환했어. sRGB 범위를 벗어나는 성분은 0~1로 자른 뒤 8비트로 반올림했어.
- **색차:** 원본 OKLab과 변환된 hex의 OKLab 사이 유클리드 거리 × 100이야. 1 미만이면 사실상 구분이 안 돼.
- **대비:** WCAG 2.x 상대 휘도 기준이야.
- **출처:** 원본 OKLCH 값은 FE 파일을 직접 연 게 아니야. 캔버스 문서(`02`, `05`, `07`, `08`)에 기록된 기준선을 옮겼어. 기준선은 Finance FE db97f7f, Carelog FE c4d67d4야. FE 원본과의 재대조는 NOT_RUN.
- **재계산:** `tokens/README.md`의 검증 절차로 다시 계산할 수 있어.

| 이름 | 원본 OKLCH | 출처 | sRGB 변환 | sRGB 안 | 변환 색차 ΔE(OKLab×100) | 대비 검증 |
|---|---|---|---|---|---|---|
| Carelog A primary (accent-primary) | oklch(52% 0.1 235) | canvas 05/07 (Carelog FE globals.css @c4d67d4 via token-baseline) | `#1c719a` | 예 | 0.06 | primary on 흰색 (#ffffff) = 5.42:1 |
| Carelog B primary (Teal 제안) | oklch(52% 0.09 190) | canvas 05 (제안값) | `#007974` | 아니오(클리핑) | 0.05 | primary on 흰색 (#ffffff) = 5.27:1 |
| Carelog bg-page (웜, LOCK) | oklch(97% 0.004 90) | canvas 05/07 | `#f6f5f2` | 예 | 0.02 | text-primary on bg (#191f28) = 15.19:1 |
| Carelog text-secondary (LOCK) | oklch(40% 0.012 260) | canvas 07 | `#44484e` | 예 | 0.07 | on 흰색 (#ffffff) = 9.20:1 |
| Carelog text-tertiary (LOCK) | oklch(53% 0.01 260) | canvas 07 | `#686c72` | 예 | 0.07 | on 흰색 (#ffffff) = 5.28:1 |
| Carelog dark accent-primary-deep (상속값) | oklch(45% 0.1 235) | canvas 02 | `#005d84` | 아니오(클리핑) | 0.40 | on 다크 surface oklch(.2)≈? (#161616) = 2.50:1 |
| Carelog dark warning (상속값) | oklch(45% 0.1 70) | canvas 02 | `#784900` | 아니오(클리핑) | 0.32 | on 다크 surface (#161616) = 2.37:1 |
| Carelog accent-primary-bg (상속값) | oklch(94% 0.025 235) | canvas 02 | `#dceefa` | 예 | 0.10 | dark text oklch(.96) on it (#f2f2f2) = 1.06:1 |
| Finance --muted | oklch(96% 0 0) | canvas 02/08 (Finance FE @db97f7f) | `#f2f2f2` | 예 | 0.12 | muted-fg #66717d on it (#66717d) = 4.44:1 |
| Finance --border | oklch(90% 0 0) | canvas 07 | `#dedede` | 예 | 0.06 | on 흰색 (장식) (#ffffff) = 1.35:1 |
| 다크 surface 기준 oklch(.2) | oklch(20% 0 0) | canvas 02 | `#161616` | 예 | 0.02 | 흰 글자 on it (#ffffff) = 18.10:1 |


## vNext 토큰 hex와 원본의 색차

Carelog A primary vNext hex #1c719a ΔE 0.06
Carelog B primary vNext hex #007974 ΔE 0.05

## 판정

- vNext 토큰에 들어간 OKLCH 유래 색(Carelog A `#1c719a`, B `#007974`)은 원본과의 색차가 0.06, 0.05야. 변환으로 생긴 차이는 없다고 봐도 돼.
- B Teal oklch(52% 0.09 190)은 sRGB 범위를 아주 조금 벗어나 클리핑됐어. 그래도 색차가 0.05라 실제 차이는 없어.
- Carelog 다크 결함(상속값)은 변환 근사 문제가 아니라 설계 문제야. 다크 표면 위 2.50:1, 2.37:1, 1.06:1이 나와. vNext-2는 이 값들을 Carelog 다크 브랜드 후보(`palette.teal.dark-*`, `palette.cyan.dark-*`)와 공통 다크 상태 토큰으로 바꿔.
- Finance `--muted` 위 `#66717d`는 4.44:1이야. 캔버스 v1 기록은 4.43이었는데, 반올림 차이로 판정은 같아(미달).
- 캔버스 v1 표의 "oklch 유래 ±0.1"은 원본과 hex의 대비 차이를 말해. 이번 계산에서 원본과 hex의 색차가 모두 0.4 미만이라 그 범위를 넘지 않아.
