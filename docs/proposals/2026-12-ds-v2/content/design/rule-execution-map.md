# Content 규칙 → 실행 위치 연결표 (Gap 점검)

- 상태: **제안 문서**(비규범). 정본 규칙을 바꾸지 않는다. 정본 발효, main 승격, 제품 변경과 무관하다.
- 목적: 문서에 있는 글·반응형 규칙 중 **실제로 누가 어디서 확인하는지**를 한 표로 보여 준다. 확인 장치가 없는 규칙을 찾아 처리 후보를 정한다.
- 기준 원본: design-system `origin/main`의 `docs/rules/ux-writing.md`(정식), `docs/rules/responsive-layout.md`(정식), 이 폴더의 `design/content-design-system.md`(§C1·§I3), `responsive-content-layout.md`(§3.5 글자 예산).
- 실행 위치 확인 범위: design-system 저장소 `origin/main`의 `verification/check.py`·`.github/workflows/design-gate.yml`, 이 폴더의 `responsive/measure.js`·`mockups-v2/build.js`, oh-my-ai `origin/dev`의 `skills/design/` 검수 절차(읽기 전용). 제품 저장소(finance·carelog) CI는 이 세션에서 열어 보지 않았다.

## 0. 결론 먼저

- 규칙 대부분은 **사람 판단**에 기대고 있다. 자동으로 확인되는 것은 "가로 넘침", "말줄임 개수", "줄 수", "고립 글자", "잘림", "문구 갈라짐(`textSplit`)" 정도다(측정 도구 실행 결과).
- 글자 수 상한(성공 알림 24자, 제목·설명·CTA 글자 수)은 **문서에만 있고 자동 검사가 없다.** 가장 큰 Gap이다.
- 금지어 검사: design-system `verification/check.py`의 4번 작업(`FORBIDDEN`, 776~783행)은 `docs/04` §2 기본 금지어 6개(Ask, AI 질문, 분석 시작, Snapshot·스냅샷)만 `preview/screens`·`candidates` 화면에서 검사한다. **`ux-writing.md` §3 표 단어(서버, 세션, 요청, 응답, 데이터 보존 등)는 미리보기에서도 자동 검사가 없고, 제품 문구 파일은 검사 대상이 아니다.** 정본의 `grep` 명령은 사람이 수동으로 돌린다.
- 이미 알려진 위반(Carelog `ko.ts` 192~200행, Finance 띄어쓰기 미충족 등)이 있는데도 막는 장치가 없다. 즉 규칙은 있지만 차단·경고가 없다.
- 처리 후보는 새 검사기·새 Skill이 아니라 **기존 도구의 범위를 넓히는 것**으로 묶었다: "T-3 후속(합격 판정 추가)", "결정적 카피 검사(T-5, 토큰 차이 검사 티켓 범위 보강)", 그리고 "사람 확인 유지".

## 1. 연결표

판정 표기: **자동** = 명령·도구로 결과가 나온다 · **수동** = 사람이 본다 · **없음** = 실행 위치가 없다 · **UNKNOWN** = 제품 CI를 확인하지 못했다.

