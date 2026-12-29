# Dev AI 앱 아이콘 제출용 파일 (B2 후보)

**상태: 시안, Owner 확인 전.** 새 개념을 만들지 않았다. 이전 B안 가운데 B2 "완성되는 마름모"의 형태를 그대로 쓰고, 제출용 바탕만 정사각형으로 고쳤다. 정식 브랜드 아님. 최종 형태와 제출 여부는 Owner가 정한다.

비교 화면: [compare.html](compare.html), [compare.png](compare.png) (2배 해상도)

## 공식 규격 조사 (2026-12-29 확인)

| 항목 | 확인 결과 | 출처 (원문 한 구절) |
|---|---|---|
| 형식 | PNG, JPEG, WebP, SVG 허용 | OpenAI: [Submit apps / plugin deploy](https://developers.openai.com/apps-sdk/deploy/submission) "Supported image formats are PNG, JPEG, WebP, and SVG, at most 5 MiB each." |
| 크기 | 정사각형, 최소 48×48px. 래스터는 한 변 최대 4096px. SVG는 정사각 viewBox 최소 48 | 같은 페이지 "Icons and logos must be square and at least 48 by 48 pixels." |
| 라이트·다크 | 다크 변형은 선택 사항 | 같은 페이지 "Dark variants are optional." (`logo`, `logoDark` 필드) |
| 바탕·모서리·파비콘·상표 | 원문에 없음 (원문 확인) | 같은 페이지에 해당 문장 없음 |
| Anthropic 커넥터 | 아이콘이 필수 자료라는 것만 확인. 형식·크기·바탕·모서리·다크 변형 **UNKNOWN** (원문 확인, 해당 내용 없음) | [Submit a connector](https://claude.com/docs/connectors/building/submission.md): "Before you open it, have these ready: … Your connector's icon." / [Manage your listing](https://claude.com/docs/connectors/building/managing-your-listing.md): 아이콘 수정 가능, 규격 문장 없음 |
| 디렉터리 정책 | 등록 약관 준수 필요. 로고 상표 규칙 문장은 확인 못 함 | Anthropic: [Publish to the directory](https://claude.com/docs/directory/publish.md) "All servers in the directory must comply with" 약관 링크 |
| OpenAI 디자인 가이드 | 앱 아이콘은 "monochromatic and outlined" 계열을 권장하는 문장이 있으나 제출 규격은 아님. 파트너 로고가 바탕과 글자색을 덮으면 안 된다고 함 | [Design guidelines](https://developers.openai.com/apps-sdk/concepts/design-guidelines) |

조사 날짜: 2026-12-29. 검색 요약만 본 항목은 없다. 위 항목은 모두 원문을 열어 확인했다.

## 제출 파일 (이 폴더)

| 파일 | 용도 | 근거 |
|---|---|---|
| `b2-light.svg` | 라이트 바탕 기본 아이콘. 정사각 꽉 찬 녹색 바탕 | 제출 규격(정사각, 48px 이상) |
| `b2-dark.svg` | 다크용. 같은 형태, 바탕만 기존 명암 중 어두운 쪽 `#1b3a2e` | OpenAI는 다크 선택. 기존 팔레트 안의 색 |
| `b2-small-light.svg` | 16px 작은 크기 원본 | 기존 `b2-small.svg`와 같은 틈 보정 |
| `b2-mono-black.svg`, `b2-mono-white.svg` | 단색. 흰색은 어두운 바탕에서만 | 기존 원본 그대로 |
| `png/b2-light-{1024,512,256,128,64,48,32,16}.png` | 정사각 PNG, 8개 크기 | 16·32는 기존 작은 원본 사용. 48 미만은 OpenAI 최소 규격 미달이라 제출 대상이 아님 |
| `compare.html`, `compare.png` | 목록 카드·대화창·라이트/다크·원형 잘림·16px 확대 비교 | 중립 틀, 다른 회사 화면 없음 |

## 바꾼 것

- 바탕 타일의 모서리 반경을 112·116에서 **0**으로 바꿨다. 도형 좌표와 틈은 그대로다.
- 이유: 두 공식 문서 모두 모서리 깎기 규칙을 밝히지 않았다. 정사각 꽉 찬 바탕은 어느 쪽 마스크에도 같은 결과를 낸다. 투명 모서리는 규격 밖 처리로 흰 테두리가 생길 수 있다.
- 다크 파일은 색만 바꿨다.

## 제출 전 판단 (Owner 확인 필요)

- **모서리를 둥글게 깎은 채 낼지**: **UNKNOWN**. 공식 문서에 없다. 지금은 정사각으로 낸다. 실제 등록 화면에서 미리 보기로 확인한다.
- 16px 확대에서 흰 덩어리와 라임 덩어리의 틈이 흐리다. 작은 크기는 형태 판단이 약하다. 이는 기존 B2 `small` 원본의 한계다.
- 비교 화면의 다크 카드 설명 글씨는 대비가 낮다. 시안 확인용 화면이라 제출 파일에는 영향 없다.

## 하지 않은 것 (NOT_RUN / UNKNOWN)

- 유사 상표와 기존 심벌 조사: 하지 않음 (NOT_RUN, 요청에 따라 제외)
- 실제 ChatGPT·Claude 등록 화면에서의 미리 보기 확인: NOT_RUN
- 사용자 인식 조사, 색각 이상 확인: NOT_RUN
- 제출 규격의 최종 확인: 공식 문서 페이지에 "last updated" 날짜가 없어 시점 확인은 제한적이다.

## 재생성

`build/shoot.mjs`(Playwright)로 PNG를 만든다. 원본 SVG 바탕 `rx`만 0으로 바꿨다. 기존 원본은 덮어쓰지 않았다.
