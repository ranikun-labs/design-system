# Dev AI MCP v0.2 인계 (Landing B · 필수 6화면)

- 상태: 탐색 시안 · 방향 승인(2026-12-10) · 미확정 계약 · 최종 구현 미승인
- 상용 디자인 아님. 목표는 쓰론·앤트위키·토스 수준의 정보 위계, 타이포, 제품 정체성, 데이터 시각화, UX다. 3D·영상은 쓰지 않고 SVG·2D만 쓴다.
- 예시 데이터: 모든 수치·인물·계정·기업명은 예시다.

## (a) HTML·캡처 고정 경로

- HTML: [devai/index.html](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/devai/index.html)
- 대표 캡처: [dev-landing-desktop-light.png](https://github.com/ranikun-labs/design-system/blob/ac13f663d1a9cf49be211205e026e40ee429ae84/pilots/product-design-baseline/v0.2/devai/captures/dev-landing-desktop-light.png)
- 고정 SHA는 Main이 커밋 후 `ac13f663d1a9cf49be211205e026e40ee429ae84`를 채운다.

## (b) 승인된 방향 (2026-12-10)

- Landing B(상태 정직형) 방향 승인. Private Beta 상태와 지원 확인 표기를 히어로 바로 아래에 둔다.
- 필수 6화면: 랜딩, 신청·초대, 가입·로그인, 연결 안내, 동의, 연결 상태·문제 해결. 전체 Web Console, 결제·요금, 고급 오케스트레이션은 제외한다.
- 초대 TTL 72시간·일회용, 재발급은 Owner 승인 후 추천. 계약 확정은 RPL-464 담당 세션이 한다.
- OAuth 로그인 방식은 RPL-448 실측과 RPL-282 계약 확인 후 확정한다. 확정 전 동의 화면은 전제 상태다.

## (c) 흡수한 레퍼런스 장점 (시안 설계 노트 기준)

- 이 파일에는 외부 레퍼런스 흡수 표가 없다 (UNKNOWN). 대신 내부 품질 기준 출처 50331651(§2·§4·§5·§7·§8)과 42500098(§5.2·§5.4·§7.1·§7.2)을 적용했다.
- 적용 예: 지원·미지원을 구분하고 검증 전 항목은 "실제 지원 확인 필요"로 표기, 등록 완료와 첫 호출 성공을 분리, 권한 해제는 확인 단계 뒤에 둠

## (d) 기능 Gap과 남은 계약 결정 · 담당

- 초대 TTL 72시간·1회, 재발급 Owner 승인 (RPL-464 결정 1·2, 미확정) → RPL-464 담당 세션 (Owner 승인)
- 계정 차단 방식: 상태 차단 + refresh 세션 삭제 (RPL-464 결정 3, RPL-447) → RPL-464 담당 세션
- OAuth 로그인 방식 D2 (RPL-448 spike 선행, 결과 FAIL이면 관리형 AS 재논의) → RPL-448 담당 · RPL-282 계약
- 클라이언트 등록 CIMD + 허용 목록 (RPL-282, 2026-12-08) → RPL-282 계약 확인
- 로그인 UI 변경 금지와 새 동의 화면 충돌 (RPL-292 제약) → RPL-282 댓글 1 기준으로 함께 논의
- 선행 블로커 RPL-448, RPL-426(메일 샌드박스), RPL-450, RPL-447, RPL-446 → 각 담당 (블로커 전에는 실 메일·실 데이터 검증 안 함)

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
