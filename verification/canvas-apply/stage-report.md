# STAGE 보고서: Ranikun Labs Design Foundation v1.0.0 캔버스 적용 (로컬 스테이지, 게시 안 함)

- 실행 모델: Sonnet 5.5 (claude-sonnet-5-5)
- STAGE: <scratch>/canvas-stage/
- 다시 만드는 법: `tools/build_all.sh` (SRC·LIVE는 읽기만) → `node tools/render_check.js` → `python3 -I tools/patch_heights.py` → 다시 `render_check.js`
- 옛 클래스 별칭 목록: **없음**

## 스테이지한 파일 (101개, CHANGED_PATHS.txt)
- docs: 9개
- Components: 30개
- Cover: 1개
- Patterns: 26개
- Screens: 34개
- tokens/bundle: 1개

이동할 파일(MOVE_ASIDE.txt, 30개): 옛 Scr 카드 14개(README + preview) 28개 + Badge 2개. archived/ 사본은 스테이지하지 않았다. design-system.json, tokens.css, manifest.json, api/ 는 스테이지하지 않았다.

## 토큰
- tokens.json: 테마 6개, 색 33개, 가족 spacing 9 / radius 6 / size 3 / shadow 1 / density-comfortable 44 / density-compact 44(60 상한 안, 가족 6개 + color + type = 8 ≤ 12), 타입 그룹 2개(역할 9개씩).
- compile_tokens.py 문법 검사 PASS(이름 정규식, 전 가족 이름 유일, 상한, usage에 DTCG 경로 + v1.0.0).
- SRC `preview/tokens.css` 대조(브라우저 computed, 변수 97개 × 6조합): 불일치 0. 전체:

```
SRC var names: 97
finance: 97 vars, mismatches 0
finance-dark: 97 vars, mismatches 0
carelog-b: 97 vars, mismatches 0
carelog-b-dark: 97 vars, mismatches 0
carelog-a: 97 vars, mismatches 0
carelog-a-dark: 97 vars, mismatches 0
TOTAL compared 582, mismatches 0
```

## 렌더 검사 (Playwright chromium.launch(), tools/render_check.js, 결과 renders/render-check.json, PNG renders/*.png)

| 검사 | 결과 |
|---|---|
| 검사한 preview.html | 46개(화면 카드 17, 폰 15) |
| JS 오류 | 0 |
| 가로 넘침 (카드 폭, 폰은 393/375/320 모두) | 0 |
| 대비 미달 (shoot.js 방식) | 0 |
| 24px 미만 대상 | 0 |
| 버튼·칩 글자 잘림 | 0 |
| 폰 화면 카드 조작 영역 44 미만 (박스 + ::after) | 0 |
| 폰 외 카드의 44 미만 조작 영역(참고) | 0 |
| Pretendard Variable 로드 | True |
| 화면 카드 본문 텍스트 = SRC 본문 텍스트 | True (17개) |
| 화면 카드 높이 차이 최대 (SRC 렌더 대비) | 0px (허용 ±40) |

- 대비 검사 예외: `aria-disabled="true"` 요소(Choice 미리보기의 비활성 칩)는 shoot.js의 `[disabled]` 예외와 같은 취지(WCAG 1.4.3 비활성 예외)로 제외했다. 이유 문장은 일반 글자라 검사에 포함된다.
- 화면 카드 구조 대조(tools/check_screens.py): 본문 마크업, 화면 고유 `<style>`(html,body 선택자만 루트로 바꿈), `<script>` 일치, 테마 id가 product/mode와 일치. 17 screens checked; problems: []

## Modal·RecordFlow 동작 검사 (tools/modal_check.js)
```
open: focus -> cancel | PASS | cancel
open: bg inert | PASS | 
Tab trap cancel->confirm->cancel->confirm | PASS | confirm,cancel,confirm,cancel
Shift+Tab wraps | PASS | confirm
ESC closes + focus returns to trigger | PASS | trigger
ESC = cancel (log says ESC) | PASS | 
bg not inert after close | PASS | 
confirm path returns focus to trigger | PASS | 결과: 숨기기 확인 (모의, 실제 변경 없음) (포커스
cancel path returns focus | PASS | 
chip off -> summary 0 | PASS | 
ctx off -> chip aria-disabled + reason shown | PASS | 
ctx on -> restored | PASS | 
```

## 계약·구조 검사 (tools/check_contract.py)
| check | result | detail |
|---|---|---|
| "학습 기록" count (all staged files) | PASS | 0 |
| "판단 기록 쓰기" count | PASS | 0 |
| "학습 노트로 남기기" present in result screens/patterns | PASS | 5 files, missing [] |
| "판단 기록 남기기" present in result screens/patterns | PASS | 5 files, missing [] |
| forbidden words in visible text of previews | PASS | [] |
| forbidden words in md (rule lists only) | PASS | listed as rules only in: README.md |
| Finance tabs = 검토·저널 only (screens with a tabbar) | PASS | ['ScrFinStartLight', 'ScrFinStartDark'] [] |
| Carelog customer order 다음 일정 → 고객 메모 → 방문 타임라인 | PASS | [] |
| bundle.css redeclares names declared by tokens.json | PASS | declared in bundle: 45; overlap [] |
| bundle.css density map names are NOT tokens (only --comfortable-*/--compact-* are) | PASS | 44 mapped; other declared: ['rail-color'] |
| bundle.css has no @font-face | PASS |  |
| no project/tokens.css, manifest.json, api/, design-system.json staged | PASS |  |
| preview.html line-1 marker + forbidden tags + no external refs | PASS | [] |
| hex literals in previews (outside screen style) | PASS | checked below |
| hex colour literals in preview.html (excluding svg) | PASS | {} |
| preview size ≤ 256 KB | PASS | max 11888 |
| README ≤ 200 KB / component README ≤ 64 KB | PASS |  |
| every component folder has README.md + preview.html | PASS | 46 folders; missing [] |
| 08-decision-log: existing text byte-for-byte prefix | PASS | 29176 bytes kept, +3719 appended |
| 08-decision-log: new entry heading | PASS |  |

