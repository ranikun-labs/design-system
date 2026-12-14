# W2 계약 조사: oh-my-ai 제품 화면에서 "지원됨"이라고 써도 되는 것

- 조사일: 2026-12-11, 읽기 전용 (커밋·푸시·Jira 수정·브랜치 변경 없음)
- 기준 SHA
  - oh-my-ai: `origin/master` 23a414f8149fefe03a5ddde71d066012dcb7b125 (기본 브랜치). `origin/dev` 38a0d9a8112c7740ae4d0012325c1c1126740d52는 master의 조상이 아니다(분기됨). 근거 대부분은 master 기준이고, dev만 가진 파일은 따로 표시한다.
  - platform-services: `origin/dev` 03b4cee0961246f47e4270b8de09c2b3b2598e4a (기본 브랜치)
  - platform-infra: `origin/main` (조사 시점 전체 SHA 미기록 → UNKNOWN. 현재 로컬 ref를 가져다 쓰지 않는다)
- 고정 링크: 위 전체 SHA로 고정한 경로만 근거로 쓴다. `origin/main`·`origin/dev` 같은 이동 가능한 참조는 재현 근거가 아니다.
- 표기: `[코드]` 파일에서 직접 확인, `[문서]` 설계 문서만, `UNKNOWN` 확인 못 함, `없음` 코드·문서 모두 없음

## 핵심 6줄

1. MCP 도구는 실제로 3개다: `model_policy`, `tech_hive_check_draft`, `knowledge_resolve`. 베타 모드(`OH_MY_AI_BETA_MODE` 켜짐)에서는 `knowledge_resolve` 하나만 목록에 남는다.
2. "로그인해서 쓴다"는 아직 증명되지 않았다. OAuth 토큰 검증과 AS 코드는 있지만, 로그인·동의 화면 연결점은 주입하지 않으면 503 `LoginUnavailable`로 닫힌다. 배포 연결은 문서에 NOT_RUN으로 적혀 있다.
3. 클라이언트 지원은 확정 근거가 없다. 문서상 Claude 웹·Claude Code는 "가능(Owner 실행 필요)"이고 실제 호출은 NOT_RUN이다. Codex는 UNKNOWN(조건부), ChatGPT 웹은 BLOCKED다.
4. 베타 여정(신청→승인→초대→가입→MCP 연결→동의)은 platform-services 코드에 신청·승인·초대 API가 없다. 관련 Jira는 모두 "할 일"이다.
5. 로컬 하네스(훅·파일·Worker·세션) 기능은 `capabilities/runtime-capabilities.json`에서 Claude Code·Codex 모두 대부분 **정적 선언상 supported**다. 선언은 실행 증거가 아니다. 단 세션 재개(`session.resume`)는 Claude만 unsupported다.
6. 서버에는 응답 형식(`structuredContent`)과 인증 실패 표지(401 `WWW-Authenticate`)가 있다. 둘 다 등록·호출 성공의 증거가 아니다. 실제 클라이언트에서 1회 호출한 기록은 없다(RPL-292 문서: "NOT_RUN").

---

## 1. MCP 도구 목록과 사용자 가치

| 도구 | 근거 | 사용자에게 주는 가치 | 베타 모드 |
|---|---|---|---|
| `model_policy` (`default`, `check` 동작) | `server/src/tools/model-policy.mjs:11`, `server/src/app.mjs:43-52` | 승인된 정책으로 역할·위험도별 기본 모델을 고르거나, 요청한 모델 조합이 허용되는지 확인 (읽기 전용) | 숨김 |
| `tech_hive_check_draft` | `server/src/tools/tech-hive-check.mjs:10`, `server/src/app.mjs:53-70` | Tech Hive 게시 전 초안과 승인 원본을 비교해 PASS/BLOCK 판정. 본문을 서버로 받는 유일한 도구이며 저장하지 않는다 | 숨김 |
| `knowledge_resolve` | `server/src/tools/knowledge-resolve.mjs:15,155-161` | docs 레포 4개(허용 목록 고정)에서 주제에 맞는 현재 유효 spec·adr·decision을 찾는다. 결과 없음은 문서 없음이 아니다 | 유일하게 남음 |