| # | 규칙 | 출처(파일·절) | 실행 위치 | 근거(파일·행) | Gap 여부 | 처리 후보 1개 | 담당(제안) |
|---|---|---|---|---|---|---|---|
| 1 | U1 짧게(한 문장 한 가지) | ux-writing §1 U1 | 수동 | ux-writing.md:16 | Gap(자동 없음) | 사람 확인 유지 | 해당 제품 담당(사람 검수) |
| 2 | U2 기술·내부 용어 금지 | ux-writing §1 U2, §3 금지어 표 | 자동(기본 금지어 6개, DS 미리보기만) + 수동(§3 표 단어와 제품 문구) | check.py 4번 작업 `FORBIDDEN`(776~783행)은 docs/04 기본 금지어 6개만 검사, ux-writing.md:66 `[grep]` 명령은 사람이 실행 | Gap(§3 표 단어 자동 검사 없음, 제품 문구 검사 없음, 알려진 위반 존재) | 결정적 카피 검사(T-5, §3 표 단어 추가와 제품 문구 대상 확장) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 3 | U3 다음 행동 하나, 버튼과 같은 동사 | ux-writing §1 U3 | 수동 | ux-writing.md:18 | Gap | 사람 확인 유지 | 해당 제품 담당(사람 검수) |
| 4 | U4 사용자 탓 안 함 | ux-writing §1 U4 | 수동 | ux-writing.md:19 | Gap | 사람 확인 유지 | 해당 제품 담당(사람 검수) |
| 5 | 해요체 "~해 주세요" 띄어쓰기 | ux-writing §1 보조 원칙 | 수동(알려진 미충족 목록에만 기록) | ux-writing.md:21, :71 | Gap(정규식 검사 가능) | 결정적 카피 검사(T-5) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 6 | 성공 알림 1줄 24자 이하 | ux-writing §2 표 | 없음 | ux-writing.md:34 | **Gap** | 결정적 카피 검사(T-5, 글자 수 상한) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 7 | 실패·불러오기·빈 화면·확인창 글자 상한(제목 20·16자, 설명 30·40자, 확인창 본문 60자, 버튼 6자) | ux-writing §2 표 | 없음 | ux-writing.md:35~38 | **Gap** | 결정적 카피 검사(T-5, 글자 수 상한) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 8 | 상한을 넘으면 정보를 뺀다, 말줄임으로 자르지 않는다 | ux-writing §2 아래 줄, responsive §3.6 | 자동 일부(말줄임 개수만 집계) | ux-writing.md:41, responsive/measure.js(ellipsis 판정) | Gap(말줄임 개수만 세고 합격 기준 없음) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 9 | 저장 결과 표면 1곳(폼 안) | ux-writing §2 아래 줄 | 수동(소스 확인) | ux-writing.md:40, oh-my-ai design skill 검수 절차(소스 확인 항목) | Gap(자동 없음) | 사람 확인 유지 | 해당 제품 담당(사람 검수) |
| 10 | 내부 사정은 시스템이 해결(중복 저장 방지는 Idempotency-Key) | ux-writing §4 | 없음(설계·BE 결정) | ux-writing.md:76~79 | 해당 없음(문구 검사 대상 아님) | 사람 확인 유지(설계 검수) | —(Gap 아님) |
| 11 | 법적·정책 문구 원문 유지 | RESULTS.md §6.8(제품 법적 문구 원칙) | 수동(`grep -F` 1회) | mockups-v2/RESULTS.md §6.8 | Gap(원문 대조 자동 없음) | 결정적 카피 검사(T-5, 원문 대조) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 12 | 같은 뜻 안내 문장 반복 금지 | oh-my-ai design skill ux-writing 참조 §5, docs/06 D2 | 수동(문구 검토) | skills/design/references/ux-writing.md 판단 순서 5 | Gap | 사람 확인 유지 | 해당 제품 담당(사람 검수) |
| 13 | 폭 단계 이름·Host 값 유지 | responsive-layout R1 | 없음(문서) | responsive-layout.md(R1 행) | 해당 없음(Owner 결정 ①) | 사람 확인 유지 | —(Gap 아님) |
| 14 | 가운데 묶음: 1440에서 묶음 left·width 일치 | responsive-layout R2·R3 `[검사]` | 없음(측정 도구에 정렬 검사 없음) | responsive-layout.md `[검사]` 줄, measure.js 미구현 | **Gap** | T-3 후속(합격 판정 추가) | Design System 세션 |
| 15 | 상세 열 최대 720 | responsive-layout R4 | NOT_RUN(근거 없음) | responsive-layout.md R4 행 | **Gap** | T-3 후속(합격 판정 추가, 폭 1360은 설정으로 지정 가능, 720 판정은 없음) | Design System 세션 |
| 16 | 375·1440 확인 캡처 첨부 | responsive-layout R5 | 자동 일부 | verification/check.py의 `images/screens/check-1440.json` 존재와 기록된 폭·넘침·대비·에러 값 확인(DS 화면만) | Gap(시안·제품 화면 연결 안 됨) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 17 | 제목(Hero·Page)의 줄 수 상한(후보 2~3줄) | content-design-system §C1, §I3 R2 | 자동 일부(줄 수 집계) | measure.js `lines`, RESULTS.md §8·§9 | **Gap**(판정 기준 없음, 후보 값) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 18 | 본문 3줄 이하(320) | §I3 R3 | 자동 일부(줄 수 집계) | RESULTS.md §4 R3 | **Gap**(후보) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 19 | CTA 1줄, 한국어 8자 이하(후보) | §C1 CTA, §I3 R4 | 없음(글자 수 검사 없음, 줄 수만 집계) | content-design-system.md §C1 | **Gap** | 결정적 카피 검사(T-5) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 20 | 필드 라벨 ko 12자·en 24자(후보) | §C1 필드 라벨 | 없음 | content-design-system.md §C1 | **Gap** | 결정적 카피 검사(T-5) | Design System 세션(검사 기준) + 해당 제품 세션(제품 CI 적용) |
| 21 | 다이얼로그 행동 버튼 좁은 폭·200%에서 세로 쌓기 | §C1 Dialog 행동 버튼, §I3 R6 | 자동 일부(넘침 집계, 세로 쌓기 판정 없음) | measure.js `vOverflow` 집계(measure-v2.js에는 없음), RESULTS.md §8.1 | **Gap**(판정·제품 적용 미확인) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 22 | 긴 식별자만 `overflow-wrap: anywhere` | §I3 R7, §C1 동적 값 | 수동(소스 확인) | content-design-system.md §C1 | Gap(자동 없음) | 사람 확인 유지(소스 확인) | 해당 제품 담당(사람 검수) |
| 23 | 본문 최소 14px, 보조 12px | responsive-content-layout §6.1 "자동 검사", §I3 R9 | 자동 일부(font-size 수집) | measure.js `fontSize` 수집, 판정 없음 | Gap(판정 미구현) | T-3 후속(합격 판정 추가) | Design System 세션 |
| 24 | 자간을 늘려 고립을 고치지 않음 | §I3 R8 | 해당 없음(실험 가설, 규칙 아님) | RESULTS.md §4 R8 | 해당 없음 | DEFER(규칙 승격 안 함) | —(Gap 아님) |
| 25 | 날짜·숫자 단위 줄바꿈 금지 | content-design-system §C1 날짜·숫자 | UNKNOWN(제품 테스트 확인 불가) | docs/rules/date-display.md(정본) | 확인 불가 | 사람 확인 유지 | 해당 제품 세션(테스트 유무 확인) |
| 26 | 상태 5분류 계약(없음·미연결·준비 중·0건·오류) | content-system §11.10 | 없음 | content-system.md §11.10(제품 1곳 적용 전) | 해당 없음(제안 단계) | DEFER(제품 1곳 적용 후) | —(Gap 아님) |
| 27 | 말줄임 금지(시스템 문구) | §C1 공통, ux-writing §2 | 자동 일부(ellipsis 집계) | measure.js `ellipsis` | Gap(목록 식별 값 예외 판정이 사람 몫) | T-3 후속(합격 판정 추가) | Design System 세션 |

