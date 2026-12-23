# CHANGELOG · Ranikun Labs Design Foundation

토큰 이름 변경은 major야. 값 변경은 minor, 문서·검증만 바뀌면 patch야.

## Unreleased (RPL-576): 다음 작업에서 다시 쓸 수 있게 시안 비교 기록을 보존하고 시안 공개 기준을 적음 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** 비교 시안과 그 결론이 저장소 밖에만 있어 잃어버리거나 같은 비교를 되풀이할 수 있었다. 어떤 시안을 공개해도 되는지 기준도 없었다.
- **바꾼 것:** 비규범 제안 폴더에 Dev AI 표현 기법 비교판과 조건별 시안 비교 11개를 넣고 목차에 연결했다. `AI_START_HERE.md`에 찾는 길을, `README.md` 책임 분리에 시안 공개 기준을 적었다.
- **바꾸지 않은 것:** 토큰, 규칙, Theme 값, 패키지, 검사 코드, 제품 저장소. 시안의 제품 반영 승인이 아니다.

## Unreleased (RPL-576): 새 제품에서도 화면에 맞는 움직임과 구성을 고를 수 있게 업무 화면과 소개 화면을 나누고 선택 기준을 더함 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** 움직임 규칙이 업무 화면만 전제로 해서, 제품 소개 화면에서 스크롤 연출이나 제품 시연을 써도 되는지, 어떤 조건을 지켜야 하는지 알 수 없었다.
- **바꾼 것:** `docs/rules/motion.md` §1.12~§1.14에 화면 쓰임새, 소개 화면에만 추가로 허용하는 네 가지와 조건, 패턴 고르기, 확인 방법을 적었다. `docs/rules/responsive-layout.md` §1.1에 구성 고르기를, §3.1에 1024보다 넓히는 조건의 제안(발효 안 됨)을 적었다. `docs/11` §1.3과 비규범 제안의 제품 프로필 11번 칸에 움직임 방향을 적는 자리를 넣었다. Owner가 main 병합을 승인하면 정식이다.
- **바꾸지 않은 것:** 업무 화면의 기존 움직임 규칙(`motion.md` §1.1~§1.11), 화면 틀의 고정 머리·하단 행동과 사용자가 눌러 넘기는 안내, 랜딩 폭 1024와 글 720, 장식 제한, 토큰, `verification/*`, 필수 CI, 제품 저장소.

## Unreleased (RPL-576): 제품마다 사용자 일에 맞는 화면을 설계할 수 있게 제품의 설계 자유도를 배치와 흐름까지 넓힘 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** 화면 유형 표가 서로 다른 제품을 한 배치로 묶었고, 제안 문서는 제품이 색·굵기·그림만 고른다고 적어 제품들이 색만 다른 같은 화면이 되기 쉬웠다.
- **바꾼 것:** `docs/11` §1.3에 공통과 제품이 정하는 것과 필요한 승인을 적었다. `docs/02` §10.5의 화면 유형 표를 출발점으로 바꾸고, 제품이 이유를 적으면 배치를 바꿀 수 있게 했다. `docs/rules/motion.md` §1.11에 불러오는 화면을 실제 배치와 맞추는 규칙을 더했다. `docs/04` §4와 `docs/rules/wide-layout.md`는 두 칸을 정해진 화면에만 허용하던 문장을 현재 쓰는 곳과 새로 쓰는 조건으로 바꿨다. `docs/02`의 Density 설명은 같은 면적에 들어가는 양으로 구분했다. 비규범 제안 문서에는 같은 내용과 제품 디자인 프로필 12칸의 정의를 넣었다. Owner 승인(2026-12-23).
- **바꾸지 않은 것:** L1~L6 계층, 접근성, 상태 의미, 토큰 이름과 값, 컴포넌트, 지원 밀도 조합 4개, Key 규칙과 버튼 강도, `docs/rules/`의 기존 필수 규칙, `verification/*`, 제품의 현행 메뉴와 화면 계약, 제품 저장소.

## Unreleased (RPL-291): Strong 버튼을 누른 순간이 보이도록 기존 `brand.deep`을 누른 색으로 확정함 (버전 표기는 릴리스 때)

- **해결할 문제:** 명세의 누른 색이 후보로 남아 공통 주 버튼에 빠져 있었다. 터치 화면은 커서를 올린 모양도 없어서 눌렀는지 알 수 없었다.
- **바꾼 것:** `docs/05` §2의 pressed를 후보에서 결정으로 바꾸고, 공통 React UI의 `primary`에 적용했다. 누른 동안 글자 대비는 Finance 라이트 7.55:1·다크 10.32:1, Carelog 라이트 7.43:1·다크 12.30:1이다. Owner 승인(2026-12-22).
- **바꾸지 않은 것:** 토큰 값·이름(새 pressed 토큰 없음), 다른 강도의 버튼, 규칙 본문, `verification/*`, 제품 저장소, `preview/ds.css`.

