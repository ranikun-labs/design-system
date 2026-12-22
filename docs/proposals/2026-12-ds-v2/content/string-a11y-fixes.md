# 문자열·접근성 결함 개선 항목 (Track D 연결)

> 상태: 설계 제안(개선 항목). 코드·문구·정본을 바꾸지 않는다. 각 항목은 별도 티켓 또는 소유 저장소 PR로 처리한다(Jira 티켓은 제안만, 생성은 Owner 승인 후).
> 근거: `fable/track-d-contract.md`, `fable/product-handoff.md`, `responsive-content-layout.md`, `RESULTS.md`. 심각도 표기는 senior 정의를 따른다(MAJOR 이상은 병합 전 수정).
> 소유 구분: **DS** = design-system 문서·정본, **react-ui 릴리즈 Gate** = `packages/react-ui` 코드·게시(별도 승인), **제품 Writer** = 각 제품 저장소 PR.

| ID | 결함 | 위치(근거) | 소유 | 제안 | Owner Gate | 완료 조건 |
|---|---|---|---|---|---|---|
| S-1 | react-ui가 한국어 접근 문자열을 직접 가짐 → en 화면에서 스크린리더가 한국어를 읽음 | `state-view.tsx:76`("오류: "), `status-notice.tsx:9,15,21,27`(안내/완료/주의/오류) [실제, origin/main] | react-ui 릴리즈 Gate | 선택 prop `statusLabel`(또는 `srLabel`) 추가, 기본값은 현재 한국어 유지(기존 소비자 무변경) | 코드·게시 별도 승인 | prop 추가 PR에 단위 테스트 1건, en 값 주입 시 접근 이름 변경 확인, 기본값 동작 동일 |
| S-2 | 상태 5분류 미정: "없음·미연결·준비 중·0건·오류"가 한 `empty`로 섞임(가짜 빈 상태) | `content-system.md` §11.10 | DS(문구 틀) → 제품 1곳 적용 후 승격 | 5상태 표를 제품 1곳에 적용, 근거가 생기면 `ux-writing.md` §2에 행 추가 | 정본 변경은 Owner Gate | 제품 1개 화면에서 5상태 분기 확인, 실제 API 의미와 대조 완료 |
| S-3 | en 화면 접근 라벨이 한국어로 고정 | Carelog `AdaptiveHost.tsx:801,819,851` aria-label | 제품 Writer | 해당 문자열을 `t()` 키로 옮기고 ko/en 키 추가 | 제품 PR 리뷰 | 키 테스트 통과, en 화면 접근 이름 영어 확인 |
| S-4 | 용어집 소유권 불명확 | 제품 용어집 0건(Finance·Carelog·RPF), CT6 | 제품 Writer(내용), DS(형식) | 제품마다 첫 용어집 1개를 만들지는 **DEFER**(기본). 형식은 DS 템플릿 | Owner 결정(CT6 승인 방향) | DEFER 기록 또는 제품 1곳 용어집 생성 |
| S-5 | 키·보간 일관성: 실제 키는 3~4단계, camelCase 혼재, 조각 연결 문장 가능성 | `dictionary.ts`(4개 제품), `content-system.md` §10.3~10.4 | DS(규칙) + 제품(적용) | 기존 키 이름은 바꾸지 않음. 신규·수정 화면만 `영역→화면→슬롯→상태` 권장. 보간은 완전한 문장 + 명명 변수 | 규칙은 CT4 승인 방향 | 신규 키가 권장 순서를 따르고 ko/en 키 테스트 통과 |
| S-6 | 길이 증가: en이 ko보다 길어져 레이아웃이 깨질 수 있음(확장률 추정 +40~100%) | `responsive-content-layout.md` §3.5, §6 | 제품 Writer(측정), DS(예산 기준) | 제품 화면을 `responsive/measure.js` 기준으로 측정. 확장률은 실측 후 갱신 | 측정 결과 공개 | 제품 1곳 측정표 존재, 추정치를 실측으로 교체 |
| S-7 | 제품 제목 `truncate`가 "말줄임 금지" 원칙과 반대 | Finance·Carelog·RPF `PageHeader.tsx:25` [실제] | 제품 Writer | 제목은 줄바꿈 계약(keep-all, break-word, balance) 적용, `truncate` 제거 | 제품 PR 리뷰, 시각 확인 | 320·1440 측정에서 제목 잘림 0, 고립 0 |
| S-8 | DS 지침과 RPF SHA 고정 drift | DS `AI_START_HERE.md:56`(RPF SHA 고정), `fable/product-handoff.md` Track E | DS(포인터 정정), 제품 Writer(지침) | 고정 SHA 대신 "현재 기준은 저장소 조회로 확인" 포인터로 교체 | DS 정본 변경 Owner Gate | `git grep` 에서 SHA 고정 문장 0건 |
| S-9 | Dialog 행동 버튼 가로 배치 200% 넘침(시안 측정) | `RESULTS.md` §2 (After 4건) | DS 계약 + react-ui 릴리즈 Gate | 행동 버튼은 좁은 폭·확대 시 세로 쌓기 | react-ui 변경은 Gate | 320·200%에서 버튼 가로 넘침 0 |
| S-10 | Hero/Page 제목 영어 마지막 1단어 고립(200%) | `RESULTS.md` §2 (page en "weighting") | 제품 Writer(카피) | 영어 제목 문구를 줄여 마지막 줄이 2단어 이상 되게 | 제품 리뷰 | 200%·320에서 영어 고립 0 |
| S-12 | Dialog 영어 제목 "Allow this connection?"이 200%(320, 박스 208px)에서 3줄, 마지막 줄 "?"만 남음(고립). 원인: keep-all + break-word에서 단어가 줄 폭을 넘으면 비상 분할로 문장부호가 떨어짐 | `RESULTS.md` §2 (dialog en title) | DS 계약 + 제품 Writer(카피) | 제목 폭 여유 확보(세로 배치 전환과 함께), 문장부호가 단독으로 남지 않게 카피 조정. 개선 후보로만 기록 | 계약 보강은 Owner Gate | 200%·320에서 제목 마지막 줄이 2자 이상 |
| S-11 | react-ui 기본 `wrap-anywhere`가 한국어 어절을 끊음 | r2 인벤토리(badge·dialog·input·state-view·status-notice 등) | react-ui 릴리즈 Gate | 제목·본문은 keep-all + break-word, 동적 값만 anywhere(`responsive-content-layout.md` §2.1) | react-ui 변경 Gate | 소비 제품 줄 수 측정 Before/After, 회귀 없음 |

## 정리
- 지금 바로 할 수 있는 것: S-2(제품 1곳 선정), S-4 DEFER 기록, S-8 문서 포인터(DS, 정본 변경이면 Owner Gate).
- 제품 Writer 몫: S-3, S-7, S-10, S-12, S-6 측정(제품별 PR).
- react-ui 릴리즈 Gate 몫: S-1, S-9, S-11. 게시는 별도 승인이며 이번 범위 밖.
- 우선순위 추천: S-1(접근성·영어 화면) → S-7(제목 잘림) → S-11(줄바꿈 계약). 근거: S-1은 사용자 접근 이름이 틀린 결함, S-7은 정보 손실, S-11은 측정 후 영향이 커서 마지막.
- 숨은 비용: react-ui 기본값을 바꾸면 소비 제품 전부의 줄 수·높이가 바뀐다. 제품별 측정 없이 일괄 승격하지 않는다.

## 미확인
- Dev AI FE(`oh-my-ai-fe`)의 최신 HEAD 기준 상태는 이번 측정에서 재확인하지 않았다(UNKNOWN, 이전 조사 기준).
- Finance·Carelog 실제 화면의 측정은 NOT_RUN(이번 시안은 예시 페이지만 측정).
