# Delta 재검수 R1 결과

결론: **READY_FOR_OWNER**. 이전 지적(1440 출처 줄 말줄임)은 닫혔다. 새 지적은 BLOCKER·MAJOR 없음, MINOR 1건(375 고지 문구 줄바꿈)은 알려진 한계로 기록한다.

- 검수 대상: `<local>`, sha256 `be06aedd105c53033d272dc913f26e7c25d774292a7bf1b051e47a3ef688f762` (일치 확인)
- 기준: `<local>`, sha256 `49c4e6c1ed6aa2681a1b5d319c9cb519f3f046a615c0488a74744738c81c5e5d` (일치 확인)
- 범위: `diff -u` 결과 변경은 3곳뿐이다. `.claim .src` white-space normal, `.asof` nowrap, 검토 시작 도움말 문장 1개, 결과 머리 고지 1줄. 범위 이탈 없음.

## 항목별 판정

| # | 항목 | 판정 | 근거 |
|---|------|------|------|
| 1 | 1280·1440 Light/Dark 출처·기준일 끝까지 표시 | PASS | 사실 행 4개 × 4조합 모두 `기준일 2026.09.30`으로 끝남, `…` 없음, scrollWidth=clientWidth(예: 1440 278=278), scrollHeight=clientHeight(37=37), 2줄. `.asof` 요소 rect는 같은 줄(top 동일)에 있음. 캡처 4장 저장, 1440 light 육안 확인 완료 |
| 2 | 320·375 모바일 줄바꿈·가로 넘침 | PASS(MINOR 1건) | documentElement scrollWidth=clientWidth(320·375, light·dark 모두). 출처 줄 2줄 정상. 표 넘침은 `.tblwrap`(overflow:auto) 내부라 페이지 가로 스크롤 아님. 고지 문구 375에서 "같 / 은"으로 음절 단위 분리(MINOR, 아래 지적) |
| 3 | 근거·토글·담기 회귀 | PASS | 토글 aria-expanded true→false→true. 375: 근거 ① 클릭→시트 표시→Esc 닫힘→포커스가 근거 ① 버튼으로 복귀. 1440: 인라인 패널 열림→Esc 닫힘→포커스 복귀. 담기 0/4→1/4, 기록 항목 0→1, 체크 상태 true |
| 4 | 고정 예시와 실제 분석 혼동 | PASS | 질문 "삼성전자 배당 괜찮아?" 입력 → h1은 입력 질문, 바로 아래 고지 "시연용 고정 예시예요. 입력한 질문을 실제로 분석하지 않고 같은 합성 결과를 보여줘요." 고지는 375(top 252, bottom 293, vh 812)·1440(top 244, bottom 264, vh 900) 모두 첫 화면 안. 해요체, 매수·매도·추천 표현 없음 |

## 지적

- **MINOR-1 (375 고지 줄바꿈)**: 375에서 "…분석하지 않고 같 / 은 합성 결과를 보여줘요."로 한 단어가 두 줄에 걸린다. 어색한 줄바꿈이다. 제안: 고지 `p.cap`에 `word-break: keep-all`(또는 `text-wrap: balance`)을 적용한다. 병합 차단 기준(BLOCKER·MAJOR) 밖이므로 알려진 한계로 기록 가능.
- **NOTE-1 (고지 강조)**: 고지는 보조 텍스트 크기(12~13px급)·회색이다. 첫 화면에 보이는 것은 확인했지만, 고정 예시임을 더 강하게 알리려면 강조를 올리는 것을 검토할 수 있다. 현재 판정에는 영향 없음.

## 범위 밖 관찰 (변경과 무관)

- 표 `.tblwrap`는 가로 스크롤 컨테이너다. 320·375에서 표 셀이 뷰포트를 넘는다(TH right 497 등). 페이지 전체 넘침은 아니다.

## NOT_RUN

- 320 light·dark, 375 dark, 1280 light·dark 육안 캡처 확인은 하지 않았다. 수치 측정만 했다. 1280 light·dark와 1440 dark 캡처 파일은 저장되어 있다.
- 대비비(contrast)와 키보드 Tab 순서, sticky 바 가림 재측정은 이번 Delta 범위 밖이라 하지 않았다. 이전 selfcheck 결과를 그대로 가정하지 않았다.
- 고지 문구의 가독성(사용자 인지) 판단은 측정과 육안 확인에 근거한 것이며, 실사용자 테스트는 아니다.

## 산출물

- 캡처: `<local>`, `result-1440-light.png`, `result-1280-dark.png`, `result-1440-dark.png`, `result-375-light.png`, `result-375-light-fold.png`
- 측정 JSON: `<local>`
- 스크립트: `<local>`, `d1-c4.js`(고지 재측정), `d1-dbg.js`(디버그용, 삭제 가능). cap.js와 finance-dir-r1 원본은 수정하지 않았다.