## Unreleased (RPL-576): 제안 자료가 main으로 옮겨진 뒤에도 AI와 사람이 옛 위치나 옛 상태를 따르지 않게 안내를 고침 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** `docs/proposals/`가 main에 들어왔지만 안내 문서에 비규범 표시가 없었고, 여러 문서가 dev나 옛 브랜치를 가리켰다.
- **바꾼 것(사실 정정):** `AI_START_HERE`에 제안 자료는 비규범이라고 적고, 없는 폴더 안내를 지우고, 공통 UI 목록·제품 의존·디자인 Skill 위치·미검증 목록을 현재 사실로 맞췄다. `docs/11`과 `themes/theme-contract.md`의 설계 원문 위치, 제안 문서의 상태 문구, 자산 허브의 위치 표시를 고쳤다. 문서 2곳의 Jira 링크는 티켓 번호만 남겼다.
- **바꾸지 않은 것:** 토큰, 규칙의 뜻, Theme 값, 패키지, 검사 코드, 제품 저장소. 제안의 발효가 아니다.

## Unreleased (RPL-291): 비활성 버튼·입력칸의 글자를 읽을 수 있게 기존 `text.tertiary`로 바꿈 (버전 표기는 릴리스 때)

- **해결할 문제:** 비활성 글자가 비활성 면 위에서 라이트 2.56:1, 다크 2.88:1이라 저장 중 잠긴 값도 읽기 어려웠다.
- **바꾼 것:** `docs/02` §7, `docs/05` §2, `docs/rules/wide-layout.md` W7, `preview/ds.css`의 비활성 버튼. 대비는 라이트 4.93:1, 다크 5.21:1이 된다. 선택 칩은 꺼진 칩과 구분되게 `text.disabled`를 유지한다고 `docs/05` §3a에 적었다. Owner 승인(2026-12-22).
- **예외 하나:** 배경 없는 글자 버튼(Text)의 비활성은 회색 면 없이 `text.disabled`다(카드 위 라이트 3.04:1, 다크 3.61:1). 회색 면이 생기면 누를 수 있는 Neutral 버튼처럼 보이기 때문이며, 이 유형에만 적용한다. Owner 승인(2026-12-22).
- **바꾸지 않은 것:** 토큰 값·이름·설명, 선택 칩의 색, 검사 코드, 제품 저장소. 토큰 JSON의 `text.disabled` 설명("Disabled controls only")은 바이트 기준선(`verification/tokens-baseline.json`)에 묶여 있어 그대로 두었다. 지금 뜻은 "선택 칩과 배경 없는 글자 버튼의 비활성"이다.

## Unreleased (RPL-148 문서 Drift 정정): 공통 React UI 게시 상태·규칙 개수·게이트 범위·외부 Skill 상태를 실제 사실로 맞춤 (patch 후보)

- **해결할 문제:** 문서마다 react-ui 게시 상태(게시 전/게시됨), 규칙 개수(7/8), 게이트 범위("전체 게이트"), 외부 Skill 상태가 달라 AI가 잘못 판단할 수 있었다.
- **바꾼 것(사실 정정):** `packages/react-ui` README·PUBLISHING·CHANGELOG의 0.2.0 게시 상태, CHANGELOG의 `aria-busy` 설명(코드에서 제거됨), `AI_START_HERE` §2 규칙 개수, §8 게이트 범위, 외부 Skill 상태, `products.md` 게시 현황.
- **바꾸지 않은 것:** 승격 기준, 검사 강도, 토큰, 규칙 본문, 게이트 스크립트 이름, 제품 저장소.

## Unreleased (RPL-148): AI_START_HERE에 공통 React UI·Theme 사용 안내를 더하고 react-product-foundation의 오래된 설명을 바로잡음 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** AI가 `@ranikun-labs/react-ui`와 Theme 파일의 존재를 이 문서에서 알 수 없었고, react-product-foundation을 "공통 컴포넌트"로 읽을 수 있었다.
- **바꾼 것:** §6a "공통 UI와 Theme 사용"을 추가하고 §5의 react-product-foundation 설명을 Starter로 고쳤다.
- **바꾸지 않은 것:** 토큰, 규칙, Theme, 패키지 코드와 버전, 제품 계약 SHA.

