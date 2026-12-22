# Owner 결정 통합표 (방향 승인, 정본 발효 아님)

## 0. Owner 승인 기록 (2026-12-17)

방향 승인이다. 정본 발효·Token 확정·Validator/CI 변경·Source Merge·배포 승인이 아니다.
- 묶음 A(D7·D1·D3·D4·D2): 추천 방향 승인. Phase 1~2까지만 착수한다.
  - C4·C6·C9는 각각 개정 PR, 독립 검수, Owner Gate를 유지한다.
  - C12는 Phase 1 후보 등록만 허용한다. 발효 여부는 Phase 5에서 D2와 함께 결정한다.
  - Dev AI 팔레트는 미승인 후보로만 등록한다.
- 묶음 B(CT1~CT6): 추천 방향 승인. 차단 승격은 별도 Owner 승인이다.
- 묶음 C: D5 승인(Carelog Status Rail 현행 계약 유지). D6은 아래 순서로 조건부 승인한다.
  - Phase 3 공통 Dialog 컴포넌트 설계·개발은 Dev AI 전역 파랑 정리에 종속시키지 않는다.
  - Dev AI 제품의 실제 Dialog 적용만 Phase 5 전역 파랑 정리·검증 완료 이후로 제한한다.
  - V0.1 출시 범위는 변경하지 않는다.
- 후보: H1·H2·H3 보류(Pilot 시안과 측정 결과를 본 뒤 결정). H4는 D2에 흡수하며 별도 승인하지 않는다.
- 후보 상태를 Foundation 준수 또는 제품 적용 승인으로 해석하지 않는다.
- Phase 3 이후는 자동 착수하지 않는다.

> 이 표는 결정을 대신하지 않는다. 아래 "Owner 승인 기록"의 방향 승인 외 실행 승인은 없다.
> 원문은 각 출처 줄이다. 내용이 다르면 출처가 우선이다.
> 정본·토큰·검사기·CI는 바뀌지 않는다.

## 1. ID 구분
- `D1`~`D7`: 상세 설계의 Owner 결정(`detail/detailed-design.md` §15).
- `CT1`~`CT6`: Content System의 Owner 결정(`content/content-system.md` §16). 예전 이름은 C1~C6이었다.
- `C4`·`C6`·`C9`·`C12`: Foundation 개정 후보다. 결정 `D3`의 하위 승인 단위이며 여기서 다시 쓰지 않는다. 내용은 `detail/detailed-design.md` §6.3.
- `H1`~`H4`: 아래 §3의 후보(미확정). 이번에 새로 모았다.

## 2. 방향 승인된 결정, 발효 전 (D1~D7, CT1~CT6)

