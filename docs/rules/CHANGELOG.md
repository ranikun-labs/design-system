# v1.1 규칙 층 변경 기록

v1.0.0 원본의 `CHANGELOG.md`는 MANIFEST 대상이라 바꾸지 않아. 규칙 층 변경은 여기에 적어.

## 2026-12-22 (RPL-576 링크 정리)

- **정리(ux-writing.md §3 예외 설명):** RPL-370의 Jira 링크를 티켓 번호만 남겼어. 규칙과 예외의 뜻은 그대로야.

## 2026-12-22 (RPL-291 비활성 글자색)

- **변경(wide-layout.md W7):** 비활성 모양의 설명을 버튼·입력칸은 `text.tertiary`, 선택 칩은 `text.disabled`로 나누고 검색 방법을 맞췄어. "활성 행동에 비활성 모양을 쓰지 않는다"는 규칙은 그대로야. Owner 승인(2026-12-22).
- **변경 없음:** 토큰 값·설명, `verification/*`, 제품 근거 SHA. Finance·Carelog 근거 칸은 그때 확인한 사실이라 고치지 않았어.

## 2026-12-17 (RPL-148 CT1~CT6 Content System 확장 계획)

- **추가(ux-writing.md §7, 비규범):** CT1~CT6 Owner 방향 승인(2026-12-17)을 계획 절로 반영했어. 정본 위치는 기존 `docs/rules/` 확장, 용어 변형은 Dev AI 개발자 연결 안내에만, 합니다체는 법적 고지에만, i18n은 V0.1 이후 계약 문장만, 새 검사는 경고 모드로 시작(차단 승격은 별도 Owner 승인), 용어집은 제품 소유. 제품 적용 근거가 없어 정식 행으로 올리지 않았어.
- **추가(glossary-template.md, 비규범):** 제품 용어집 템플릿 1개.
- **변경 없음:** ux-writing.md §1~§6 기존 행, `verification/*`(검사기 변경은 별도 승인), 토큰, `docs/04` §2, VERSION, 루트 CHANGELOG.

## 2026-12-17 (C4 브랜드 표현 면 정의)

- **추가(decoration.md §1.2):** 면을 기능 배경 면·브랜드 표현 면·순수 장식 세 갈래로 나누고, 브랜드 표현 면은 기존 장식 제한(1개 이하에 포함, 제품 소개 머리 영역 1개 안, 높이 1/3 이하, 새 색·상태색 금지) 안에서만 허용한다고 밝혔어. 미승인 후보 색(Deep Green·Lime 등)은 제품 적용 금지. 계기: Design System v2 Phase 1(RPL-148) C4. Owner 방향 승인(2026-12-17), 개정 PR 병합 전 독립 검수·Owner 승인 필요.
- **변경 없음:** 위치 확장(하단 밴드 등)은 Owner가 보류해 이 규칙에 넣지 않았어. 기존 제한 값, 검사 코드, 토큰, `verification/*`.

## 2026-12-11 (근거 작성 규칙)

- **추가(README.md 근거 작성):** 코드·제품 동작에 관한 사실 근거는 확인한 SHA·파일 경로·판단에 필요한 정확한 원문 또는 재현 가능한 증거로 적는다는 작성 기준을 더했어. 생략 인용은 의미를 바꾸지 않게 하고, 전체 문자열·전체 파일 인용은 강제하지 않아. 계기: design-system #48·#49에서 근거 인용이 잘려 두 번 고침. Owner 승인(2026-12-11).

## 2026-12-10 (RPL-498)

- **변경(decoration.md §3):** 겹친 시트 장식은 `color.decor.sheet.back|mid|front`만 쓴다는 문장을 더했어(Owner 결정 A안). Dark 인접 시트 대비 1.15:1 이상, Light는 기존 시각 유지. SVG·승인 지문은 바꾸지 않아.

## 2026-12-08 (v1.1.8)

- **추가(Owner 병합 승인으로 정식):** `decoration.md` — 장식 그래픽은 빈 화면·온보딩·제품 소개·프로모션에만 허용. `docs/02` §8 "보조 안내" 금지는 그대로 유효하고 그래픽 영역은 별도 패턴이라고 해석 문장으로 밝힘. 에셋 명세 다섯 항목, 정보·장식 이미지 마크업(X10 용어), 제품 slot 다섯 축(값은 제품 저장소), Finance 손실 프레이밍(압박 문구만 금지, 고지 유지) 정본 링크. 토스 유래 후보(U5~U7, 꺾쇠, 한쪽 테두리)는 §9 비규범 절에만 두고 원문 미확인으로 남김.
- **변경(`docs/04` §1):** 장식 아이콘·브랜드색 장식 금지 옆에 지정 화면 예외 문장을 한 문장씩 더함.
- **변경(`docs/06`):** D3·D4(사람 판정) 추가, 항목 수 42 → 44.
- **변경 없음:** 기존 7개 정식 규칙 본문과 등급, `docs/02`, 토큰, 시안, 검사 코드.

## 2026-12-08 (v1.1.6)