## Unreleased (RPL-519): 출처를 확인하지 못한 인라인 SVG 아이콘을 Lucide(ISC)로 교체하고 비공개 캔버스 파일 ID를 현재 파일에서 제거 (patch 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** 저장소를 공개하려면 포함된 아이콘의 출처와 라이선스가 설명돼야 하는데, 시안의 인라인 SVG는 출처를 확인하지 못했다.
- **조사 결과(2026-12-15):** 최초 커밋 `4d6e1bf`부터 `preview/screens/_build.py`의 문자열로 들어 있었고 커밋 메시지·주석·`handoff/`·`prompts/`·`verification/` 어디에도 출처 기록이 없다. Lucide 0.468.0, Tabler 3.26.0, Heroicons 2.2.0, Feather 4.29.2, Material Design Icons 0.14.13의 아이콘 path와 비교했다. 체크·탭 4종·휴지통·정보는 어느 세트와도 같지 않았다. 셰브런 2종과 더하기는 Tabler와 기하가 같으나, 두 선분 또는 십자 같은 단순 도형이라 출처 증거로 쓰지 않았다. 출처는 확정하지 못해 UNKNOWN으로 두고 교체했다.
- **바꾼 것:** 기능 아이콘 4종, 탭 아이콘 4종, 후보 시안·규칙 미리보기의 휴지통·정보 아이콘 path를 Lucide 것으로 바꿨다. `width`·`height`·선 속성은 그대로다. `verification/interaction-test.js`의 D1-c 허용 목록(`D1_FUNCTIONAL`, `D1_TAB`)을 새 path에 맞췄다. 허용 아이콘의 종류와 개수 규칙은 그대로다.
- **차트 SVG:** `fin-result-*` 화면에는 아이콘 외의 차트 SVG가 없다(체크·셰브런 표식뿐). 그래서 별도 교체 대상이 없다.
- **고지:** `THIRD_PARTY_NOTICES.md` 3절과 `licenses/Lucide-ISC-LICENSE.txt`를 추가했다.
- **캔버스 파일 ID:** 현재 파일 4개의 캔버스 주소를 "비공개 정본 참조"로 바꿨다(`handoff/APPLY_RESULT_v1.0.0.md`, `handoff/archive/SOL_REVIEW_before-rc1.md`, `prompts/sonnet-apply.md`, `verification/canvas-apply/HAIKU_CANVAS_CHECK_v1.0.0.md`). Git 이력에는 이전 값이 남아 있다. 이력은 다시 쓰지 않았다. 캔버스 버전 id(`...-8f64` 등)는 그대로다.
- **바꾸지 않은 것:** 토큰, 규칙 본문, 아이콘 종류·개수, `fin-result-*` 구조, 장식 SVG.
- **보이는 차이:** 탭 아이콘 4종과 체크 모양이 Lucide 모양으로 바뀌어 Owner 눈 확인이 필요하다. 달력·사람 아이콘은 기존보다 24 격자를 더 채운다(달력 16x15 → 18x18).

## Unreleased: AI_START_HERE의 Carelog 반경 서술을 2026-11-24 승인 값(카드 16, 컨트롤 10)과 맞춤 (patch 후보, 버전 표기는 릴리스 때)

- **정합화:** `AI_START_HERE.md` §3 충돌 우선순위 2번의 Carelog LOCK 반경을 16/10으로 고치고, 원래 12/8이 승인으로 바뀐 이력을 남겼어. 토큰 값·LOCK의 다른 항목은 그대로야.

## Unreleased (RPL-498): Dark 모드에서 홈 빈 화면 장식의 시트들이 구분되도록 장식 전용 색을 따로 둠 (minor 후보, 버전 표기는 릴리스 때)

- **해결할 문제:** 제품이 장식 시트 색을 컨트롤·테두리 토큰(`line.border`, `surface.control`)에 별칭으로 걸어 둬서, Dark에서 시트끼리 같은 색으로 보이는 일이 생겼어. 장식 색이 컨트롤 값에 묶여 있으면 어느 쪽을 고쳐도 다른 쪽이 깨져.
- **추가(토큰 4개):** `color.decor.sheet.back`·`mid`·`front`(semantic light·dark 각 3개)와 primitive `palette.gray-dark.350`(`#48505a`). CSS는 `--color-decor-sheet-back|mid|front`.
- **값(측정 WCAG 상대 휘도비):** Dark 뒤 `#2a2f35` · 중간 `#3a4048` · 앞 `#48505a`, 인접 1.289(뒤-중간)·1.281(중간-앞), 카드(`#1a1d21`) 대비 1.254·1.616·2.070. Light 뒤 `#d1d6db` · 중간 `#f2f4f6` · 앞 `#e9ecef`는 기존 시각 그대로이고 인접 1.327·1.076(Light는 1.15 목표 아님).
- **바꾸지 않은 것:** 기존 토큰 값·이름(`line.border`, `surface.control` 포함), SVG `decor-home-empty-stack.svg`, `verification/decoration-assets.json` 지문(SVG가 쓰는 `--color-line-border|surface-inset|surface-control` 변수 이름이 그대로라 제품이 래퍼 별칭만 바꾸면 돼).
- **검증:** `verification/tokens-baseline.json`에 `v1_0_0_strip`을 넣고, 제외 가능 경로는 `check.py` 코드 상수(`motion`, `palette.gray-dark.350`, `color.decor.sheet.*`)로 고정해 v1.0.0 값 지문과 같은지 `check.py`가 계속 대조해. 기존 토큰 값이 바뀌면 FAIL.
- **규칙:** `docs/rules/decoration.md` §3에 "장식 시트는 decor 토큰만 쓴다"를 더했어.

