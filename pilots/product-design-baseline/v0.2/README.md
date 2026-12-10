# v0.2 제품 디자인 탐색 시안 (Finance · Carelog · Dev AI)

- 목적: v0.1 기능 배치를 상용 품질 수준으로 고도화한 탐색 결과를 제품별로 보고, 한 페이지에서 비교한다.
- 상태: 탐색 시안. 규범이나 제품 계약이 아니다. Owner 승인 전에는 FE 구현에 쓰지 않는다.

## 파일 목록

- `index.html`: 3개 제품 비교 페이지 (추천 안, Before→After, 패턴 후보, 계약 충돌, 검증 상태)
- `captures-index-desktop-light.png`: `index.html` 데스크톱 라이트 캡처 (1280px)
- `finance/index.html`: Finance v0.2 시안 (시장 탐색, 기업 분석, 판단 기록·복기, Before·After, 설계 노트)
- `finance/captures/`: Finance 캡처 4장
- `carelog/index.html`: Carelog v0.2 시안 (일정, 고객, 기록 작성 + AI 보조, Before·After, 설계 노트)
- `carelog/captures/`: Carelog 캡처 4장
- `devai/index.html`: Dev AI Private Beta v0.2 시안 (랜딩, 신청·초대, 연결·동의, 설계 노트)
- `devai/captures/`: Dev AI 캡처 3장

## 열람 방법

- 비교 페이지: `pilots/product-design-baseline/v0.2/index.html`을 브라우저로 연다.
- 제품별 시안: 각 폴더의 `index.html`을 연다. 외부 네트워크 요청 없이 동작한다.
- 여러 시안 파일은 원본 HTML을 바이트 단위로 그대로 복사했다.

## 예시 데이터 정책

- 모든 수치, 인물, 계정, 기업명, 산업·테마 이름, 날짜는 예시 데이터다.
- 실제 시세, 실제 고객 정보, 실제 계정 정보가 아니다.

## NOT_RUN (실행하지 않음)

- 대비 수치 측정, axe 등 접근성 자동 검사, 키보드 전체 점검, 실기기 검증
- 독립 검수 (Review)
- 실제 FE·BE 구현과 실제 링크 연결
- 원본 레퍼런스 세부 확인은 시안의 설계 노트에 적힌 범위까지만 반영했다.
