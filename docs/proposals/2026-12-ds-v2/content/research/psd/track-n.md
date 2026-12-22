Track N 조사 결과 (읽기 전용, 한국어). 쓰기·설치·git 상태 변경 없음.

[실행 제약] 이 세션에는 Bash가 없어 `git show`, `rev-parse`를 실행하지 못했다. 파일은 Read/Glob/Grep으로 작업 트리에서 읽었다. 작업 트리 브랜치는 세션 작업 브랜치(이름 생략)이며 origin/dev가 아니다. 작업 트리 파일이 origin/dev와 같은지는 확인하지 못했다.

## 1. 리비전 기록
- oh-my-ai origin/dev: `194d5294bbbb1ffd5470bb8ba47cb8ce7a0c0b84`. 출처는 로컬 저장소의 origin/dev 원격 참조 파일이다. packed-refs는 확인하지 않았다.
- design-system 작업 트리: 경로 생략. HEAD SHA는 확인하지 못함(UNKNOWN).
- Research/Senior 정본 위치는 둘 다 `skills/<name>/SKILL.md`(oh-my-ai). 정본 SHA는 위 origin/dev 값으로 가리키지만 파일 내용의 origin/dev 일치는 UNKNOWN.

## 2. 로컬 자산 (파일 근거)

| ID | 경로 | 확인 | 실제 책임·입출력·활용 가능 부분 |
|---|---|---|---|
| L1 | `oh-my-ai/skills/research/SKILL.md` (+`references/delegation.md`, `references/research-procedure.md`) | 전문 읽음 | 근거 기반 조사·비교·추천. 입력은 결정 대상·제약·청중, 출력은 결론 우선 한국어 보고. 읽기 전용. 제품 기획 조사 절차에 바로 쓸 수 있음. 분석 위임 기준(L39)과 독립 검수 금지(L47) 명시 |
| L2 | `oh-my-ai/skills/senior/SKILL.md` | 전문 읽음 (references 없음) | Preflight·Review·Delta·Prompt Preflight 4모드. 판정 READY/CHANGES_REQUIRED/BLOCKED(L27), 심각도 4단계와 MAJOR 4조건(L62–70), Prompt Preflight 8항목 체크리스트(L40–48). 제품 계획 검토에 재사용 가능. 설계 역량용 템플릿은 없음 |
| L3 | `oh-my-ai/skills/dev-main-flow/SKILL.md` | 전문 읽음 | 개발 착수·재개 진입. 모든 명시 실행 종료 시 F1 필수(L19). 상위 Jira RPL-113(진입)·RPL-120(F4)·RPL-119(F1). 계획 단계 결과의 인계 지점 |
| L4 | `oh-my-ai/skills/adaptive-goal-closure/SKILL.md` | 설명만 읽음(frontmatter) | F4 명시 전용. 본문 미확인 |
| L5 | `oh-my-ai/skills/f1/SKILL.md` | 전문 읽음 | 개발 결과 정식 보고 형식. 일반 설계·연구 답에는 강제하지 않음(L11, L15) |
| L6 | `oh-my-ai/skills/project-context/SKILL.md` | 전문 읽음 | `docs/context/<도메인>/<서비스>.md` 결정 로그·체크포인트. 사용자 확인 전 저장 금지. Knowledge 축적의 사실상 유일한 자산 |
| L7 | `oh-my-ai/skills/handoff-prompt/SKILL.md` | frontmatter만 | 세션 인계용 프롬프트 작성 안내. 본문 미확인 |
| L8 | `oh-my-ai/skills/work-assignment/SKILL.md` | 전문 읽음 | 착수 전 담당·실행 방식·티켓 배정. 3역할(Dev AI Main·운영개선·PR 정리). 기획 단계 역할 분담에 참고 가능 |
| L9 | `oh-my-ai/skills/work-start/SKILL.md`, `tech-hive/SKILL.md`, `한글화/SKILL.md`, `engineering-communication-ko/SKILL.md`, `batch-report/SKILL.md` | frontmatter만 | work-start는 명시 호출 후 후보 산출 뒤 Human Review 정지. 한글화는 명시 호출 전용·원문 보존. 나머지 본문 미확인 |
| L10 | `oh-my-ai/skills/research/references/` | 파일 목록만 | delegation.md, research-procedure.md 2개. 내용 미확인 |
| L11 | `oh-my-ai/skills/design/` | **UNKNOWN** | 작업 트리에 없다(Glob 0건). 설계 문서 `content-design-system.md` §D·§J와 `skills/design/references/ux-writing.md`는 origin/dev에 있다고 적고 있다. 이 세션에서는 확인 못 함 |
| L12 | Knowledge·Strategy 전용 Skill | **없음** | oh-my-ai에 knowledge·strategy 이름의 SKILL.md는 없다(Glob 0건). 가장 가까운 자산은 L6 project-context |
| L13 | design-system `docs/rules/ux-writing.md` 외 `docs/rules/*.md` | 목록 확인 | 정본 규칙 파일. 값 내용은 이번 Track 범위 밖 |
| L14 | design-system `docs/proposals/2026-12-ds-v2/content/design/content-design-system.md` | 전문 읽음 | 8개 영역(A1–A8), 8개 공통 구조(B1 표), 실행 방식 F/M 구분(A 요약표 L114–123), Design Skill 절차(D1, L224–234), 내부/외부 경계(E2 L266–278), 로드맵 F0–F9(L306–317). 본 Track의 상위 책임 매핑에 직접 쓸 수 있음 |
| L15 | `content-system.md` 같은 디렉터리 | 발췌 확인 | L1~L6 계층 정의는 `proposals/2026-12-ds-v2/content/content-system.md` L79–84에 있다(L1 철학·품질, L2 Foundation, L3 Brand·Theme, L4 공통 React UI, L5 Patterns, L6 제품 FE). CT1–CT6은 L504–509에 있다. CT1 기존 `docs/rules/` 확장, CT6 용어집은 제품 소유. 6계층 상세는 `proposals/2026-12-ds-v2/detail/detailed-design.md` L62(§2 "시니어 제안, 6계층은 보강 제안") |
| L16 | design-system `docs/proposals/2026-12-ds-v2/content/research/` (ranikun-gap.md, workflows.md, sources.md) | 목록 확인 | 기존 Content 연구 산출물. 재조사 대상 아님 |
| L17 | design-system Theme·Token | 위치 확인 | `tokens/*.tokens.json`(foundation, semantic light/dark, density, brand.finance/carelog-a/b), `preview/tokens.css`, `preview/ds.css` |
| L18 | design-system react-ui | 위치 확인 | `packages/react-ui/src/components/card.tsx` 등 소수 파일, `source.css`, `OWNER_RUNBOOK.md`, `PUBLISHING.md`. 구성 범위는 미확인 |
| L19 | Product Profile | **UNKNOWN(정식 위치 없음)** | 설계 문서 B1은 "제품 저장소 docs와 i18n"이라고 적는다. design-system 안에서 Product Profile 이름의 문서는 찾지 못함(Grep 0건) |
| L20 | Overview·Playground | **UNKNOWN** | design-system 저장소에서 찾지 못함. 설계 문서 I 절 머리말도 같은 결론 |
| L21 | 측정·검증 도구 | 위치 확인 | `docs/proposals/2026-12-ds-v2/content/responsive/measure.js`, `content/verify.js`, `content/mockups-v2/measure-v2.js`, `verification/check.py`, `verification/qa_static.py` |
| L22 | Design Skill 분기 PR #593 | 설계 문서 인용만 | oh-my-ai draft PR. 이 세션에서 직접 확인 못 함 |