## v1.1.8 (2026-12-08): 빈 화면·온보딩·제품 소개·프로모션에만 장식 그래픽을 기준과 함께 허용해, 업무 화면은 차분하게 유지 (patch)

- **성격:** 규칙 문서와 QA 항목 추가. 토큰 값·이름, 시안(`preview/screens`), 검사 코드(`verification/*`)는 v1.1.7과 같아(patch). `docs/02`는 바꾸지 않았어.
- **새 정식 규칙(Owner 병합 승인으로 정식):** `docs/rules/decoration.md`. 허용 화면, 보조 안내와의 관계(`docs/02` §8 "보조 안내" 금지는 그대로), 최소 그래픽 스타일(토큰만, 선 두께 토큰 없음), 에셋 명세 다섯 항목, 정보·장식 이미지 마크업, 제품별 slot 이름 다섯 축, Finance 손실 프레이밍 정본 링크를 담았어. 토스 유래 후보는 비규범 절에만 두었고 원문은 확보하지 못했어(UNKNOWN).
- **`docs/04` §1:** "장식 아이콘 금지"·"브랜드색 장식 금지" 옆에 지정 화면 예외 문장을 한 문장씩 더했어.
- **`docs/06`:** D3(지정 화면 밖 장식 0, 사람 판정)과 D4(장식·정보 이미지 대체 텍스트 마크업, 사람 판정)를 더했어. 항목 수 42 → 44. 기존 행은 그대로야.
- **알려진 한계:** `docs/06` D1-c는 허용 밖 아이콘 모양을 FAIL로 본다. 지정 화면에 장식 그래픽을 실제로 넣기 전에 D1-c 허용 목록 변경이 따로 필요해(후속, 이번 PR에서 검사 코드는 안 바꿨어).
- **무결성:** `VERSION`·`AI_START_HERE.md`·`README.md`·`products.md` 버전 표기를 v1.1.8로 맞췄어. `products.md`는 v1.1.6에 남아 있던 표기를 고쳤어. `MANIFEST.sha256`을 다시 만들었고 대상 파일이 229에서 230(`decoration.md`)으로 늘었어.

## v1.1.7 (2026-12-08): 장식 규칙 D1 중 기계로 셀 수 있는 부분을 자동 검사로 바꿔 사람이 놓치는 카드 그림자·테두리·아이콘을 막음 (patch)

- **성격:** 검사 스크립트(`verification/interaction-test.js`, `verification/fault-inject.sh`)·QA 표기(`docs/06` D1)·결과 문서만 바뀌었어. 토큰 값·이름, 시안, 규칙 본문, 제품 LOCK은 v1.1.6과 같아(patch).
- **자동 검사(D1, 렌더된 `preview/screens/*.html` 전부):** D1-a 카드(`.card`, `inset` 제외) computed box-shadow = none, D1-b 같은 카드 테두리 폭 4변 0px(문서화된 테두리 예외 없음), D1-c 렌더된 svg 아이콘이 기능 4종(뒤로·셰브런·체크·더하기) 또는 `nav.tabbar` 안의 탭 아이콘 4종 모양인지. 허용 목록 밖 모양은 FAIL하고 화면과 대상을 적어.
- **사람 판정:** 아이콘이 의미를 전하는지 순수 장식인지, 카드 테두리가 기능상 꼭 필요한지. `docs/06` D1 행에 자동/사람 구분을 적었고 항목 수는 42로 같아.
- **경고 아이콘:** 현재 화면에 없고 마크업 규칙도 없어서 허용 목록에 넣지 않았어. 쓰려면 사람이 맥락을 확인한 뒤 허용 목록에 모양을 더해야 해(자동 검사는 화면 README 예외로 풀리지 않아).
- **FAIL→PASS 근거:** `verification/fault-inject.sh`에 케이스 11(카드 그림자 추가, D1-a FAIL), 12(카드 1px 테두리 추가, D1-b FAIL), 13(목록에 없는 장식 원형 아이콘 추가, D1-c FAIL)을 더했어. 수정 없는 복사본(케이스 7)은 PASS. 결과는 `verification/fault-injection.md` 13/13.
- **검증 하네스 수정:** 케이스 복사본이 `images/`를 빼고 만들어져서, 넓은 화면 1440 증거 검사(`965d947`에서 추가)가 수정 없는 복사본까지 FAIL하던 문제를 고쳤어. 복사본에서 `images/`를 빼지 않도록 바꿨어. 검사 기준은 그대로야.
- **무결성:** `VERSION`·`AI_START_HERE.md`·`README.md` 버전 표기를 v1.1.7로 바꾸고 `MANIFEST.sha256`을 다시 만들었어. 대상 파일 수는 229로 같고 새 파일은 없어.
- **알려진 한계:** D1-c는 아이콘 모양(SVG 기하)으로 식별해. 같은 모양을 다른 뜻으로 쓰면 구분하지 못하고, 모양을 조금만 바꿔도 FAIL해(보수적). 카드 그림자는 `box-shadow`만 본다(`filter: drop-shadow` 등은 보지 않음). 후보 화면(`preview/candidates/`)은 게이트 대상이 아니라 검사하지 않아. `products.md`의 제품 적용 현황은 v1.1.6 기준 그대로 둬(제품 저장소 재확인은 범위 밖).

