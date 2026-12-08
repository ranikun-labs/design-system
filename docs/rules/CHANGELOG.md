# v1.1 규칙 층 변경 기록

v1.0.0 원본의 `CHANGELOG.md`는 MANIFEST 대상이라 바꾸지 않아. 규칙 층 변경은 여기에 적어.

## 2026-12-07

- **추가:** `save-outcome-and-next-action.md` — 저장 결과 6상태(+생성 충돌)의 표현·다음 행동·입력 유지·금지·접근성·검증 계약. 원 초안 `docs/drafts/v1.1-save-outcome-and-next-action.md`(PR #10)를 승격. Owner 승인 2026-12-07.
- **추가:** 규칙 층 자체(`docs/rules/README.md`) — 위치·읽는 순서·우선순위.
- **정리(Main 독립 검수 MINOR 4 + Owner 결정 3):** 규칙 층이 캔버스 v1.1 문서가 아니고 토큰·`docs/02`보다 아래임을 명시, §3.6.1을 6상태의 별도 하위 상태로 명시, Carelog 근거(`8bd0f1d`, Main 대조)로 §9 채움, §6 차이 5·6 기록, 관찰 후행 기록.
- **추가:** `motion.md` — 움직임 최소 규칙(시간 120·200·280ms 상한, 이징, 감소 모드, 금지, 주의 강조 감쇠·떠 있는 알림 예외·위치·모양), 변경 전후 비교 기준선, 제품 적용 체크, 관찰 질문. 원 초안 `docs/drafts/v1.1-motion-and-perceived-baseline.md`(PR #11)를 승격. 본문 위치는 2026-12-04 "docs/02 §9 다음" 결정을 대체(Owner 2026-12-07). 시안 `assets/float-notice-*` **추가**(main에는 원본이 없어 신규).
- **정리(#17 독립 검수 CHANGES_REQUIRED 경미):** `motion.md` 감소 모드 등장 fade 200ms 미충족 기록, §3 C1·C4·C5 현재 근거를 재현 기준 SHA(Finance `151de2c`, Carelog `8bd0f1d`)로 갱신, SHA 날짜 표기, 섹션 번호 정리(§1.4 위치, §7·§8), Owner 관찰 완료(2026-12-07) 기록. `save-outcome-and-next-action.md` §8 관찰 완료 기록.