- 베타 필터: `server/src/app.mjs:20-25`(`isBetaMode`, 값이 `""`·`0`·`false`가 아니면 켠 것으로 본다), `buildTools`의 `isBetaMode(env)` 분기 (grep으로 찾을 수 있음).
- `knowledge_resolve`는 허용 레포 4개의 고정 커밋 SHA 기준 읽기 전용이다. `knowledge_init`(쓰기)은 설계 초안 단계이고 구현되지 않았다 `[문서]` `docs/architecture/knowledge-mcp-tools.md:3`.
- 확인: `server/src/app.mjs:16` `SERVER_NAME = "oh-my-ai-remote-harness"`, `SERVER_VERSION = "0.1.0"`.

## 2. 지원 Runtime/클라이언트 표 (단계별 독립 상태)

- 원칙: 한 칸에 "지원됨"을 묶어 쓰지 않는다. 정적 선언, 설치, 등록, 인증, 실제 호출 성공은 각각 근거가 있을 때만 성공으로 적는다.
- 표기: `OK` 근거 있음 / `NOT_RUN` 실행 안 함 또는 증거 없음 / `N/A` 해당 단계 없음 / `BLOCKED` 문서상 막힘 / `UNKNOWN` 확인 못 함.

| 대상 | 정적 선언 | 설치 | 등록 | 인증 | 실제 호출 성공 | 근거 |
|---|---|---|---|---|---|---|
| Claude Code (로컬 하네스 기능) | OK: `capabilities/runtime-capabilities.json:6-13` (V1 P0 static declaration) | NOT_RUN (`install.sh`·`make install-shared` 경로는 코드로만 확인) | N/A | N/A | NOT_RUN | 선언은 실행 증거가 아님 |
| Codex (로컬 하네스 기능) | OK: `capabilities/runtime-capabilities.json:435-442` | NOT_RUN | N/A | N/A | NOT_RUN | 동일 |
| Claude Code (원격 MCP 연결) | 없음 (문서만: `docs/architecture/remote-harness-client-check.md:17`, "가능, Owner 실행 필요") | NOT_RUN | NOT_RUN (사람이 붙여보는 절차, 실행 기록 없음) | NOT_RUN (OAuth 검증 코드 있음, 실제 토큰 검증 증거 없음) | NOT_RUN | 공식 문서 원문은 "재확인 필요" 표기 |
| Claude 웹·데스크톱 커스텀 커넥터 (원격 MCP) | 없음 (문서상 "가능(Owner 실행 필요)", `remote-harness-client-check.md:18`) | NOT_RUN | NOT_RUN | NOT_RUN | NOT_RUN | 문서 주장은 실행 증거가 아님. 실제 호출 1회 기록 없음 |
| Codex CLI (원격 MCP) | UNKNOWN (문서상 "조건부(실측 필요)", `remote-harness-client-check.md:19`) | NOT_RUN | NOT_RUN | UNKNOWN (정적 Bearer와 기본 OAuth 공존 동작 미확인) | NOT_RUN | 조건부 |
| ChatGPT 웹 | BLOCKED (`remote-harness-client-check.md:20`) | N/A | BLOCKED | BLOCKED | BLOCKED | 실제 지원 확정 표현 금지 |
| Claude 앱 OAuth 로그인 전체 흐름 | N/A | N/A | UNKNOWN (RPL-282 "할 일") | NOT_RUN (로그인 연결점 미주입, §4) | NOT_RUN | |

- **정적 capability 선언과 401 응답은 "등록됨" 또는 "호출 성공"의 근거가 아니다.** 근거가 없는 칸은 NOT_RUN 또는 UNKNOWN으로 둔다.
- **401 응답은 등록 성공의 증거가 아니다.** 401은 "엔드포인트가 살아 있고 인증을 요구한다"는 신호일 뿐이다. 클라이언트가 등록됐는지, 토큰이 있는지, 계정이 승인됐는지는 401만으로 알 수 없다. 서버 로그에서는 `no_token`, `account_not_active` 등으로 구분되지만 클라이언트에는 401로 뭉개진다(`server/src/lambda.mjs:98,117`).
- 주의: capability JSON은 **로컬 Runtime**(Claude Code·Codex) 선언 표다. Claude 웹 커넥터 지원을 뒷받침하지 않는다. `capabilities/runtime-capabilities.json`에는 claude.ai 항목이 없다.