## v1.1.6 (2026-12-08): 규칙 등급과 아이콘·문서 표기를 맞춰 AI와 사람이 같은 기준을 읽게 (patch)

- **성격:** 문서·검증 주석·표기만 바뀌었어. 토큰 값·이름, 시안, 제품 LOCK은 v1.1.5와 같아(patch).
- **규칙 등급:** `docs/rules/README.md` 표에 등급(강제성: 필수·권장·자유, 비규범)과 검증 방법(자동·수동·혼합) 열을 나눠 넣었어. 7개 정식 규칙은 모두 필수야. 사람 판정 항목이 있어도 등급은 낮추지 않았어. 등급은 검수 심각도(BLOCKER·MAJOR·MINOR·NOTE)와 다른 축이야.
- **아이콘 표기:** `docs/06` D1을 `docs/04` §1 5번과 맞췄어. "허용 5종"이라는 서술을 없앴어(기능 아이콘 4종과 탭 내비게이션 아이콘, 위험·오류 경고 아이콘 예외).
- **X10 예약 메모:** `docs/06` 표 아래에 X10을 정보/장식 이미지 대체 텍스트 검사용으로 예약한다는 한 줄을 넣었어(RPL-232). 행과 항목 수(42)는 그대로야.
- **검증 주석:** `verification/interaction-test.js` N1 주석의 "6px"을 "0px"로 고쳤어. v1.1.4 한계 정정과 같은 측정 시점 착오 설명이야. 검사 로직은 바뀌지 않았어.
- **제품 적용 현황:** `products.md`를 v1.1.6 기준으로 바꾸고, Finance·Carelog `origin/dev` 머리 주석과 HEAD를 2026-12-08에 읽기 전용으로 다시 확인했어. 두 머리 주석은 모두 v1.0.0이고, 토큰 값 대조는 NOT_RUN이야. 제품 저장소는 건드리지 않았어.
- **무결성:** `README.md`의 MANIFEST 파일 수를 226에서 실제 229로, 원본 수 216을 215로 고쳤어. `AI_START_HERE.md`는 버전 표기만 바꿨어. `MANIFEST.sha256`을 다시 만들었고 대상 파일 목록은 같아.

## v1.1.5 (2026-12-08): 떠 있는 알림 자동 검사를 엄격하게 (patch)

- **성격:** 검사 스크립트(`verification/interaction-test.js`)·문서 표기만 바뀌었어. 시안(`float-notice-preview.html`)·토큰 값·이름은 v1.1.4와 같아(patch).
- **N1 간격:** 알림 아래 끝과 하단 메뉴 위 끝 간격을 `space-8`(8px, `motion.md` §1.6) ±1px로 검사해. 이전에는 "알림이 메뉴 위에 있음"만 확인했어.
- **측정 시점 수정:** 등장 움직임(200ms) 중에 재면 알림이 8px 아래로 밀려 있어 간격이 0px로 읽혔어. 검사는 움직임이 끝난 뒤 재도록 바꿨어. 정지 상태 간격은 8px이라 시안은 고치지 않았어.
- **N2 표식:** `[비규범 시안] v1.1 떠 있는 알림` 주석이나 규칙 블록이 없으면 FAIL해. 전에는 빈 블록을 "리터럴 0개"로 통과시킬 수 있었어.
- **FAIL→PASS 근거:** (1) 움직임 중 측정(수정 전 방식)으로 같은 시안을 재면 N1 간격 0px로 FAIL, 수정 뒤 8px로 PASS. (2) 표식을 지운 사본에서 N2 표식·블록 검사 2개가 FAIL.
- **v1.1.4 알려진 한계 정정:** 간격 0px는 실제 결함이 아니라 측정 시점 착오였어. v1.1.4 항목의 "알려진 한계"는 이 버전에서 닫혔어.
- **무결성:** `AI_START_HERE.md`·`VERSION`·`CHANGELOG.md`와 `MANIFEST.sha256`을 다시 만들었어. 파일 수 변화 없음.