**담당 근거** (Gap이 있거나 확인이 필요한 행만 적는다. 새 책임을 만들지 않는다)

- Design System 세션(T-3 후속 행): 측정 도구는 design-system 저장소에 있고, RPL-582가 제품 저장소 쓰기를 범위 밖으로 둔다.
- Design System 세션 + 해당 제품 세션(T-5 행): RPL-454 "담당" 절이 비교 기준은 Design System 세션, FE CI 적용은 각 제품 세션으로 나눈다. 다만 RPL-454 본문은 토큰 값 비교만 다루고, 카피 검사를 넣는 범위 보강은 `content-design-system.md` §G2의 권장 상태다.
- 해당 제품 담당(사람 확인 행): `content-system.md` §3.4(제안) Content QA 행이 "제품 화면의 콘텐츠 품질 판정"을 제품 결정으로 둔다. 행 25는 제품 테스트를 제품 세션이 확인해야 해서 제품 세션으로 적었다.
- 행 22를 사람 확인으로 정한 이유: T-5는 문구 파일을 보는 검사라 CSS를 보지 않는다. 또 PR 77은 넘침을 막으려고 금액 숫자에 `anywhere`를 의도적으로 썼다(RESULTS.md §10). 예외가 맞는지는 맥락을 봐야 한다.

