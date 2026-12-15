# 서드파티 고지 (Third-Party Notices)

이 저장소에 포함된 서드파티 자산과 그 라이선스를 적습니다.
서드파티 자산에는 `LICENSE`의 Ranikun Labs 저작권 고지(All rights reserved)가 적용되지 않습니다. 각 자산의 원 라이선스를 따릅니다.
이 파일과 `licenses/`는 v1.0.0 원본 밖에 추가한 등록용 관리 파일입니다. 원본 파일은 바꾸지 않았습니다.

## 1. Pretendard Variable (폰트)

| 항목 | 값 |
|---|---|
| 동봉 파일 | `preview/PretendardVariable.woff2` |
| SHA-256 | `9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4` |
| 버전 | 1.3.9 (폰트 name table 기록: `Version 1.309;Glyphs 3.2 (3225)`) |
| 원본 확인 | npm 패키지 `pretendard@1.3.9`의 `dist/web/variable/woff2/PretendardVariable.woff2`와 바이트가 같습니다(SHA-256 일치, 2026-11-24 확인) |
| 저작권 | Copyright (c) 2021, Kil Hyung-jin (https://github.com/orioncactus/pretendard), with Reserved Font Name Pretendard. 폰트 name table 기록은 "Copyright © 2023 Kil Hyung-jin" |
| 라이선스 | SIL Open Font License, Version 1.1 |
| 라이선스 전문 | [`licenses/Pretendard-OFL-1.1.txt`](licenses/Pretendard-OFL-1.1.txt). 공식 저장소 `orioncactus/pretendard`의 태그 `v1.3.9`에 있는 `LICENSE` 원문 그대로입니다 |
| 사용처 | `preview/tokens.css`의 `@font-face` (미리보기 렌더) |

폰트 name table에는 다음 출처도 함께 적혀 있습니다(name ID 9).
- 기본 글리프: Inter (Rasmus Andersson)
- 한글 글리프: Noto Sans CJK / Source Han Sans (Jang Soo-young, Kang Joo-yeon, Sandoll Communications)
- 가나 글리프: M PLUS 1p (Coji Morishita, UNDERFOREST DESIGN)
- 이 글리프를 결합하고 다시 디자인해 Pretendard로 만든 사람: Kil Hyung-jin

상표 고지(name ID 7): Pretendard is a trademark of Kil Hyung-jin; Inter UI and Inter is a trademark of rsms; Source is a trademark of Adobe in the United States and/or other countries.

OFL 1.1 조건 요약 (전문이 우선합니다):
- 폰트를 단독으로 판매할 수 없습니다.
- 재배포할 때는 저작권 고지와 라이선스를 함께 넣어야 합니다.
- 수정본에는 예약 글꼴 이름(Reserved Font Name) "Pretendard"를 쓸 수 없습니다.

## 2. 동봉하지 않은 실행 의존성

아래 도구는 저장소에 포함돼 있지 않습니다. 원본 스크립트가 실행할 때 불러옵니다. 라이선스는 각 배포처를 따릅니다.

| 도구 | 불러오는 파일 |
|---|---|
| Playwright (`require('playwright')`) | `images/sheet.js`, `preview/shoot.js`, `verification/interaction-test.js` |

## 3. 확인하지 못한 항목

- **인라인 SVG 아이콘** (`preview/screens/*.html`)
  - 출처: UNKNOWN. 원본 문서에 아이콘 출처 기록이 없습니다.
  - 서드파티 아이콘 세트에서 왔다면 해당 라이선스 고지를 추가해야 합니다.