## v1.1.4 (2026-12-08): 떠 있는 알림 시안에 움직임을 넣고 N1~N3를 시안 기준 자동 검사로 (patch)

- **성격:** 시안(`docs/rules/assets/float-notice-preview.html`)·검사·문서만 바뀌었어. 토큰 값·이름은 v1.1.3과 같아(patch).
- **시안 움직임:** 등장 200ms `ease-out`(8px 올라오며 투명도), 퇴장 120ms `ease-in`. 감소 모드(`prefers-reduced-motion: reduce`)는 이동 없이 투명도만 120ms. 시간은 `--motion-duration-*` 토큰을 쓰고, 없으면 같은 값을 기본값으로 둬. 정적 모습(위치·모양·문구)은 그대로야. 퇴장 재생은 `?notice=hide` 쿼리로 볼 수 있어(시안 확인용).
- **자동 검사(`verification/interaction-test.js`, `N1-N3`):** N1 알림 표시 전후 본문 `top` 동일·클릭 통과·하단 메뉴 위, N2 알림 규칙의 색·그림자 리터럴 0과 라이트·다크 글자 대비 4.5:1 이상, N3 등장·퇴장 시간·이징과 감소 모드 이동 0을 확인해. FAIL→PASS: 시안의 등장 시간을 300ms로, 글자색을 밝게 바꾼 사본에서 새 검사 3개가 FAIL이었고 원본은 PASS였어.
- **QA 체크리스트(`docs/06`) N1~N3:** 자동(시안) + 사람(제품 근거) 표기로 바꿨어. 이 세 항목은 시안 기준 게이트에 들어가 FAIL이면 게이트가 FAIL이 돼. 제품 적용은 여전히 사람 판정이야.
- **알려진 한계:** 시안의 알림 아래 끝과 하단 메뉴 위 간격은 측정상 0px야. `docs/rules/motion.md` §1.7 설명의 8px과 달라. 정적 모습을 바꾸지 않는 조건이라 이번에는 고치지 않았어(후속 확인).
- **무결성:** `MANIFEST.sha256` 해시 갱신, 대상 파일 수 변화 없음(새 파일 없음).

## v1.1.3 (2026-12-08): 넓은 화면 증거와 떠 있는 알림 QA 추가 (patch)

- **성격:** 문서·검증·캡처만 바뀌었어. 토큰 값·이름은 v1.1.2와 같아(patch).
- **넓은 화면 증거(`docs/rules/responsive-layout.md` R5):** 규칙은 375·1440 확인 그대로 두고, 게이트 증거 폭을 1360에서 1440으로 맞췄어. 데스크톱 참조 시안 2개를 1440 폭으로 캡처해 `images/screens/check-1440.json`과 PNG 2개를 추가했고, `verification/check.py`가 가로 넘침·대비·에러 0을 확인해(없거나 어기면 FAIL). Owner 결정: "규칙은 1440 유지, 게이트에 1440 추가". 기존 1360 증거는 그대로 둬.
- **QA 체크리스트(`docs/06-qa-checklist.md`) 39→42:** 떠 있는 알림 N1(본문을 밀지 않음·클릭 통과), N2(토큰만 사용·글자 대비 4.5:1 이상), N3(움직임 시간·이징·감소 모드)을 추가했어. 세 항목은 사람 판정·제품 근거 항목이라 자동 판정 필수 항목이 아니야(자동 필수로 두면 게이트 미구현으로 전체 FAIL).
- **요일 오류:** 2026년 달력과 안 맞던 요일을 고쳤어. `docs/04-guidelines.md` §3 예시 11월 25일 (화)→(수), `docs/rules/assets/float-notice-preview.html`의 11월 25일 (화)→(수), 11월 22일 (토)→(일), 11월 28일 (금)→(토), 12월 2일 (화)→(수).
- **무결성:** `MANIFEST.sha256` 해시 갱신, 대상 파일 226→229(새 캡처 파일 3개 추가, 삭제 0).

## v1.1.2 (2026-12-08): 규칙 문서 상태와 시안 요일을 실제와 맞춤 (patch)

