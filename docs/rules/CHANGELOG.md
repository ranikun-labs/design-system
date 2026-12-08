# v1.1 규칙 층 변경 기록

v1.0.0 원본의 `CHANGELOG.md`는 MANIFEST 대상이라 바꾸지 않아. 규칙 층 변경은 여기에 적어.

## 2026-12-07

- **추가:** `save-outcome-and-next-action.md` — 저장 결과 6상태(+생성 충돌)의 표현·다음 행동·입력 유지·금지·접근성·검증 계약. 원 초안 `docs/drafts/v1.1-save-outcome-and-next-action.md`(PR #10)를 승격. Owner 승인 2026-12-07.
- **추가:** 규칙 층 자체(`docs/rules/README.md`) — 위치·읽는 순서·우선순위.
- **정리(Main 독립 검수 MINOR 4 + Owner 결정 3):** 규칙 층이 캔버스 v1.1 문서가 아니고 토큰·`docs/02`보다 아래임을 명시, §3.6.1을 6상태의 별도 하위 상태로 명시, Carelog 근거(`8bd0f1d`, Main 대조)로 §9 채움, §6 차이 5·6 기록, 관찰 후행 기록.
- **추가:** `motion.md` — 움직임 최소 규칙(시간 120·200·280ms 상한, 이징, 감소 모드, 금지, 주의 강조 감쇠·떠 있는 알림 예외·위치·모양), 변경 전후 비교 기준선, 제품 적용 체크, 관찰 질문. 원 초안 `docs/drafts/v1.1-motion-and-perceived-baseline.md`(PR #11)를 승격. 본문 위치는 2026-12-04 "docs/02 §9 다음" 결정을 대체(Owner 2026-12-07). 시안 `assets/float-notice-*` **추가**(main에는 원본이 없어 신규).
- **정리(#17 독립 검수 CHANGES_REQUIRED 경미):** `motion.md` 감소 모드 등장 fade 200ms 미충족 기록, §3 C1·C4·C5 현재 근거를 재현 기준 SHA(Finance `151de2c`, Carelog `8bd0f1d`)로 갱신, SHA 날짜 표기, 섹션 번호 정리(§1.4 위치, §7·§8), Owner 관찰 완료(2026-12-07) 기록. `save-outcome-and-next-action.md` §8 관찰 완료 기록.

## 2026-12-08

- **추가:** `motion.md` §1.9 화면 요소 전환(정식) — M3 시트·폼 패널, M4 확인창(등장 280 `ease-out`/퇴장 200 `ease-in`, 감소 모드 투명도만 120 이하), M5 알림은 §1.6~§1.8 참조. 원 초안 PR #15(`docs/drafts/v1.2-motion-transitions.md`, `613f399`)에서 제품 적용·Owner 관찰이 끝난 행만 승격(Owner 결정 2026-12-08). 승격 위치는 2026-12-07 `docs/rules/` 결정을 따름.
- **추가:** `motion.md` §9 다음 단계 계획(비규범) — M1·M2·M6·M7·M8. 규칙 아님.
- **정리:** `motion.md` §4 끝 "관찰 결과는 아직 없어(NOT_RUN)" → 관찰 완료(2026-12-07, §7).
- **정정(#18 독립 검수):** §1.9 M3을 Carelog 실제 구현(인라인 패널, opacity + translateY 8px, 덮개 없음)으로 고치고 바텀시트+덮개는 §9 계획(M3b)으로 내림. M4 scale 금지·8px 이동 허용, transform 짧은 이동과 §1.3 관계 명시. Carelog 감소 모드 fade 280/200 미충족(RPL-367) 기록.
- **추가:** `responsive-layout.md` — R1 폭 단계 이름 공통·숫자는 제품 Host 값 유지·1200은 새 화면 권고, R2 가운데 묶음, R3 랜딩 틀(1024 + 글 열 720), R4 상세 읽기 폭 720, R5 375·1440 확인 QA. 원 초안 PR #16(`docs/drafts/v1.2-responsive-layout.md`), Jira RPL-266. 제품 근거 있는 항목만 정식(Finance `151de2c`), 목록·폼 틀·틀 컴포넌트·화면 파일 금지 검사는 §3 계획(비규범). UX 피드백 ①~⑥은 #14로 이관. 승격 위치는 2026-12-07 `docs/rules/` 결정.
- **추가:** `ux-writing.md` — 말투 U1~U4, 상태별 문구 틀(성공 알림·거절·불러오기 실패·빈 화면·확인창), 표면 1곳, 금지어, 내부 사정은 시스템이 해결. 원 초안 PR #14(`docs/drafts/v1.1-ux-writing.md`, `4af9fd9`), Jira RPL-253. 제품 근거 있는 항목만 정식(Finance `151de2c`), 결과 모름 두 단계 문구·이미 삭제됨 틀·UX ①·⑥ 세부는 §6 계획(비규범). 알려진 미충족: Finance 금지어 다수, Carelog RPL-345. 승격 위치는 2026-12-07 `docs/rules/` 결정.
- **정리(#19 알려진 한계):** `responsive-layout.md` R5에 `docs/04` §4 보조 검증 폭과의 관계 1줄, 상태 표기 "정식(2026-12-08, Owner 병합 확인)" 통일, R2 범위를 공개 랜딩·앱 프레임으로 좁히고 Carelog 인증 화면 예외, Carelog 근거(R1·R2·R5, `8bd0f1d`)로 NOT_RUN 해소(R4는 NOT_RUN 유지).
- **추가:** `date-display.md` — 기본형·정밀형 두 형태(ko), 연도 규칙과 판단 시간대, 24시간제(오전/오후 금지), 상황 → 형태 기준표, en 현행 유지. 원 초안 PR #12(`docs/drafts/v1.1-date-display-tiers.md`, `83988c0`), Jira RPL-253. Finance `151de2c`(#84 `9880b7e`로 적용) 근거, Carelog는 NOT_RUN(Main 대조 필요). 24시간제 옵션 검사 보강과 `docs/04` §3 행 분리는 §6 계획. 승격 위치는 2026-12-07 `docs/rules/` 결정.
- **정리(#20 알려진 한계):** `ux-writing.md` Finance 미충족에 `newSubmissionConfirm`(:463-464)·'인증 연결'(:86-87)·'요청'(:104)·띄어쓰기(:171, :333)·빈 화면 길이(:174) 추가(RPL-370), Carelog RPL-345에 `protocol`(:199-200) 추가, Carelog 금지어 미충족 목록(RPL-369). `responsive-layout.md` 상태 줄·R5 마침표.
