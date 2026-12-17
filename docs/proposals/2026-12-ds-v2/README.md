# 디자인 시스템 v2 상세 설계 초안 (2026-12)

> **초안 보관용이다. Owner 승인·계약 발효·Confluence 게시·Jira 반영 모두 되지 않았다.**
> 세션 임시 폴더의 유실을 막으려고 옮겨 둔 것이며, 정본(`docs/01~10`, `docs/rules/`, `tokens/`, `packages/`)을 바꾸지 않는다.
> 충돌하면 항상 정본이 이긴다. 내용은 독립 검수 전이다.

원본 작업일: 2026-12-14 ~ 2026-12-17 (기준 정본: main `feadbae`).

## 폴더별 역할
| 폴더 | 역할 | 주요 파일 |
|---|---|---|
| `v2/` | 통합 설계 방향·브랜드 아트 디렉션·Confluence 게시용 초안·정합성/진단 기록 | `confluence-draft.md`, `brand-art-direction.md`, `ds-v2.html`, `ALIGN.md`, `DIAG.md`, `PLAN.md`, `PREVIEW.md` |
| `explore/` | A/B/C 방향 탐색(Dev AI 화면 비교)과 기술 설계 | `exploration.md`, `design-exploration.html`, `tech/tech-design.md`, `src/` |
| `detail/` | L1~L6 상세 설계, 구조도, Dev AI 상세 시안(C안) | `detailed-design.md`, `diagrams.html`, `arch-layers.png`, `token-flow.png`, `skill-validator-flow.png`, `roadmap.png`, `html/dev-ai-detail.html` |

`HASHES.sha256`는 이 폴더 안 모든 파일의 sha256이다. 폴더 안에서 `sha256sum -c HASHES.sha256`로 확인한다.

## 의도적으로 뺀 것
- `v2/src/`: main의 사본(`git archive`)이라 중복이다.
- `verify/render-results.json` 등 원시 렌더 덤프: `explore/verify/`, `detail/html/verify/`에는 스크립트와 요약만 둔다.
- 공개 가입·인증 설계: 디자인 시스템과 분리해 다른 정본 저장소에서 보관한다.
- 외부 사이트(Apple·Toss) 캡처 원본은 포함하지 않았다.

## 경로 정리
절대경로는 `<로컬 clone>` 같은 일반 표현으로 바꿨다. 재현 명령은 참고용이다.