- **성격:** 문서·시안만 바뀌었어. 토큰 값·이름은 v1.1.1과 같아(patch).
- **움직임 상태(`docs/rules/motion.md`):** Carelog 감소 모드 fade의 "미충족"(RPL-367 후속) 문장을 실제 코드 기준 "충족"으로 바꿨어. 패널·확인창 감소 모드 fade와 저장 알림 감소 모드 등장이 120ms로 바뀌었어(carelog-fe dev `3c052d6`, 코드·단위 테스트 기준). 런타임 실측은 아직 NOT_RUN이야. 규칙 값은 그대로야.
- **시안 요일(`preview/screens/`):** 2026년 달력과 안 맞던 요일 5종을 고쳤어. 11월 25일 (화)→(수), 11월 22일 (토)→(일), 11월 28일 (금)→(토), 12월 2일 (화)→(수), 2026년 11월 24일 (월)→(화). 시안 15개 파일과 생성기 사본 `_build.py`에 28곳을 직접 고쳤고, 요일 글자 외 변경은 없어. 생성기는 다시 돌리지 않았어.
- **남은 것(후속):** `docs/04-guidelines.md` §3 예시의 `11월 25일 (화)`와 `docs/rules/assets/float-notice-preview.html`의 같은 요일 오류는 이번 범위 밖이라 그대로 뒀어.
- **무결성:** `MANIFEST.sha256` 해시만 갱신. 대상 226개 목록은 그대로야.

## v1.1.1 (2026-12-08): 날짜 표기 정리와 검증 강화 (patch)

- **성격:** 문서·검증·시안만 바뀌었어. 토큰 값·이름은 v1.1.0과 같아(patch).
- **검증 강화:** `verification/check.py`가 `tokens/foundation.tokens.json`의 `motion` 그룹을 뺀 값 지문을 `tokens-baseline.json`의 `v1_0_0_value_fingerprint`와 대조해. v1.1.0 sha·지문을 같이 고쳐도 기존 토큰 값 변경을 잡아(실패 주입으로 확인).
- **시안 날짜 표기:** `preview/screens/`(규범 시안)의 옛 날짜 문자열을 `docs/rules/date-display.md` 형식으로 바꿨어. `2026.09.30`·`2026-09-30` → `2026. 09. 30.`, `2026-11-24 14:05` → `2026. 11. 24. 14:05`, 시각만 있던 `11월 10일 14:10` → `11월 10일 (화) 14:10`(요일은 2026년 기준 계산). 생성기 사본 `preview/screens/_build.py`도 같이 바꿨어.
- **문서:** `docs/04` §3의 "섞여 있어" 문장을 이력으로 고쳤어(새 규칙 없음).
- **무결성:** `MANIFEST.sha256` 해시만 갱신. 대상 파일 목록은 226개 그대로.

## v1.1.0 (2026-12-08): v1.1 규칙 층 연결과 움직임 시간 토큰

- **근거:** Owner 2026-12-07 "v1.1.0 일괄" 결정, 2026-12-08 진행 지시(Jira RPL-391, 상위 RPL-148). 병합 전 Design Engineering Main 독립 검수.
- **규칙 7개(`docs/rules/`):** 저장 결과와 다음 행동, 움직임 최소 규칙과 체감 기준선, 화면 요소 전환(`motion.md` §1.9)·화면 이동(§1.10), 반응형 레이아웃(R1~R5), UX 문구, 날짜 표기(기본형·정밀형), 넓은 화면 두 칸 동작(W3~W7). 목록·승격 기록은 `docs/rules/README.md`, 변경 기록은 `docs/rules/CHANGELOG.md`. 각 문서의 "다음 단계 계획" 절은 비규범이야.
- **토큰 3개 추가(minor):** `motion.duration.short` 120ms, `motion.duration.medium` 200ms, `motion.duration.long` 280ms(`$type: duration`, 상한). 이징은 키워드 유지. 기존 토큰 값·이름은 v1.0.0과 같아(motion 그룹을 뺀 값 지문 일치). 문구는 최상위 버전 설명과 `shadow.overlay-light`(떠 있는 알림 추가)만 바뀌었어. 기준선 `verification/tokens-baseline.json`·`.md`.
- **연결:**
  - `AI_START_HERE.md`: §2 읽는 순서 3번에 `docs/rules/`, §3 우선순위 `docs/02` > `docs/rules/` > `docs/05` > `docs/04` > `docs/06`, §6 새 화면 절차.
  - `docs/04`: §3 날짜 행을 기본형·정밀형으로 갱신(정본 `date-display.md`), §4에 R1~R5·W3~W7 요약과 링크, §5 폭 1024.
  - `docs/02`: §4 오버레이 행에 떠 있는 알림, §1·§3·§5에 `motion` 분류와 `motion.md` 링크.
