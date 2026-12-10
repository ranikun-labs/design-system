# Finance v0.2 인계 (시장 탐색 결합안 · 쓰론형 분석 · 판단 기록)

- 상태: 탐색 시안 · 방향 승인(2026-12-10) · 미확정 계약 · 최종 구현 미승인
- 상용 디자인 아님. 목표는 쓰론·앤트위키·토스 수준의 정보 위계, 타이포, 제품 정체성, 데이터 시각화, UX다. 3D·영상은 쓰지 않고 SVG·2D만 쓴다.
- 예시 데이터: 모든 수치·인물·계정·기업명은 예시다.

## (a) HTML·캡처 고정 경로

- HTML: [finance/index.html](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/finance/index.html)
- 대표 캡처: [fin-market-desktop-light.png](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/finance/captures/fin-market-desktop-light.png)
- 고정 SHA는 Main이 커밋 후 `ac13f663d1a9cf49be211205e026e40ee429ae84`를 채운다.

## (b) 승인된 방향 (2026-12-10)

- 시장 탐색 = A의 시장 히트맵 조망(상단) + B의 산업·테마 강도 목록·상대강도 사분면(하단) 결합안. 기본 탭이며 추천이다. 히트맵 칸을 누르면 목록에서 해당 산업이 강조된다(데모, 실제 필터 아님).
- 쓰론형 전문 분석(차트·비교표·KPI·공시 타임라인)과 판단 기록·복기 MVP 방향은 유지한다.
- 시장 탭 추가와 IA 변경, 시세 데이터 원천, 상대강도 계산 계약은 Finance Main이 기존 RPL-293·301·300을 재사용해 확정한다.

## (c) 흡수한 레퍼런스 장점 (시안 설계 노트 기준)

- 앤트위키: 시장→산업→테마→종목 단계 탐색, 면적=규모·색=방향 + 칸 안 숫자 병기, 상대강도 4분류(주도·부상·둔화·소외)와 산식 주의 1줄
- 쓰론: 자동 Lens 기본 + 보조 칩 2~3개, 표·차트·근거 출처 블록 재사용
- 토스 문구 기준: 실패 문구의 "입력 보존"은 실제로 보장될 때만 사용

## (d) 기능 Gap과 남은 계약 결정 · 담당

- 시장 탭 추가 여부 (IA 변경, Primary 탭은 검토·저널 2개 고정) → Finance Main (RPL-293·301·300 재사용 확인)
- 상승·하락 색 방향 규칙 (UNKNOWN, 임시 색 + 숫자 병기) → Owner
- 실시간 데이터 미구현, 지연 종가 기준과 기준 시각 표시 → Finance Main (시세 원천 확정)
- 상대강도 산식과 기간 (UNKNOWN, 시안 산식은 가정) → Finance Main (RPL-300 계약 확인)
- 산업·테마 데이터 공급자 (미정, 목업) → Finance Main
- 보유 자산 연결 (산업 비중·노출은 P1 이후) → Owner (범위 결정)

## (e) 상세 디자인·구현 시 필수 검증

- 실제 FE 라우트·컴포넌트 매핑 (`src/constants/routes.ts`, `src/constants/navigation.ts` 기준)
- 토큰 매핑: 시안 hex를 `tokens/*.json` 토큰으로 치환하고 `token-mapping.md` 항목을 닫는다
- 대비 실측 (WCAG 4.5:1 이상, 텍스트 기준)
- axe 자동 검사
- 키보드 전체 점검 (탭 순서, 포커스 표시, 차트·사분면의 대체 표)
- 실기기 검증 (iOS·Android, 375px 폭 포함)
- 독립 검수 (Review)
- 제품 계약 테스트 (route·navigation·접근성 guard)

## (f) 상태 구분

- 탐색 시안: 이 HTML·캡처 (규범 아님, 제품 계약 아님)
- 방향 승인(2026-12-10): 위 (b) 범위만. 최종 상용 디자인과 FE 구현은 미승인.
- 미확정 계약: (d) 항목 전부. 확정 전 구현 금지.
- 최종 구현 미승인: Owner가 별도로 승인하기 전까지 FE 구현에 쓰지 않는다.