## 2. Gap 처리 후보 묶음

| 처리 후보 | 묶는 행 | 하는 일 | 하지 않는 일 |
|---|---|---|---|
| T-3 후속(합격 판정 추가) | 8, 14, 15, 16, 17, 18, 21, 23, 27 | **된 것**(RPL-582 완료, PR 77·83): 화면·폭·배율·언어를 설정 파일로 받고, 문구 갈라짐(`textSplit`)을 판정한다. **남은 것**: 줄 수·글자 크기·열 폭 상한과 정렬의 합격 판정. 이 남은 일의 열린 티켓은 확인하지 못했다(UNKNOWN). | 새 검사기를 만들지 않는다. 제품 화면 측정은 제품 테스트에서 따로 연결한다. |
| 결정적 카피 검사(T-5, 토큰 차이 검사 티켓 범위 보강) | 2, 5, 6, 7, 11, 19, 20 | 글자 수 상한, 띄어쓰기, 금지어, 법적 문구 원문 대조를 문구 파일 기준으로 검사한다. 처음에는 **경고 모드**로만 쓴다(CT5). | 차단 승격은 Owner 승인 뒤에만 한다. 새 Skill을 만들지 않는다. |
| 사람 확인 유지 | 1, 3, 4, 9, 12, 13, 22, 25 | 말투·의미·줄바꿈 자연스러움은 사람이 본다. 결과 기록에 NOT_RUN과 사람 판정을 나눠 쓴다. | 자동 PASS를 말투 PASS로 보고하지 않는다. design Skill도 자동 측정 줄과 시각 소견 줄을 나눠 적는다(oh-my-ai dev `skills/design/SKILL.md` §4). |
| 설계 검수(사람) | 10 | 중복 저장 방지는 설계 결정이므로 문구 검사 대상이 아니다. | 문구 검사로 시스템 위험을 막는다고 보지 않는다. |
| DEFER | 24, 26 | 실험 가설(자간)과 제품 미적용 계약(상태 5분류)은 지금 검사하지 않는다. | — |

## 3. 제안 절 (정본 아님)

- 제안 1: `content-system.md` §3.4 책임표에 "설계·경험" 행을 추가한다는 제안. 이 표는 `[제안]` 상태이고 정본이 아니다. 실제 행 추가는 이 문서 발효 뒤 별도 판단이다.
  - 제안 행(문장만): 영역 `설계·경험(Product & Service Design)` · 공통 규칙(design-system 소유) `문제 → 가치 → 기능 구조 → 서비스 흐름 → 콘텐츠 → UI → 기술 인계` 순서의 템플릿과 Lean 규모표 · 제품 결정(각 제품 소유) 기능 우선순위·정책·출시 범위 · 기존 정본 위치 `research/psd/psd-integration.md` §6·§7 · 상태 `[제안]`.
- 제안 2: 금지어 검사 범위를 제품 문구 파일까지 넓히는 것은 T-5 범위에서 검토한다. 제품 저장소 쓰기 권한과 CI 연결이 필요하므로 제품 Owner 승인 전에는 실행하지 않는다.

## 4. 한계와 NOT_RUN

- 제품 저장소(finance-harness-fe, carelog-fe)의 CI와 테스트 구성은 이 세션에서 확인하지 않았다 → UNKNOWN.
- 행 22·25는 실행 위치를 확인하지 못했거나 CSS 범위 검사를 실행하지 않았다.
- Firefox·Safari·실기기 판정은 NOT_RUN(반응형 문서와 같음).
- 이 표의 "자동"은 도구가 결과를 낸다는 뜻이지, 그 결과가 PASS라는 뜻이 아니다.