## 3. 역량 분류 (가설, 근거 파일 기준)

| 역량 | 분류 | 근거 | 판단 |
|---|---|---|---|
| Product Strategy | (b)+(e) | L1 research, L3 dev-main-flow의 Objective 게이트. 제품 목표·BM 결정은 Owner | 기존 Skill에 참조 절차 확장 필요. 제품 전략 결정은 사람 |
| Product Planning | (b)+(e) | L8 work-assignment로 착수 전 분담은 가능. Function Map·Feature Spec 템플릿 없음 | 기능 목록·정책은 제품 정본. 템플릿만 참조로 추가 가능(가설) |
| Service Design | (b) | 설계 문서 A2 "콘텐츠 계획" 절차에 화면 위계가 있음(L51). 서비스 청사진 절차 없음 | 독립 Skill은 과설계 가능성(가설). 공통 참조 후보 |
| AI Product Design | (b)+(e) | L2 senior 위험 검토 틀, L3 F4 승인 게이트. AI 제어권·불확실성 기준은 로컬에 없음 | 기준 자체는 외부 연구 필요. 사용자 검증 필요 |
| Experience Design | (b)+(e) | 설계 문서 C1 패턴 표(L182–203), responsive 계약 | 사용자 검증 필요 |
| Brand·Marketing·Content Design | (a) 부분 + UNKNOWN | L14 A3·A4 마케팅 절차. 설계 문서 A3 자체가 "마케팅 정본 UNKNOWN"이라고 적음 | 마케팅 규칙 정본 부재 |
| Visual Design | (c) | 설계 문서 A5 실행 방식 M(L76–92). `measure.js` 확장 필요 | 공통 모듈 후보 |
| Design Engineering | (c) | `packages/react-ui`, `tokens/`, `measure.js` (L17–21) | 기존 자산 재사용 |
| Design Quality | (a)+(c) | L2 심각도·Delta 모드, L14 A8 검수 리포트, 설계 문서 CT5 경고 모드(L508) | 결정적 검사기(N3)는 신규 모듈 필요 |

## 4. 공개 Skill·Workflow (확인 수준 명시)