## 3. Local Harness로만 가능한 것 vs Remote MCP로 가능한 것

| 구분 | 기능 | 근거 |
|---|---|---|
| Local만 | 훅, 파일 수정, 프로세스 실행, 결정적 차단, 세션 관제 | `docs/architecture/remote-harness-server.md:68-70` (§3.1: "로컬 집행기가 제공") |
| Local만 | 설치·갱신, Worker, 체크포인트 파일 | `remote-harness-server.md:70` (설치기, 훅, MCP 연결 설정은 로컬에 둔다) |
| Remote MCP | `model_policy`, `tech_hive_check_draft`, `knowledge_resolve` 판정·조회 | `server/src/app.mjs` |
| Remote MCP (문서만) | 체크포인트 조회·저장, 작업 분해, 결정 기록, Jira·GitHub 연동 | `remote-harness-server.md:56-60` 목표 구조 `[문서]`. 코드에 해당 도구 없음 → 없음 |
| 경계 | 원격 호스트는 "커넥터 기능만", 로컬 집행기 미설치면 훅·파일 작업 없음 | `remote-harness-server.md:70` 및 §6.4 |

## 4. Beta 여정 계약 (단계별 구현 상태)

| 단계 | 구현 | 근거 |
|---|---|---|
| 1. 베타 신청 | 없음 | platform-services dev에서 `beta|invitation|invite|waitlist` grep 결과 0건(테스트·md 제외). Jira RPL-464 "할 일" |
| 2. Owner 승인 | 없음 | 동일. Jira RPL-464 요약: "베타 신청을 Owner가 승인하면…" |
| 3. 초대 메일 (SES) | 없음 | platform-infra `origin/main`에 `aws_ses*` 리소스 0건. platform-services 코드에 SES 발송 없음. Jira RPL-426 "할 일"(샌드박스 해제 준비) |
| 3a. 초대 GET 확인 / POST 소비 | 없음 | 해당 엔드포인트 없음. Jira RPL-464 "일회용 초대" 요구만 있음 |
| 4. 가입·로그인 | 부분 (제품 Identity) | `platform-core/identity/.../CarelogRegistrationController.java:41-47`: 가입 결과 COMPLETED(201)/PENDING(503, 같은 키로 재시도)/CONFLICT(409)/잘못된 요청(400)/그 밖(503). 베타 초대와 연결 없음 |
| 5. MCP 연결 (커넥터 등록) | 문서·코드 일부 | `remote-harness-client-check.md`(사람이 붙여보는 절차). 실제 호출 증거 없음 |
| 6. OAuth 동의 | 부분 (AS 코드 있음, 로그인 화면 없음) | `server/oauth/lambda-entry.mjs:17-18` PRM 경로, `:126`·`:158` 로그인 연결점 없으면 503 `LoginUnavailable` |
| 7. 첫 호출 | 코드 있음, 실제 클라이언트 증거 없음 | `server/src/app.mjs` tools/call, `server/src/lambda.mjs:96-117` Bearer 검사 |

- 계정·권한 상태값 (MCP OAuth 경로, `server/oauth/`):
  - 계정 판정 `server/oauth/account-policy.mjs:20-30`: `accountStatus != ACTIVE` → `account_not_active` (탈퇴 WITHDRAWN·정지 SUSPENDED 포함). `devAiAccess != GRANTED` → `dev_ai_access_not_granted`. `mcpRevokedAfter` 이후 발급 아니면 `revoked_by_account`.
  - 토큰 검증 `server/oauth/verify-access.mjs:47-80`: `unknown_token`, `wrong_kind`, `wrong_resource`, `insufficient_scope`, `revoked`, `expired`, `grant_missing`, `grant_revoked`, `grant_mismatch`, `grant_expired`, `no_issued_at`, `no_account_id`. 모두 401, 저장소 오류는 503 `StorageUnavailable`.
  - 401 응답에는 사유를 넣지 않는다 (`server/src/lambda.mjs:92-98` 주석과 `challenge`).