## 검증 3종 구분 (5차 추가, RPL-586)

| 구분 | 무엇을 보나 | 도구 | PASS의 의미 |
|---|---|---|---|
| ① 자동 검사 | overflow, 고립 글자, 잘림, 말줄임, 대비, 토큰, textSplit(flex 아래 텍스트·자식 분리) | 완성 HTML 한 장: `scripts/measure-screen.mjs`(아래 설명). 이 폴더 시안: measure-v2.js(대비·토큰은 `verification/check.py`가 DS 저장소 파일만 검사) | 기계가 잡을 수 있는 항목만 통과. 시각 품질 아님 |
| ② 실제 이미지 검토 | 시각적 위계, 줄바꿈, 정렬, 밀도, 그래픽, 콘텐츠 배치 | 스크린샷을 사람(또는 Read로 직접 열어 확인)이 봄 | 해당 폭·언어에서 육안 소견 기록 |
| ③ 제품 검증 | 실제 화면 적용 전후 비교, 사용자 평가 | 제품 화면 캡처, 사용자 테스트 | 제품 적용 근거 |

- 규칙: ①의 PASS를 ②·③의 PASS로 보고하지 않는다.
- ② 체크 항목: 시각적 위계, 줄바꿈(고립·어절 분리), 정렬, 밀도, 그래픽, 콘텐츠 배치.
- ② 규칙: 증거 스크린샷은 색 수를 줄이지 않는다. 용량이 넘치면 해상도나 구간을 줄이고 색은 그대로 둔다. 소견은 원본 렌더와 같은 픽셀로 확인한 뒤 쓴다(5차 3차 사건: 256색 양자화로 흰 카드가 사라졌는데 저장본만 보고 정상이라고 씀).
- 예시(이번 결함): Finance 추천 질문이 flex 안에서 좌우로 갈라졌다. ①은 가로 넘침 0이라 통과했고, textSplit으로 3건 FAIL을 잡았다. ②에서 이미지를 열어 좌우 분리를 확인했다. 줄바꿈·위계 같은 나머지는 ①이 못 잡으므로 ②로 따로 본다.


- 측정 대상(`mockups-v2/measure-v2.js`)에는 `data-m` 표식이 필요하다. 측정 요소가 0개인 실행은 통과가 아니며 stderr에 대상·언어·폭을 알리고 종료 코드 2로 끝난다. 예: `NODE_PATH=$(npm root -g) node mockups-v2/measure-v2.js --config <설정.json> --out <새 출력 폴더>`.
- 완성된 HTML 화면(`scripts/measure-screen.mjs`, RPL-632)은 표식 없이 보이는 모든 요소를 잰다. 실행: `node scripts/measure-screen.mjs --config <설정.json> --out <출력 폴더>`. 설정 형식·한계는 파일 머리 주석에 있다. 종료 코드는 0(불합격 없음), 1(불합격 있음), 2(재지 못했거나 실행 실패)이다.

| 구분 | 항목 |
|---|---|
| 검출하는 것(불합격) | 페이지 가로 넘침(`overflow-x: hidden`이 가린 것 포함), 말줄임 없이 잘린 글자(글자만 200% 확대 포함), JS 오류, 요청한 상태 속성 미반영, 틀린 제품 이름, 시안·가상 데이터 표시 누락 |
| 알리기만 하는 것 | 말줄임, 스크롤 영역, 이름 자리 없음, 허용 목록 밖의 색, 정렬 축 차이(행 14의 정렬 합격 판정이 아니다), 겹침, 대비, 44px 미만 조작 요소 |
| 못 하는 것 | 디자인 품질·카피, 이미지·canvas·SVG 안의 글자와 색, 실제 조작, 화면 낭독기, 브라우저 확대, Chromium 외 브라우저, 속성만 바뀌고 화면은 그대로인 상태, 닫힌 shadow DOM, 글꼴 대체, 2초 넘어 늦게 바뀌는 화면(재는 동안 바뀌면 재지 못함), 다른 요소에 덮인 시안 표시 문구 |
