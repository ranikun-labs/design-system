# 디자인 시스템 v2 상세 설계 초안 (2026-12)

> **초안 보관용이다. 정본 발효와 제품 적용은 되지 않았다. 일부 방향과 시안은 Owner가 승인했다.**
> 세션 임시 폴더의 유실을 막으려고 옮겨 둔 것이며, 정본(`docs/01~10`, `docs/rules/`, `tokens/`, `packages/`)을 바꾸지 않는다.
> 충돌하면 항상 정본이 이긴다. 검수 상태는 문서마다 다르다.

원본: 2026-12 세션 산출물 (기준 정본: main `feadbae`).

## 폴더별 역할
| 폴더 | 역할 | 주요 파일 |
|---|---|---|
| `v2/` | 통합 설계 방향·브랜드 아트 디렉션·Confluence 게시용 초안·정합성/진단 기록 | `confluence-draft.md`, `brand-art-direction.md`, `ds-v2.html`, `ALIGN.md`, `DIAG.md`, `PLAN.md` |
| `explore/` | A/B/C 방향 탐색(Dev AI 화면 비교)과 기술 설계 | `exploration.md`, `design-exploration.html`, `tech/tech-design.md`, `src/` |
| `content/` | Content System(글·UX Writing) 보강 설계: 책임과 L1~L6 연결, 슬롯·반응형 길이, 문자열 소유권·i18n 계약, Dev AI 화면별 콘텐츠 계약, 비교 시안 | `content-system.md`, `content-compare.html`, `summary.md`, `png/`, `verify.js` |
| `landing/` | Dev AI 랜딩 시각 방향 보강 시안(v3)과 현행 대비. 실제 기능·연결 성공을 꾸미지 않는 표현 검토 | `landing-v3.html`, `landing-notes.md`, `png/`, `verify.js` |
| `detail/` | L1~L6 상세 설계, 구조도, Dev AI 상세 시안(C안) | `detailed-design.md`, `diagrams.html`, `arch-layers.png`, `token-flow.png`, `skill-validator-flow.png`, `html/dev-ai-detail.html` |
| `brand-graphics/` | 브랜드 그래픽 제작 방법(제안, 비규범): 그림이 필요한지 묻는 질문, 필수와 판단의 구분, 실제 사례 | `README.md`, `measure-svg.mjs`, `evidence/` |

`owner-decisions.md`는 Owner 결정(D1~D7, CT1~CT6)과 미확정 후보를 한 표로 모은 문서다(방향 승인 기록 포함, 발효 아님).

`HASHES.sha256`는 이 폴더 안 모든 파일의 sha256이다. 폴더 안에서 `sha256sum -c HASHES.sha256`로 확인한다.

## 검증 결과의 의미
`verify.js` 계열의 자동 검사(가로 넘침, 말줄임, 대비, JS 오류)가 PASS여도 **시각 품질 PASS도, 콘텐츠 품질 PASS도 아니다.** 의미·톤·완성도는 사람 판단과 독립 검수가 필요하다.
`content/` 시안 1회 렌더 요약(light/dark x 1440/390): 페이지 가로 넘침 0, 필수 표시 슬롯 말줄임 0, 대비 최소 6.29(light)/8.00(dark), JS 오류 0. 원시 `verify-results.json`은 뺐다. 실제 글꼴, 실기기, 스크린리더, 타 브라우저, 영어 실제 번역 길이는 NOT_RUN이고 슬롯별 권장 글자 수는 측정 전 추정이다.

## 의도적으로 뺀 것
- `v2/src/`: main의 사본(`git archive`)이라 중복이다.
- `render-results.json`·`verify-results.json` 등 원시 렌더 덤프: `explore/verify/`, `detail/html/verify/`에는 스크립트와 요약만 둔다.
- 공개 가입·인증 설계: 디자인 시스템과 분리해 다른 정본 저장소에서 보관한다.
- 외부 사이트(Apple·Toss) 캡처 원본은 포함하지 않았다.

## 경로 정리
절대경로는 `<로컬 clone>` 같은 일반 표현으로 바꿨다. 재현 명령은 참고용이다.