- 계정 상태 원천 (platform-services): `platform-core/identity/.../core/AccountStatus.java:4-7` `ACTIVE`, `INACTIVE` 두 값뿐. `dev_ai_access`(GRANTED) 값은 platform-services 코드에 없다. 출처 UNKNOWN.
- 만료·사용됨(초대) 상태: 코드 없음. 초대 자체가 없으므로 "없음". 준비중 상태: gateway의 503 + Retry-After(§5).

## 5. Wake/READY·서버 준비 상태 표현에 쓸 수 있는 실제 신호

- 게이트웨이 `gateway-app/.../filter/RouteUpstreamUnavailableFilter.kt:28-29, 67-68`: Core 콜드 스타트 중 연결 실패 → `503` + `Retry-After: 10`. 주석상 Core 기동 약 2분, 클라이언트는 폴링.
  - 플랫폼 Core 경로(로그인·가입·OAuth·identity)는 마커 헤더 없이 503을 준다.
  - 제품 경로(carelog·finance)만 `X-Ranikun-Upstream-Unavailable` 헤더 + DEV Worker wake 대상이 된다. 이 기능은 DEV 설정에서만 켜진다 (`platform.gateway.upstream-unavailable-marker-enabled=true`, 같은 파일 주석).
- 인프라 wake: `platform-infra` `environments/dev/ecs-wake/main.tf:100` `aws_lambda_function.wake` (DEV 전용).
- 하네스 MCP 서버 자체의 READY/준비 신호: UNKNOWN. `server/src/app.mjs`와 lambda에 헬스 응답 경로는 확인하지 못했다. 함수 URL 실제 동작은 NOT_RUN.
- 제품 UI에 쓸 수 있는 것: "잠시 후 다시 시도" 문구는 503 + Retry-After 10초 신호로 뒷받침된다. "준비 완료"는 MCP 쪽 신호가 없으므로 쓰지 않는다.

## 6. "등록 성공"과 "실제 호출 성공" 구분 근거

- 서버 쪽: 도구 성공 시 `content` + `structuredContent` 반환 (`server/src/app.mjs:~100`, "결과 성공"과 "계약 위반 시 전달 안 함"을 분리). 출력 검증 실패는 `isError`로 간다.
- 인증 쪽: 등록만 된 상태(토큰 없음)는 `no_token`/401, 토큰 있으나 계정 미승인은 `account_not_active` 또는 `dev_ai_access_not_granted`로 갈린다. 이 둘은 서버 로그상 구분된다. 단 클라이언트로 반환되는 사유는 401로 뭉개진다(`lambda.mjs:98,117`).
- 원칙 근거: `remote-harness-server.md:277` "클라이언트 보고를 실행 사실로 오인"을 가장 큰 위험으로 적었고, 관찰값에 `client_reported` 같은 확인 수준을 붙이라고 한다.
- 결론: 서버 코드로 "등록"과 "호출"을 구분할 수 있다. 단 사용자 화면 문구 근거로 쓰려면 실제 클라이언트 1회 호출 기록이 필요하고, 그 기록은 아직 없다(NOT_RUN). 401은 이 판단에서 등록 성공 근거로 쓰지 않는다(2절).

## 7. Jira 표와 디자인 Primary 후보

| 키 | 상태 | 요약 (한 줄) |
|---|---|---|
| RPL-277 | 할 일 (에픽) | 원격 하네스 서버: 로그인만으로 어디서든 쓰는 하네스 |
| RPL-282 | 할 일 (스토리) | Claude·Codex 로그인·토큰 갱신이 제품 로그인을 건드리지 않게 |
| RPL-422 | 진행 중 (에픽) | V2 서버리스 기반 가용성·운영비 최적화 |
| RPL-426 | 할 일 | [V2-P0] SES 샌드박스 해제 준비, 베타 초대 메일 경로 확보 |
| RPL-464 | 할 일 | [V2-P2] 베타 신청을 Owner가 승인하면 일회용 초대 메일로 가입까지 |
| RPL-447 | 할 일 | [V2-P1 선행] 계정 상태 최소 모델, 정지 계정을 V2 경로에서 차단 |
| RPL-171 | 완료 (하위 작업) | 한 줄 설치와 자동 최신화 |
| RPL-350 | 완료 | 사람마다 하네스 동작을 고르는 설정 목록과 기본값 정리 |