- **추가(README.md 규칙 목록):** 등급 열(강제성: 필수·권장·자유, 비규범)과 검증 방법 열(자동·수동·혼합)을 넣었어. 등급은 디자인 규칙의 강제성이고 검수 심각도와 다른 축이야.
- **등급 결과:** 7개 정식 규칙 모두 필수. 검증 방법은 저장 결과·움직임·화면 요소 전환·반응형·UX 문구가 혼합, 날짜 표기·넓은 화면 두 칸이 자동이야. 사람 판정 항목이 있다고 등급을 낮추지 않았어. UX 문구의 말투 U1·U3·U4 정성 판단만 권장으로 보고 예외 근거를 화면 README에 남기기로 했어.
- **변경 없음:** 규칙 본문(§) 값과 문장은 바꾸지 않았어.

## 2026-12-08 (v1.1.4)

- **변경(motion.md §1.1·§1.2·§1.6·§1.7, 시안):** 떠 있는 알림 시안에 움직임(등장 200 ease-out, 퇴장 120 ease-in, 감소 모드 투명도만 120ms)을 넣었어. 규칙 값은 그대로야. N1~N3는 `verification/interaction-test.js`의 시안 기준 자동 검사로 확인해(제품 적용은 사람 판정).

## 2026-12-08 (v1.1.3)

- **변경(responsive-layout R5):** 규칙 문장·값은 그대로 두고, `[검사]` 줄에 게이트 증거(`images/screens/check-1440.json`, 데스크톱 참조 시안 2개의 넘침·대비 실패 0을 `check.py`가 확인) 한 줄을 더했어.
- **변경(motion.md §6.1):** QA 체크리스트 행의 상태를 "(v1.1.x 후속)"에서 "(v1.1.3 반영 완료)"로 바꿨어. 설명은 그대로야. N1~N3는 `docs/06-qa-checklist.md`에 추가됐어.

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
- **추가:** `wide-layout.md` — 넓은 화면 두 칸 동작 중 Finance `41a9820` 코드·테스트 근거가 있는 W3(중복 복귀 버튼만 숨김)·W4(칸 주 행동은 칸 머리)·W5(미선택/열 수 없는 상세 구분)·W6(rail·헤더 역할 분리)·W7(활성 행동에 Disabled 모양 금지)만 정식. W1은 알려진 미충족(Finance 비율 폭), W2·W8·W9·W10·검사 폭은 계획(비규범). 상세 폭은 `responsive-layout.md` R4 참조. 원 초안 PR #13(`18333f7`), Jira RPL-256. Carelog `a29600e`는 Main 대조 반영(W3·W5 미충족, W4 일부, W6·W7 충족).
- **추가:** `motion.md` §1.10 화면 이동 전환 — M1 탭 fade 200, M2 목록→상세 8px+fade 앞 200/뒤 120, 감소 모드 fade 120. Carelog #81 `a29600e` 적용·Main 실측·Owner 관찰(12-08 "자연스러워요"). Finance 미적용. 알려진 한계: 첫 진입 때 뒤로 애니메이션(MINOR). §9에서 M1·M2 제거.
- **정리(#21 MINOR):** `ux-writing.md` Finance 띄어쓰기 줄 번호 재확인(:128 등 13곳), Carelog :139·:145 라벨 '요청'. `date-display.md` Carelog 연도 비교가 기기 시간대 기준(`agendaModel.ts` `koYearPrefix`) 알려진 미충족.
- **기록:** 알려진 미충족 티켓 — W1 Finance RPL-375, Carelog W1·W3·W5 RPL-376, Carelog 연도 비교 시간대 RPL-377, Carelog 첫 진입 뒤로 애니메이션 RPL-378.
- **정리(#22 독립 검수 MINOR 6):** `motion.md` §1.9 계획 행 M6·M7·M8로 정정, 금지 표 "화면 전체 너비 슬라이드" 이유를 §1.10과 맞춤. `wide-layout.md` W4 Carelog 위치(`CustomerDetailPage.tsx:417`)·W5 파일명(`AdaptiveHost.tsx:436`), W3 하위 경로·브라우저 뒤로 유지와 W4 200% 줄바꿈 문장은 근거가 없어 §3 계획으로, W1은 §2에서 빼 §3 계획(RPL-375·376)으로, 상태 "정식(2026-12-08, Owner 병합 확인)". `date-display.md` 머리말 Carelog 상태 정정.
- **v1.1.0 릴리스(RPL-391):** 규칙 층을 `AI_START_HERE.md` §2 읽는 순서(3번)·§3 충돌 우선순위(`docs/02` > `docs/rules/` > `docs/05` > `docs/04` > `docs/06`)에 연결하고 MANIFEST 대상에 넣음. 각 문서의 "v1.1.0 일괄" 항목 반영: `docs/04` §3 날짜 행 분리·갱신(`date-display.md`), `docs/04` §4 링크와 R1~R5·W3~W7 요약(`responsive-layout.md`·`wide-layout.md`), `docs/04` §5 폭 1024, `docs/02` §4 오버레이 행 떠 있는 알림·§5 움직임 링크(`motion.md` §6.1), `motion.duration.*` 토큰 3개(`motion.md` §7), `save-outcome-and-next-action.md` §8 연결 완료. v1.1.x 후속: `docs/06` QA N1~N3, 규범 시안 날짜 문자열 갱신.