- 2026-12-22: 이메일 Premium 디자인 방향과 Dev AI·Finance·Carelog 시안 방향 승인. 제품 인계는 `content/design/product-handoffs.md` 참고(제품 적용·검증은 미실행).
- 2026-12-22: Content Composition 후보 설계와 Composition Playground 추가(정본 아님, 발효는 Owner 별도 승인).
- 2026-12-22: Playground에 비교 보기(N1·N3·N6) 추가. 구성 설계에 Owner 방향, 시각·DOM 순서 구분, 업무 화면 구성 선택지 반영. 제품 적용 준비 문서 갱신(정본 아님). index.html은 수정하지 않음.
- 2026-12-22: 허브(index.html)를 Design Studio 8개 분류로 재정리하고 자산 색인(asset-index, 후보 형식)을 추가. N3·N6은 Owner 결정으로 정본 유지(변경 없음). Design Skill 검증 문서에 통과 선언 조건과 Finance 대표 사례 방향을 복원·반영.
- 2026-12-22: react-ui 0.3.0 게시 확인(실행 50978969771, integrity는 허브 JSON), Carelog 인계 갱신, Skill 새 화면 비교 시험 시안 6개 보존(`content/composition/skill-trial/`). 제품 저장소 적용은 없다.
- 2026-12-22: Carelog 한국어 새 시안 시각 디자인 조건부 승인(제품 미적용). 반려본은 `content/mockups-v2/regression/`에 회귀 사례로 보존. 상세는 `content/mockups-v2/RESULTS.md` 14절.
- 2026-12-22: 이메일 Premium 시각 디자인 최종 승인, 발송 승인 아님.
- 2026-12-23: Dev AI 표현 기법 비교판(`content/landing-technique/`, 결론은 기존 홈 유지)과 조건별 시안 비교 11개(`content/composition/skill-trial-5way/`) 보존. 원본과 다른 점은 안내 띠의 글자뿐이다. 제품 반영 승인이 아니다.
- 2026-12-23: 상세 설계, 통합 설계 초안과 화면, 계획안, 기술 설계, 콘텐츠 설계, 구조도에서 내부 로드맵과 내부 업무 배치만 분리했다. 설계 판단과 이유는 남겼다.

## 허브 자산 인터페이스 (Console 읽기 약속, 2026-12-22)

허브 `index.html`의 JSON(`id="asset-index"`, 83개 항목)이 표의 데이터다. 목록과 JSON은 같은 데이터를 쓴다.

| 표시 | 데이터 필드 | 뜻 | 필수 |
| --- | --- | --- | --- |
| 제목 | `title` | 사람이 보는 이름 | 필수 |
| 분류 | `category` | 허브 섹션(design-foundation, email-design 등) | 필수 |
| 상태 | `status` / `status_label` | 아래 4종 | 필수 |
| 버전 | `version` | 기준 시안 또는 정본의 버전 표시 | 필수 |
| 출처 | `source` | 근거 문서 또는 Git 경로 | 필수 |
| 경로 | `path` | 저장소 안 파일 경로 | 필수 |
| 이슈·승인·근거 | `issue` / `approval` / `evidence` | 이슈는 비워 둔다(내부 업무 번호 비공개), Owner 승인 문구, 검증 근거 | 선택 |

| status | status_label | 뜻 | 항목 수(2026-12-23) |
| --- | --- | --- | --- |
| canon | 발효된 정본 | main 기준 발효 값만 가리킨다 | 24 |
| approved | 승인된 시안 | Owner가 시각·방향을 승인. 제품 적용·발송 승인이 아니다 | 8 |
| candidate | 후보 설계 | 검토 중인 설계. main에 있어도 정본 아님 | 33 |
| experiment | 실험 결과 | 측정·실험 기록. 기준 아님 | 18 |

- 라벨 예외: `df-11`(docs/11)은 `status`가 `approved`지만 `status_label`은 "방향 승인 · 발효 전"이다. 시안이 아니라 방향만 승인된 계약 문서이기 때문이다.

- Console 약속: 읽기 전용. 발효된 정본과 후보를 브랜치가 아니라 `status`로 구분해 보여준다(2026-12-22 PR #108로 제안 자료도 main에 있다). 상태는 Git 변경으로만 바뀐다. 별도 DB, 편집기, 검사기는 없다.
- 데이터 대조(2026-12-23): 항목 83개, id 중복 0, status 4종 모두 이 표에 있음.
