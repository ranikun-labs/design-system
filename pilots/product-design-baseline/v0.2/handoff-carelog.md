# Carelog v0.2 인계 (일정 B · 고객 검색 · 기록 작성 + AI 보조)

- 상태: 탐색 시안 · 방향 승인(2026-12-10) · 미확정 계약 · 최종 구현 미승인
- 상용 디자인 아님. 목표는 쓰론·앤트위키·토스 수준의 정보 위계, 타이포, 제품 정체성, 데이터 시각화, UX다. 3D·영상은 쓰지 않고 SVG·2D만 쓴다.
- 예시 데이터: 모든 수치·인물·계정·기업명은 예시다.

## (a) HTML·캡처 고정 경로

- HTML: [carelog/index.html](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/carelog/index.html)
- 대표 캡처: [care-schedule-mobile-light.png](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/carelog/captures/care-schedule-mobile-light.png)
- 고정 SHA는 Main이 커밋 후 `ac13f663d1a9cf49be211205e026e40ee429ae84`를 채운다.

## (b) 승인된 방향 (2026-12-10)

- 일정: B 안(지연 우선 + 시간대 묶음) 방향 승인. 지연 2건을 맨 위에 두고 나머지는 시간대로 묶는다. 지연은 파생 표현이라 상태 계약은 바꾸지 않는다.
- 색 기준은 brand.carelog-b(Teal) 정본. 토큰 파일명은 바꾸지 않는다.
- 고객 검색 MVP 추천: 현재 Workspace 안에서 고객 이름 검색만. 암호화 필드(연락처·생년월일·주소)는 검색에서 제외하고 화면에 그 사실을 밝힌다.
- 발생 처리 시각 추천: 현재 시각을 기본값으로 쓰고, 실제 발생 시각을 확인·수정할 수 있게 한다. 기존 시간 계약(OCCURRED·PLANNED 소유)은 유지한다.
- 검색·발생 처리·AI 진입점의 세부 계약은 Carelog Main이 정한다.

## (c) 흡수한 레퍼런스 장점 (시안 설계 노트 기준)

- 토스 UX 글쓰기: 실패 문구를 "원인 + 보존 + 다음 행동" 형태로. 예시 문구는 그대로 복사하지 않는다.
- AI Native 가이드(§5.4): AI 초안 상단에 "출처 · 기준 시점" 한 줄, 확인된 내용·AI 해석(추정)·기록에 없음을 분리, 사람이 검토한 뒤 명시 저장
- 한계: 두 출처는 외부 사례 요약이며 Carelog 실화면 검증 결과가 아니다 (NOT_RUN)

## (d) 기능 Gap과 남은 계약 결정 · 담당

- 발생 처리 시각 기본값 (현재 시각 + 확인·수정) → Carelog Main (기존 시간 계약 유지 확인)
- 고객 검색 범위 (이름만 추천, 이름 + 별칭 대안은 계약 확인 필요) → Carelog Main
- AI 초안을 기록 작성에서 여는 진입점 (새 진입점은 계약 변경, Owner 게이트) → Owner
- 저장 실패 문구 (UNDEFINED, 입력 유지 문구는 보존이 보장될 때만) → Carelog Main
- Dark 브랜드 border #2a6b65 (제안·미확정, border 용도만) → Carelog Main (토큰 확정)
- 토큰 JSON 밖 변수 값 22종 (token-mapping.md 참조) → Carelog Main (토큰 추가·대체·예외 결정)
- 하단 탭 수 2개 유지 (RPL-58) → Owner (탭 변경 시 제품 결정)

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