| ID | 결정 | 추천 | 버리는 것 | 영향 제품·검사기 | 출처 |
|---|---|---|---|---|---|
| D1 | 디자인 Epic을 RPL-148·146의 상위로 신설 요청 | 승인(요청만, 완료 이슈 이동 없음) | Epic 없이 Feature 6개 병렬 | Jira(Create Governance) | `detailed-design.md:684` |
| D2 | Dev AI 후보 팔레트와 허용 위치를 후보 토큰으로 승격하는 범위 | 승인(후보 상태 유지, 정본 병합은 Pilot) | 팔레트 전면 재선정 | Dev AI. 검사기 영향 없음 | `detailed-design.md:685` |
| D3 | Foundation 개정 방식: 4개 문구만 개정(C4·C6·C9·C12) | 승인(토큰 값 변경 0). 4건은 개별 승인·구현 검증 | 일괄 규칙 재작성, 새 금지 신설 | 전 제품 Foundation. 게이트 데이터(`interaction-test.js`, `literal-exceptions.json`) | `detailed-design.md:686` |
| D4 | Token·Theme 연결: 작은 CSS 생성 스크립트 채택, 제품 전환은 Phase 6 | 승인(Style Dictionary·Component Token 보류) | 수작업+Drift 유지 | 세 제품 Theme | `detailed-design.md:687` |
| D5 | Carelog Status Rail 계약 유지 | 승인(유지) | 지금 계약 변경 | Carelog | `detailed-design.md:688` |
| D6 | Dev AI 전역 파랑 정리를 Pilot(Phase 5)에서 수행. 공통 Dialog 설계·개발(Phase 3)은 종속시키지 않고 Dev AI 제품의 실제 Dialog 적용만 파랑 정리·검증 완료 이후로 제한 | 조건부 승인(순서 보정) | V0.1 안 정리(범위 확장) | Dev AI | `detailed-design.md:689` |
| D7 | Phase 1~2 착수와 Confluence 허브·Git 문서 2개 반영 | 승인(1~2만) | 전 Phase 일괄 승인 | 문서·Jira | `detailed-design.md:690` |
| CT1 | Content 규범 정본 위치: `docs/rules/` 확장 vs 새 `docs/content/` | `docs/rules/` 확장 | 폴더 분리의 탐색 편의 | 문서 구조 | `content-system.md:502` |
| CT2 | 금지어를 Dev AI 개발자 연결 안내 영역에 한해 variant로 둘지 | variant 허용(일반 화면은 금지 유지) | 금지어 완전 일관성 | Dev AI, `ux-writing.md` 금지어 검사 | `content-system.md:503` |
| CT3 | 법적 고지의 합니다체 허용 | 허용(법적 고지 한정) | 전 화면 단일 말투 | Dev AI 법적 문구 | `content-system.md:504` |
| CT4 | Dev AI 베타 문구를 `src/i18n` 키로 옮기는 시점 | V0.1 이후, 신규·수정 화면부터 점진 | 이른 번역 가능성 | Dev AI | `content-system.md:505` |
| CT5 | 콘텐츠 자동 검사 강도 | 경고 모드로 시작, 오탐률 충족 시 차단 승격 | 즉시 강제 | 신규 검사만(기존 필수 Gate 불변) | `content-system.md:506` |
| CT6 | 제품 용어집 내용 위치 | 각 제품 저장소 소유, DS는 템플릿만 | 중앙 용어집 | 제품별 | `content-system.md:507` |

중복 정리: CT5와 `detailed-design.md` Phase 4(경고→차단 승격)는 같은 방식이라 한 번만 승인하면 된다(경고 모드 경계는 `detailed-design.md` §6.3-5).

## 3. 후보 — 미확정 (추천만, 확정 표현 아님)

| ID | 후보 결정 | 추천(안) | 현재 상태 | 영향 | 근거 줄 |
|---|---|---|---|---|---|
| H1 | 하단 브랜드 밴드 위치 확장(C4 현행은 머리 영역만) | 승인 전까지 머리 영역 안에서만 쓰는 안을 우선 | 시안은 후보로 보존, Foundation 준수안 아님 | Dev AI 랜딩, `decoration.md:20` 해석 | `detailed-design.md:131`, `landing/landing-notes.md` §6 |
| H2 | Hero 정보 패널과 장식의 구성(패널을 장식으로 볼지, 도형 1영역 유지 여부) | 패널과 도형을 역할로 구분하되 사람 판정 후 확정 | 개수·높이 1/3 측정은 NOT_RUN | Dev AI 랜딩, `decoration.md:30`, `:32` | `landing/landing-notes.md` §2 항목 3, §6 |
| H3 | Hero 외 제목 크기 예외(h2 38px) | 예외 확대 없이 기존 9역할(최대 24px) 준수안을 우선 | C9 범위 밖. 자간 -.045em도 정본과 불일치 | Dev AI 랜딩, `literal-exceptions.json` | `landing/landing-notes.md` §6, `detailed-design.md` §4 근거 단락 |
| H4 | Dev AI 후보 팔레트·Art Direction | D2에 흡수: 후보 상태 유지, 정본 병합은 Pilot | D2와 같은 결정이며 새 결정 아님. Art Direction 세부는 `v2/brand-art-direction.md`가 후보 | Dev AI | `detailed-design.md:685`, `v2/brand-art-direction.md` |

## 4. 하지 않는 것
- 후보(H1~H4)를 확정으로 쓰지 않는다.
- 신규 Registry·Hook·검사 엔진을 만들지 않는다.
- 인증·OAuth 계약은 바꾸지 않는다.
