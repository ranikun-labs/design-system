# Content·Responsive 구현 로드맵 (v2 PLAN과 연결)

> 상태: 실행 순서 제안. 전체 v2 실행 계획은 `../v2/PLAN.md`를 따르며, 그 문서도 제안이고 정본이 아니다. 이 문서는 Content·반응형 트랙만 잇고 중복을 만들지 않는다.
> 관련: `content-system.md`(§3.4 책임표, §11.10 5상태), `responsive-content-layout.md`, `string-a11y-fixes.md`, `rpf-starter-optional-ui.md`, `responsive/`(시안·측정).

| 단계 | 내용 | 산출물 | 게이트 | 소유 | 완료 조건 |
|---|---|---|---|---|---|
| P0 완료(이번 범위) | 설계 문서 정리, 시안, 측정 1회 | 이 폴더 전체, `responsive/RESULTS.md` | 내부 초안 브랜치 push만(PR 없음) | Writer(이 세션) | HEAD 고정, 측정 1회 기록 |
| P1 Owner 검토 | 설계 방향 승인(CT1~CT6, 5상태, 줄바꿈 계약) | 결정 기록 | Owner 승인 | Owner | CT 결정 기록, 승인 범위만 반영 |
| P2 정본 반영 | `ux-writing.md` 행 추가(5상태), 폭 통일 제안 | DS 정본 PR(별도) | 정본 변경 Owner Gate, 독립 검수 | DS 문서 Writer | 정본 PR 머지 후 링크 |
| P3 react-ui 릴리즈 | S-1 `statusLabel`, S-9 버튼 세로, S-11 줄바꿈 유틸 | react-ui PR, CHANGELOG | 릴리즈 Gate(코드·게시 별도 승인), `verify:consumer` | react-ui Writer | 게시 승인 후 소비 측정 |
| P4 제품 1곳 적용 | 5상태 1곳, 제목 줄바꿈 계약, `truncate` 제거(S-7) | 제품 PR | 제품 CI, 시각 확인 | 제품 Writer | 320·1440 측정 고립 0, 잘림 0 |
| P5 측정 확대 | 제품별 `measure.js` 적용, 확장률 실측 | 제품 측정표 | 측정 결과 공개 | 제품 Writer | 추정치 실측 대체 |
| P6 Starter 선택 | RPF 선택형 react-ui 절차 | 절차 문서(이 파일), 필요 시 PR | Owner 승인 | RPF Writer | 기본 Starter 의존 0 유지 |

## 순서 근거
- P1 전에 정본·코드를 건드리지 않는다. 정본 변경은 Owner Gate다.
- P3(react-ui)는 P4(제품 적용)보다 먼저 와야 제품이 같은 유틸을 쓴다. 단, 게시 승인은 별도다.
- 동시에 여는 PR은 같은 공유 파일을 고치지 않는다(같은 파일은 1개). 한 워크스트림의 열린 PR은 3개 이하.

## 중단·롤백 조건
- 측정에서 Before보다 고립이 늘면 해당 패턴 적용을 멈춘다.
- react-ui 변경으로 소비 제품 높이가 바뀌면 그 제품은 이전 버전 유지(PR 단위 롤백).

## 숨은 비용
- 폭 통일(320~1440 7폭)은 측정 시간이 늘어난다. 자동 측정 1회는 수 초지만 사람 시각 검수가 병목이다.
- 줄바꿈 계약은 번역 확장률에 따라 다시 측정해야 한다.

## NOT_RUN
- 이 로드맵의 각 단계 실행(이번 세션은 설계까지).
