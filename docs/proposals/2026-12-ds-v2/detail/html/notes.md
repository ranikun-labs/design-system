# Dev AI C안 상세 시안 — 설계 노트 (후보 — 확정 아님)

파일: `dev-ai-detail.html` (외부 의존 0, 인라인 SVG). 소스: `src/`(build.sh로 조립), 검증: `verify/verify.js`·`png.js`, 결과: `verify/render-results.json`, PNG: `png/`.
기능: 화면 전환 8종 + 모바일/다크 모아보기, 폭 390/1280, 라이트/다크, 색 위치 주석 켬/끔. 로그인·신청·연결은 모두 "준비 중"(제출·성공 위조 없음).
팔레트(후보 — 확정 아님): Primary #216247, Deep Green #162E25, Lime #E0F4A5, Paper #FBFBF8, Ink #18221E, Muted #56635D. 파랑 미사용(Finance 현행 값 비교 화면 제외).

## 1. 화면별 설계 의도 (출처: A / B / C)
| 화면 | 의도 | A | B | C |
|---|---|---|---|---|
| 랜딩 | 제목 1줄 위계, 마커 1곳, 목록+구분선, 하단 Deep Green 밴드 | Forest Green·Deep Green+Lime 조합, 기존 문구 | 큰 제목·넉넉한 여백, 예시 3열 윗선, 기능 목록(아이콘+제목+설명) | 밝은 바탕, 녹색 제한 사용, 얇은 테두리 흐름 카드 |
| 로그인 | 중앙 한 열, 입력·행동만 | 브랜드 마크(녹색) | 간결한 중앙 정렬, 입력 폼, 구분선 링크 목록 | 상태 문구(준비 중)+아이콘 |
| AI 연결·동의 | 요청 앱 → 허용 범위 → 주지 않는 범위 순 위계, 오른쪽에 결정 패널(데스크톱)/아래 쌓기(모바일) | 기존 안내 문구 | 구분선 목록, 행동 중심 | 서버 확인 전 허용 비활성, 자리표시 배치(위조 없음) |
| 설정·관리 | 그룹 제목 + 행 목록, 같은 상태는 상단 1회 | — | 목록+구분선, 카드 없음 | 일관된 버튼/상태 |
| 컴포넌트 | Button 4×5, Input 4, Card, Badge, 팔레트, 브랜드녹색≠Success | 색 세트 | 최소 장식 | Variant·State·Focus·Disabled 일관 |
| 상태 | 로딩·오류·빈·성공·대기·안내, 아이콘+문구 | — | — | 의미 있는 아이콘 |
| Theme 비교 | 공통 마크업 1벌, CSS 변수(`--t-*`)만 교체 | — | — | 일관된 컴포넌트 |
| Before/After | 현행 재현 vs 목표 C, Status Rail 3안 | — | — | — |

