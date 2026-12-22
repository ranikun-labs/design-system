# Content System 보강 — 요약 (설계 보강, 구현·병합·게시 아님)
> 상세 설계(제안, 정본 아님): `design/content-design-system.md` — 8개 영역 절차, 공통 구조 8개, 패턴 규칙, Design Skill 절차, 내부·외부 경계, 로드맵, Owner 결정.
> 연구 산출물(요약 근거, 수정 없이 반입): `research/` — ranikun-gap·sources·workflows 3종.
> 대표 화면 3곳 재현 시안과 측정 결과(제품 아님): `mockups-v2/index.html`, 결과 `mockups-v2/RESULTS.md`.
> PSD 상위 체계 통합 제안(제안 문서, 정본 발효는 별도 Owner 승인): `research/psd/psd-integration.md` — Track J–N 근거 포함. 적용 예시: `research/psd/application-examples.md`.

1. 핵심 발견: 글 규칙 정본이 이미 있다(`docs/rules/ux-writing.md`·`date-display.md`·`responsive-layout.md`). 새 정본을 만들지 않고 재사용·연결했다.
2. 새로 더한 것 5가지: Content System 책임과 L1~L6 연결, 슬롯·반응형 길이 정책, 문자열 소유권·i18n 계약, Dev AI 화면 9개 콘텐츠 계약, 자동/경고/사람 3층 검증.
3. 경계: design-system 안 문서·검사 구획만 나눈다. 새 저장소·패키지·Hook·플랫폼 없음. 공통 React UI는 문구를 갖지 않고 props로 받는다. 제품 문구·번역은 제품 소유.
4. 길이 판정은 글자 수가 아니라 실제 렌더로 한다. 같은 문장도 폭·글꼴에 따라 줄 수가 달라진다. 구체 글자 수·줄 수 값은 **추정**이며(원시 측정 결과를 폴더에 보관하지 않아 재확인 불가), responsive-content-layout.md §3·§6과 같은 표현으로 맞췄다. 글자 수는 경고 기준일 뿐이다.
5. Dev AI 현행 문구 관찰(origin/dev ce6d089): 베타 화면은 번역 키 없이 한글 직접 기술(`useTranslation` 0건), 앱 셸 사전(`src/i18n`)은 이미 있음. 해요체·합니다체 혼재, 금지어 후보(서버·요청) 다수. 변경은 제안하지 않았다.
6. 화면 계약은 현재 null·OFF 상태(로그인·가입·수락·서버 주소 미개방)에 맞췄다. 성공 위조·미지원 홍보·연령 인증 표현·계정 존재 노출을 금지로 명시했다.
7. 검증: 자동 PASS와 콘텐츠 품질 PASS를 분리했다. 자동 검사는 경고 모드로 시작한다(차단은 오탐률 확인 후).
8. Phase/Jira 영향: 새 Epic·티켓 불필요 권장(Phase 1 문서 작업에 흡수, RPL-165·444·454 범위 보강). Finance·Carelog 미충족은 기존 RPL-369/370/345가 이미 추적하므로 중복 안 만든다. V0.1 영향 0.
9. 추가 Owner 결정 CT1~CT6(각 추천 1개): 정본 위치, 개발자 영역 금지어 variant, 법적 고지 합니다체, i18n 이전 시점, 검사 강도, 용어집 위치. D1~D7은 확정하지 않았다.
10. 비교 시안 렌더 1회(light/dark × 1440/390): 페이지 가로 넘침 0, 프레임 내 넘침 0, 필수 표시 슬롯 말줄임 0, 대비 최소 6.29(light)/8.00(dark), JS 오류 0. 의도된 실패 예 1건(고정폭+nowrap)은 넘침으로 검출됨.

## 잔여 설계 업무 (3차, 제안 단계)
- [제안] 규칙 실행 위치 연결표: `design/rule-execution-map.md` — 27개 규칙 중 자동 확인이 없는 항목을 찾아 처리 후보(측정 도구 일반화 T-3, 결정적 카피 검사 T-5, 사람 확인 유지)로 묶었다.
- [제안] 공통 설계 흐름 재사용성 실증: `research/psd/workflow-reuse-check.md` — Dev AI 연결 해제 후 다시 연결 흐름(가상)을 템플릿 3종으로 작성해 빠진 칸·과한 칸을 기록했다. 템플릿 수정 제안 4건은 정본 수정이 아니다.
- [측정 기록] 대표 화면 3차 측정(`mockups-v2/RESULTS.md` §9): Finance 금액 줄바꿈과 200% 제목 줄 수를 조정했다. 자동 측정 개선이며 시각 품질 PASS가 아니다.

## NOT_RUN
- Jira·Confluence 조회(티켓 중복 확인), 실제 글꼴(Pretendard 등) 렌더, 실기기, 스크린리더, Safari·Firefox, 200% 확대, 영어 실제 번역 길이, 콘텐츠 검사기 구현, 독립 검수.

## UNKNOWN
- `SettingsPage`가 베타 화면에서 도달 가능한지, 설정의 향후 구성, Apply·Guide·Privacy 페이지 전체 문구, 법적 고지 기준.
- 슬롯별 글자 수 권장값과 영어 확장률은 추정(측정 전).
- 시안 반례 C(공백 없는 긴 식별자)는 하이픈에서 자연 줄바꿈되어 실제로는 넘치지 않았다(검출 안 됨). 실패 예로 쓰려면 하이픈·공백 없는 값으로 바꿔야 한다. 이미 1회 렌더했으므로 재렌더하지 않았다.

## 해시
- content-system.md sha256 51e9ace09b7e7d91…, content-compare.html 133d18a0d2f3d538… (앞 16자)