- **검증:** `preview/tokens.css`에 `--motion-duration-*`, `check.py`가 `ms` 값을 대조(조합당 토큰 해석 157 → 160, CSS 대조 79 → 82, `verification/token-compare.md` 갱신). `MANIFEST.sha256`에 `docs/rules/` 11개 파일 추가(215 → 226).
- **v1.1.x 후속:** `docs/06` QA N1~N3(떠 있는 알림·움직임), `preview/screens/` 규범 시안의 날짜 문자열을 새 형식으로, 게시본(캔버스) 반영, 제품 코드의 시간 상수를 토큰으로 옮기기(각 제품).

## v1.0.0 (2026-11-24): 확정

- **확정 근거:** Fable Delta Review PASS(필수 결함 0)와 Owner 승인. Sol Delta Review는 Owner 결정으로 생략했어.
- **토큰:** 값은 rc1·rc2와 같아. `$description`의 상태 문구만 DRAFT에서 v1.0.0으로 바꿨어. 11개 파일의 바이트 sha는 바뀌었어(`verification/tokens-baseline.md`).
- **검증:** 토큰 동일성 기준을 고정 파일 `verification/tokens-baseline.json`으로 옮겼어. 바이트 sha와 값 지문을 함께 봐. 실패 주입 케이스 10(토큰 값 변경)을 추가해 10/10.
- **문서:**
  - 상태 줄을 v1.0.0으로 바꿨어.
  - Fable Delta N2 오탈자 4건을 고쳤어.
  - N1은 후속 FN-12로 등록했어.
- **게시본:** Design System 캔버스에 적용했어(v1.1 `1795500023-8f64` → v1.0.0 `1795520200-aa00`). 테마 6개, 컴포넌트 15, 패턴 13, 화면 카드 17. v1.1 화면 카드와 Badge는 `archived/`로 옮겼어. Haiku 게시본 재검증 PASS. 적용 기록은 `handoff/APPLY_RESULT_v1.0.0.md`에 있어.

## v1.0.0-rc2 (2026-11-24): rc1 검수 Closure

- **입력:** Fable(CHANGES_REQUIRED, M1~M3)과 Sol(CHANGES_REQUIRED, MAJOR 4 / MINOR 2)의 독립 검수.
- **버튼:**
  - 전역 리셋을 우선순위 0(`:where`)으로 낮춰 컴포넌트 타이포가 실제로 적용되게 했어.
  - Small은 시각 36에 투명 확장을 더해 조작 영역 44가 되게 했어.
  - Small·Text·Chip의 최소 너비를 44로 맞췄어.
  - 칩이 줄 안에서 줄어들지 않게 했어(`flex-shrink:0`).
- **Finance:**
  - 정본 용어로 맞췄어: "학습 노트", "판단 기록 남기기", "학습 노트로 남기기".
  - 판단 기록과 학습 노트를 나눴고, Decision Context는 판단 기록에만 둬.
  - Guest 인증 복귀 명세를 새로 썼어(서버 초안 인증 실패와 분리).
- **Carelog:**
  - 상태별 시간 수정 규칙을 정했어.
  - Responsive는 기본 권고로 두고, 제품 Host·LOCK이 우선해.
  - Teal·Compact·16/10은 미래 마이그레이션 후보로 표기했어.
- **검증:**
  - `run-gate.sh`를 만들었어. 결과 5종 PASS/FAIL/ERROR/NOT_RUN/MISSING을 구분하고, exit 코드는 0·1·2·3이야.
  - 새 검사를 넣었어: computed style(X8), 조작 영역·겹침(X3b), 글자 잘림(X9), style 속성 리터럴 검사.
  - `fault-inject.sh`로 실패 주입 9건을 돌려.
  - 모든 경로는 상대 경로야.
- **화면 구분:**
  - 데스크톱 2개는 "비규범 참고 시안"으로 표기했어.
  - 검수 주석은 `.anno`로 UI 문구와 분리했어.
- **문서:**
  - `AI_START_HERE.md`를 새로 만들었어.
  - 캔버스 v1.1 컴포넌트 문서를 비규범 참고로 동봉했어(`reference/canvas-v1.1/`).
  - 후속 목록 `docs/10`을 만들었어.
  - 문서와 화면 사이의 모순을 정리했어.
- **토큰:** rc1과 바이트까지 같아.

## v1.0.0-rc1 (2026-11-24): Delta Closure 고정

- vNext-2 후보 C, B·C 표현 강도 통합, Delta Closure(사실 선택 칩, status.neutral, 복기 0건 등)를 고정했어.
- DTCG 2025.10 토큰 11개 파일, 화면 23개, QA 36항목.