## 2. 색 사용 위치 규칙 (후보)
- Primary #216247: 행동 버튼·링크·포커스 링·로고 마크. 상태를 말하지 않는다.
- Deep Green #162E25 / Lime #E0F4A5: **랜딩 브랜드 표현에만** — Lime=첫 화면 제목 마커 1곳, Deep Green 밴드와 그 위 Lime CTA 1곳. 로그인·동의·설정·상태·컴포넌트(제품 내부 기능)에는 쓰지 않는다.
- Success(예시 #0A6B3B/#E5F4EC, 다크 #7FD3A8/#15291F)는 브랜드 녹색과 다른 값. 항상 체크 아이콘+문구, 연한 면 위, 버튼 채움 금지.
- 다크: Lime은 글자색, Deep Green 밴드는 #1C3A2D 면+테두리.
- 주석 켬 모드(`anno=1`)에서 허용/금지 영역을 점선으로 표시.

## 3. 대비표 (계산값, WCAG 상대휘도)
| 모드 | 쌍 | 비율 |
|---|---|---|
| 라이트 | 흰 글자/Primary | 7.23 |
| 라이트 | Primary/Paper | 6.98 |
| 라이트 | Ink/Paper | 15.75 |
| 라이트 | Muted/Paper | 6.07 |
| 라이트 | Muted/Soft #F1F4EE | 5.67 |
| 라이트 | Deep Green/Lime 버튼 글자 | 12.16 |
| 라이트 | 흰/Deep Green | 14.47 |
| 라이트 | 밴드 보조 #C5D7CC/Deep | 9.62 |
| 라이트 | Success/연한면 | 5.81 |
| 라이트 | Warn | 6.09 |
| 라이트 | Danger | 5.75 |
| 라이트 | 입력 테두리/흰 (비텍스트 3:1) | 3.61 |
| 라이트 | 입력 테두리/Paper | 3.48 |
| 다크 | Primary/바탕 | 10.37 |
| 다크 | 버튼 글자/Primary | 9.82 |
| 다크 | Ink/바탕 | 16.35 |
| 다크 | Muted/바탕 | 8.80 |
| 다크 | Lime 글자/바탕 | 15.54 |
| 다크 | 흰/밴드 #1C3A2D | 12.41 |
| 다크 | Success | 8.61 |
| 다크 | Warn | 8.90 |
| 다크 | Danger | 7.55 |
| 다크 | 입력 테두리/바탕 | 4.15 |
| 다크 | 포커스 링/바탕 | 11.01 |

## 4. 검증 결과 (Playwright, 설치 없음, 최종 실행)
- 조합 32개 = 화면 8(랜딩·로그인·동의·설정·컴포넌트·상태·Theme 비교·Before/After) × 폭 2(390·1280) × 테마 2(라이트·다크).
- 페이지 에러 0 · 문서 가로 넘침 0 · 잘림(scrollWidth>clientWidth) 0 · 프레임 밖 요소 0.
- 터치 44px 미달 0(링크·버튼·입력·툴바 포함; Before 재현 영역 `.repro`는 터치 검사에서 제외, 텍스트 대비는 포함해 0건).
- 텍스트 대비(4.5:1, 큰 글자 3:1): 미달 0. 최소값 라이트 5.02(Theme 비교 오류 배지), 다크 5.79. 비활성 요소(60건)는 WCAG 예외라 별도 집계(미달 표시일 뿐 실패로 세지 않음).
- 비텍스트 3:1(입력·Outline 테두리, 상태 아이콘): 미달 0, 최소 3.48.
- 키보드: Tab으로 조합당 약 20~63개, 총 1008회 이동, 모든 포커스 요소에 outline 존재, 링 대비 3:1 미만 0, 양수 tabindex 0, 순서는 DOM 순서.
- 이전 미검증 재확인: 로그인 칩(390에서 폭 127, 오른쪽 끝 369<390, 높이 44, 줄바꿈 없음), 제목 nowrap(`더 명확하게.` 390에서 폭 164, 제목 2줄, 넘침 없음).
- 중간에 잡아 고친 결함: Brand 링크 높이 30→44, 툴바 36→44, 색 혼합(hover) 대비 판정 오류(파서 수정), Before 재현의 포커스 링(현행 값으로 복원).
- PNG(2x): devai-landing/login/consent/settings/components/states/mobile/dark, theme-compare, before-after + 보조 x-*.png.

## 5. 출처
- Finance: ranikun-labs/finance-harness-fe@8dd9d01 `src/styles/globals.css` (primary :79 / 다크 :151, brand-deep :51, control-h :22, input :98, radius :164-167, success :56).
- Carelog: ranikun-labs/carelog-fe@7bd2bac `src/styles/globals.css` (Teal #007974 :72, 다크 #3CB7AB :201, control-h :28, brand-deep :46, 레일 :123-126, type-body :103).
- 현행 Dev AI: omai-bplus origin/dev@53c744c `src/styles/globals.css`:21(#3182F6), `product-tokens.css`, `beta-landing.css`, `BetaLandingPage.tsx`, `LoginPage.tsx`, `BetaLayout.tsx`, `ui/button.tsx`.

## 6. NOT_RUN / 한계
- NOT_RUN: Apple SD Gothic Neo·Pretendard 실제 글꼴 렌더(이 환경은 시스템 대체 글꼴로 렌더, 줄바꿈 폭 달라질 수 있음), 실기기(iOS/Android), 스크린리더 실사용, Safari/Firefox, 실제 터치 입력, 확대 200%·글자 크기 변경.
- Hover 색은 Primary에 검정/흰색을 섞은 계산값(저장소 값 아님). Dev AI 다크 팔레트·Success·밴드 다크값은 후보 예시.
- Theme 비교의 Finance 파랑은 현행 저장소 값을 그대로 보여준 것이며 Dev AI에는 쓰지 않음. Dev AI Theme의 "brand-deep"은 역할 이름만 맞춘 값(후보).
- Before는 origin/dev 53c744c의 구조·값 재현이며 픽셀 동일 보장은 아님(일부 섹션 생략: 이용 방법·고객 지원). 현행 랜딩은 다크 미지원이라 다크에서도 라이트로 표시.
- Status Rail은 "제품 계약 변경 후보"일 뿐 폐기 주장 아님. 결정은 Carelog Owner.
- 모바일 상단 메뉴(사용 가이드 등)는 390에서 숨김 — 대체 메뉴 미설계.
- 실제 SettingsPage 구성은 읽지 않음(UNKNOWN).
