# 글자 200% 확대 시 요약 1줄 잘림

- 상태·분류: Candidate (규칙 승격 전, 해결 미정)
- 제품·화면: Carelog, 일정 목록 행(`AgendaRow`의 `event.note`), 고객 카드(`CustomerCard`의 맥락 요약)
- 사용자 문제: 글자를 200%로 키우면 요약이 `line-clamp`로 잘려 내용이 사라진다. 잘린 뒤에 전체 내용을 펼치는 방법이 없다(WCAG 1.4.4 관련).
- 발견 근거: carelog-fe#90 E2E(375·480·768 폭)에서 보고됨. 이 세션에서는 PR #90 본문과 결과를 확인하지 못했다(UNVERIFIED).
- 관련 규범: `docs/04-guidelines.md`(59행, 320 CSS px 가로 스크롤 금지와 200% 확대 검증 항목), `docs/06-qa-checklist.md` X7(200% 확대, 스크린리더, FE 단계, 수동 판정).
- 제품 계약(링크, carelog-architecture 저장소 기준):
  - `docs/design-engineering/2026-11-carelog-design-system-application/01-inventory.md` 104행(C1 CustomerCard: 요약 `line-clamp-1` 유지, 목록 스냅샷에 요약을 늘리지 않음)
  - `docs/design-engineering/2026-11-carelog-design-system-application/03-screen-specs.md` 103행(카드 구성, 맥락 요약 1줄)과 108행(개인정보: 요약 1줄 clamp 유지)
  - 참고: 실제 코드 `carelog-fe/src/components/schedule/AgendaRow.tsx` 108행은 메모에 `line-clamp-2`를 쓴다. 요약 1줄 계약과 다르다. 설계와 코드 중 어느 쪽이 맞는지 확인이 필요하다(계약이 이긴다).
- 추천 해결과 검증 상태: 미정. 방향은 "기본은 1줄을 유지하고, 글자 확대 시에만 줄 제한을 풀기"다. 감지 방식(루트 글자 크기 등)은 확정하지 않았다. Carelog 실제 브라우저에서 200% 확대로 검증해 정한다(NOT_RUN).
- 버린 대안:
  - 화면 폭 기준으로 줄 제한을 푸는 방식: 글자 확대는 폭을 바꾸지 않아서 잡지 못한다.
  - 항상 2줄로 두는 방식: 목록 밀도 계약과 충돌한다.
- 적용 조건: 요약이 잘려도 판단이 바뀌지 않는 텍스트.
- 제외 조건: 잘리면 판단이 달라지는 금액·상태 정보. 이런 정보는 잘리면 안 되므로 별도 처리한다.
- Before/After: NOT_RUN (구현 전).
- 승격 조건: Carelog에 구현하고 375·480·768 폭과 200% 확대에서 E2E가 PASS하면 Use Case로 갱신한다.
- Jira·Git HEAD·원본 링크: RPL-491 https://ranikunlabs.atlassian.net/browse/RPL-491 / carelog-fe#90 (UNVERIFIED)