| ID | 출처 | 실제 확인 수준 | 한계 |
|---|---|---|---|
| N1 | https://product-on-purpose.github.io/pm-skills/concepts/agent-skill-anatomy/ | **WebFetch로 원문 확인** (앞 100,000자 중 요약. 전체 127,109자 중 뒤 27,109자 미확인) | 구조 설명 페이지. PM 스킬 자체의 내용은 미확인. 페이지 발행일 없음 |
| N2 | https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management | **WebFetch로 디렉터리 목록 확인**. SKILL.md 본문은 열지 않음 | skills 하위 목록은 README 표 기준. License 내용 미확인. 외부 요약 사이트에서 Apache-2.0이라는 주장(Snyk)은 확인하지 않음 |
| N2a | 같은 repo의 `skills/`: feature-spec, roadmap-management, stakeholder-comms, user-research-synthesis, competitive-analysis, metrics-tracking, product-brainstorming | README 표 기준(목록만) | 각 SKILL.md 미열람 |
| N3 | https://www.skills.sh/anthropics/knowledge-work-plugins/feature-spec | 검색 결과 목록만 | 본문 미열람 |
| N4 | https://smithery.ai/skills/github/prd | 검색 목록만 | 설치 수·조회 수가 표시되지만 품질 근거 아님 |
| N5 | https://skills.sh/AsyrafHussin/agent-skills/prd-writing | 검색 목록만(43 stars는 목록 표시) | 미열람 |
| N6 | https://clawhub.ai/sanketsao/prd-for-agents | 검색 목록만 | 미열람 |
| N7 | https://github.com/product-on-purpose/pm-skills | 검색 목록만 | N1 구조 설명의 출처 프로젝트. 개별 스킬 미열람 |

- 제외: copy-editing, ux-writing-skill, marketingskills(이전 Content 연구에서 다룸, 반복 안 함).
- 대조 필요 사항: 검색 결과의 star 수가 출처마다 다르다(N2 관련: Snyk 약 6.5K, claudeskills.info 27K). 인기 지표는 근거로 쓰지 않음.

## 5. Skill 자산 재사용 판정 요약 (가설)
- (a) 기존 Skill로 충분: Design Quality 일부(L2 senior, L14 A8), 개발 착수 배정(L8), 정식 개발 보고(L5 f1).
- (b) 기존 Skill의 참조 자료·절차 확장 필요: research에 제품 기획·서비스 설계 조사 참조, senior에 제품 계획 검토 체크리스트, project-context에 Knowledge 후보 기록 형식.
- (c) 공통 모듈 필요: Visual Design·Responsive 측정(`measure.js` 확장), 결정적 카피 검사(N3, L14 F5), Design Engineering(react-ui·tokens).
- (d) 독립 Skill 필요: 관찰된 근거 없음. 과설계 위험(가설). 공개 PRD Skill은 참고용으로 쓰고 복사하지 않는 편이 맞아 보임.
- (e) 사람 결정·사용자 검증 필요: 제품 전략, 가치 제안, 우선순위, 법적 고지, AI 신뢰·제어권 기준, 마케팅 정본 부재(L14 A3 UNKNOWN).

## 6. 불일치·공백
1. `skills/design/`이 작업 트리 oh-my-ai에 없다(L11). 설계 문서 L261·L284 등이 참조하는 자산이다. 이 세션에서 origin/dev 상태를 확인하지 못했다.
2. Overview·Playground 자산을 찾지 못했다(L20). 설계 문서 I 절도 UNKNOWN으로 적는다.
3. Product Profile 정식 위치가 없다(L19).
4. Knowledge·Strategy 전용 Skill이 없다(L12). 설계 문서 B1 "Knowledge" 행은 project-context와 docs/context를 가리킬 수밖에 없다.
5. Research·Senior 본문이 origin/dev와 같은지 미확인.
6. 공개 Skill 본문은 N1만 확인했다. N2 본문과 N3–N7은 목록 수준이다.

## 7. 미확인 (NOT_RUN/UNKNOWN)
- git SHA 전체 검증(Bash 없음). packed-refs와 design-system HEAD 미확인.
- Jira 중복·상태 조회 안 함(범위 밖).
- L4·L7·L9·L10 본문 미확인.
- 공개 Skill 라이선스 확인 안 함.

본 보고는 판정이 아니라 근거 인벤토리다. 분류 (a)–(e)는 가설이다. Main이 아키텍처 분석을 할 때 참조한다.
---
[Main 정정 2026-12-21, 로컬 git 직접 확인]
- oh-my-ai origin/dev = 194d5294bbbb1ffd5470bb8ba47cb8ce7a0c0b84.
- Track N이 읽은 작업 트리(세션 작업 브랜치)의 research·senior·dev-main-flow SKILL.md는 origin/dev와 blob이 다르다(오래된 판). origin/dev blob: research 53d80e8, senior 36711ac, dev-main-flow 74fca42.
- skills/design/SKILL.md는 origin/dev에 있다(blob d16596c). "UNKNOWN(L11)"은 작업 트리 기준 착오.
- design-system 브랜치 HEAD(작성 시점) = 431997f98db4be08494b45510998c4b3ed0f5ffc. 현재 기준은 9dfbd1b다.