- 디자인 Primary 후보 검색 (JQL: 홈페이지·랜딩·온보딩·디자인 + oh-my-ai): **정확히 맞는 기존 이슈 없음.**
  - 가장 가까운 것(참고용, Primary 아님):
    - RPL-453 (완료): 빈 화면·온보딩·소개 화면에만 장식 그래픽 허용 (Finance FE 맥락 추정, 대상 제품 확인 필요)
    - RPL-444 (할 일): 디자인 제작·검수를 AI가 같은 기준으로 하도록 Skill 1개와 역량 지도
    - RPL-503 (완료): 디자인 Skill이 화면 종류별 design-system 사례를 찾게 하는 색인
    - RPL-445 (완료, 하위): Finance FE 홈 빈 화면 디자인 검증
- 디자인 관련 이슈 대부분이 Finance FE 맥락이다. oh-my-ai 제품 디자인으로 바로 쓰기는 어렵다. 새 이슈 제안이 필요하다(티켓 먼저 제안 원칙).

## 8. 문서 vs 코드 Drift, UNKNOWN

Drift
1. `remote-harness-client-check.md`(master)는 "인증은 고정 Bearer 하나, OAuth 없음"이라고 쓴다(상단 서버 조건). 그러나 코드에는 OAuth 모드가 있다: `server/src/lambda.mjs:75` "OAuth 모드: 토큰 검사는 verifyAccess가 맡는다", `lambda.mjs:214` verifyAccess 없으면 misconfigured. 둘 다 master에 있다. 두 문서·코드 중 최신 상태를 정하지 않으면 화면 문구가 틀어진다.
2. `knowledge-mcp-tools.md`는 "Draft, 구현 승인 아님"이지만 `knowledge_resolve`는 코드에 구현되어 있다(`knowledge-resolve.mjs:155`). 상태는 "읽기 구현됨, 쓰기 Draft"로 나눠 써야 한다.
3. `remote-harness-server.md`의 "설치기·훅·MCP 연결 설정 로컬" 목표 구조는 `install.sh`와 `capabilities/`로 일부 구현되어 있다. 원격 MCP 설정 자동화는 코드에 없다.
4. dev vs master: `origin/dev`(38a0d9a8112c7740ae4d0012325c1c1126740d52)는 master의 조상이 아니다. dev에만 있는 파일 중 `docs/architecture/jira-work-item-hierarchy.md`는 master에도 있다. 다른 차이는 조사 안 함.
5. platform-services의 `dev`는 베타·초대 코드가 없다. Jira RPL-464·426은 "V2"로 표기되고 `ops` 브랜치나 다른 레포 설계에 있을 수 있다 (UNKNOWN, 확인 안 함).

UNKNOWN (확인 못 함)
- Claude 웹 커스텀 커넥터의 OAuth 등록 방식 (CIMD/DCR) 현재 지원 여부. 문서에 "원문 403" 기록.
- Claude 웹에서 `knowledge_resolve` 실제 호출 성공 여부 (NOT_RUN).
- MCP 함수 URL 실제 배포 상태와 헬스 응답.
- platform-services의 `dev_ai_access` 부여 주체와 상태 저장소 (`account-policy.mjs`가 읽는 필드 출처).
- 베타 신청·초대·SES 발송의 실제 구현 레포 (platform-services dev, platform-infra main에 없음; 다른 브랜치 미조사).
- platform-infra 다른 브랜치(`RPL-201-ecs-wake` 등)의 wake 세부 동작.
- 로컬 설치 시나리오 실행 결과 (테스트 실행 생략).

확인 범위 밖 (다른 Worker 담당): Confluence 기획, 기존 디자인 파일.
