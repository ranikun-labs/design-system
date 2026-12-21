Track M 조사 결과 (AI Product Design, 읽기 전용). 쓰기·설치·테스트 없음. 조사 기준일 2026-12-21.

## 요약
- 확실히 확인된 것: Amershi 등의 18개 가이드라인 제목과 4개 묶음, Claude Code 권한 모드 표, GitHub Copilot 리뷰 규칙, Microsoft Copilot Studio의 사람 확인 일시정지 규칙, Google PAIR 세 개 챕터 요약, Anthropic 평가 글의 등급 체계.
- 접근 실패 또는 확인 부족: Amershi 논문 원문 PDF, Google 워크시트 PDF, HAX Workbook 열 구조, Copilot Studio 도구별 승인 기능의 현재 출시 상태, 비동기 작업 취소의 공식 근거.
- 제품 계약은 평가하지 않았다. Shared AI 및 제품별 기술 계약을 바꾸자는 제안은 없다.

## 자료 목록 (ID, 확인 수준, 한계)

M1. Amershi, Weld, Vorvoreanu, Fourney, Nushi, Collisson, Suh, Iqbal, Bennett, Inkpen, Teevan, Kikin-Gil, Horvitz. "Guidelines for Human-AI Interaction." CHI 2019.
- URL: https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design/ (Microsoft Research 블로그. 18개 제목은 여기서 확인했다.)
- 확인 수준: 블로그 요약 수준. 논문 PDF(https://research.microsoft.com/%7Ehorvitz/Guidelines_Human_AI_Interaction.pdf)는 리다이렉트 후 원문 텍스트를 읽지 못했다. 사본 erichorvitz.com도 압축된 바이너리만 반환되었다. 접근 실패.
- 한계: 검색 요약에 따르면 49명의 실무자와 20개 제품 검증이라는 수치가 있으나 블로그 원문에서는 확인되지 않았다. 확인되지 않은 수치로 취급한다. 블로그는 평가 라운드 수와 제품 수를 밝히지 않는다. 가이드라인은 체크리스트가 아니고 UX와 엔지니어링 간 대화를 돕는 도구라고 명시되어 있다. GUI 제품 기준이며 음성 및 고위험(자율주행 등)에는 확장이 필요하다고 명시되어 있다. 원칙 대신 UI에서 관찰 가능한 항목으로 바꿨다고 밝힌다.

M2. Microsoft HAX Toolkit / HAX Workbook.
- URL: https://www.microsoft.com/en-us/haxtoolkit/workbook/ (페이지 요약 fetch)
- 확인 수준: 페이지 요약. 워크북 파일 자체는 열지 않았다.
- 절차(페이지 기준): (1) 기능에 해당하는 가이드라인 선택, (2) 고영향 가이드라인에 대해 UI·AI·데이터·엔지니어링 요구사항 추정, (3) 티셔츠 사이징으로 공수 추정, (4) 사용자 영향과 비용으로 우선순위 결정, (5) 진행 추적. 요구사항 정의 단계에서 UX·AI·프로젝트 관리·엔지니어링이 함께 참여한다.
- 한계: 열 이름(우선순위, 담당 역할 등)은 페이지에 명시되지 않았다. UNKNOWN.

M3. Google PAIR, People + AI Guidebook.
- URL: https://pair.withgoogle.com/guidebook-v2/ , https://pair.withgoogle.com/guidebook (메인 페이지는 제목만 있어 내용 없음)
- 확인 수준: 검색 요약. 챕터 6개와 워크시트 1:1 구조는 검색 결과에서 확인되었다. 챕터 이름 후보는 User Needs + Defining Success, Data Collection + Evaluation, Mental Models, Explainability + Trust, Feedback + Control, Errors + Graceful Failure. 여섯 번째 이름은 검색으로 확인했다. 라이선스는 CC BY-NC-SA 4.0 (검색 요약).
- 한계: 2판 패턴 카드(design patterns)의 본문은 확인하지 못했다. 워크시트 PDF는 열지 않았다.

M4. Google PAIR, Feedback + Control 챕터.
- URL: https://pair.withgoogle.com/chapter/feedback-controls/
- 확인 수준: 챕터 페이지 fetch 요약. 원문 전체가 아님. 워크시트 PDF는 미확인.
- 핵심 내용: 암묵적 피드백(행동 로그)과 명시적 피드백(의견)을 구분한다. 명시적 피드백의 선택지는 상호 배타적이고 전체를 포괄해야 한다. 사용자가 피드백이 무엇을 바꾸는지, 언제, 누구에게 가는지 알아야 한다. 모델 개선은 점진적이거나 지연될 수 있다고 설정한다. 통제권은 사용자가 과업을 즐기는지, 결과가 개인적인지, 위험이 큰지, 선호를 말로 설명하기 어려운지에 따라 달라진다. 옵트아웃, 수동 대체 경로, 선호 초기화를 제공한다. 워크시트 3개 연습: 피드백 정렬, 가치와 시점, 통제와 자동화 체크리스트(능력 범위, 민감 영역, 정확도 도달 시간, 고위험 여부, 인계·초기화 필요).
- 한계: 통제 수준을 정하는 공식은 없다.

M5. Google PAIR, Explainability + Trust 챕터.
- URL: https://pair.withgoogle.com/chapter/explainability-trust/
- 확인 수준: 챕터 페이지 fetch 요약.
- 핵심 내용: 설명은 사용자가 신뢰를 보정하도록 돕는다. 데이터 출처를 알려준다. 행동 시점에 결과 설명을 연결한다. 고위험 또는 저확신 상황에서 설명을 더 많이 한다. 확신도는 사용자 결정을 바꿀 때만 보여준다. 과신 또는 불신을 유발하면 숨긴다. 확신도 표시는 범주형(높음/중간/낮음, 기준선과 행동을 명시), 후보 목록형, 수치형으로 나뉜다. 수치형은 사용자가 확률을 이해한다고 가정하므로 위험하다고 명시한다. 신뢰는 시작, 성장, 유지, 회복 단계로 설계한다. 회복 단계에서는 복구 계획을 설명하고 사용자가 재발 방지를 위해 시스템을 가르칠 수 있게 한다.
- 한계: 워크시트 구체 절차는 PDF에 있으며 미확인.

M6. Google PAIR, Errors + Graceful Failure 챕터.
- URL: https://pair.withgoogle.com/chapter/errors-failing/
- 확인 수준: 챕터 페이지 fetch 요약.
- 핵심 내용: 오류 분류는 사용자가 인지하는 오류(맥락 오류, 실패 상태)와 인지하지 못하는 오류(무해한 우연, 배경 오류)로 나뉜다. 배경 오류는 품질 보증으로만 찾을 수 있다. 위험 요인은 사용자 경험 부족, 주의 분산, 낮은 시스템 확신, 건강·안전·금융 같은 고위험 영역이다. 실패 설계는 "안전하고 평범하며 제품의 자연스러운 일부"여야 하고, 취약점을 과도하게 설명하지 않는다. 회복 경로는 피드백 수단, 사용자 제어권 반환(맥락 제공 포함), 대안 제시, 나중에 재시도 안내, 모니터링이다.
- 한계: "Be accountable for errors" 패턴이 검색 결과의 패턴 페이지에는 있다고 나오지만, 챕터 페이지에는 없다. 불일치. 패턴 페이지 원문은 확인하지 못했다. UNKNOWN. 같은 검색에서 User Needs 워크시트의 precision·recall 안내(무엇을 최적화할지)가 언급되었지만 워크시트 원문은 열지 않았다.

M7. Claude Code 권한 모드 문서.
- URL: https://code.claude.com/docs/en/permission-modes , https://code.claude.com/docs/en/permissions
- 확인 수준: 공식 문서 fetch. 앞 100,000자 중심으로 읽었다(전체 약 130,000자). 원문 일부.
- 모드 6개: default(읽기 자동, 편집·셸·네트워크는 확인), acceptEdits(작업 디렉터리 내 편집과 흔한 파일 명령 자동, 외부 경로와 보호 경로는 확인), plan(계획 승인 전 편집 금지), auto(분류기가 위험하다고 판단한 행동만 차단. 안전을 보장하지 않는다고 명시), dontAsk(확인이 필요한 것은 거부), bypassPermissions(격리 환경에서만 사용하라고 명시).
- 핵심 규칙: 모드는 기본값이고 규칙(allow·ask·deny)을 위에 얹는다. deny는 bypassPermissions에서도 적용된다. allow 규칙은 bypassPermissions에서 효과가 없다. 어떤 모드에서도 자동 승인되지 않는 항목이 있다: ask 규칙이 걸린 도구, 사용자 상호작용이 필요한 도구(AskUserQuestion 등), 최초 외부 커넥터 파일 전송, 중요 경로 삭제(rm, rmdir). 작업 디렉터리 밖 읽기와 쓰기도 설정에 따라 차단된다. 셸 명령은 쓰기 차단이 적용되지 않으므로 샌드박스가 필요하다고 명시한다.
- 한계: 권한 평가 순서는 Agent SDK 문서 검색 요약에만 있다(PreToolUse hook, ask, deny, 모드, allow, canUseTool, PostToolUse). 원문 미확인.

M8. Claude Code hooks (PreToolUse, PermissionRequest).
- URL: https://code.claude.com/docs/en/hooks-reference , https://code.claude.com/docs/en/hooks-guide
- 확인 수준: 검색 요약만. 원문 미확인.
- 확인된 내용: 백그라운드 세션 이벤트 agent_needs_input, agent_completed는 에이전트 보기가 열려 있을 때만 발생한다는 검색 요약. 작업 취소 이벤트는 찾지 못했다. UNKNOWN.

M9. GitHub Docs, Copilot cloud agent의 PR 리뷰.
- URL: https://docs.github.com/en/copilot/how-tos/agents/copilot-coding-agent/reviewing-a-pull-request-created-by-copilot
- 확인 수준: 공식 문서 fetch 요약.
- 확인된 규칙: 완료 후 리뷰를 요청받으면 병합 전에 꼼꼼히 확인한다. .github/workflows/ 변경은 특히 주의한다. 필수 승인 규칙이 있으면 Copilot PR에 대한 승인은 필수 승인 수에 포함되지 않는다(다른 리뷰어 필요). 수정 요청은 @copilot 멘션 또는 브랜치 직접 push로 한다. 기본적으로 Copilot의 push에는 Actions 워크플로가 자동 실행되지 않는다. 사용자가 승인해야 실행된다. 관리자는 자동 실행을 허용하도록 설정할 수 있다. "Watch and fix" 기능(Agent Merge)은 실패한 워크플로, 충돌, 리뷰 피드백을 Copilot이 자동으로 고치게 한다. 쓰기 권한이 있는 사람의 댓글에만 응답한다.
- 한계: 다른 제한사항은 페이지에 명시되지 않았다.

M10. Microsoft Learn, Copilot Studio 컴퓨터 사용 에이전트의 사람 감독 (human supervision).
- URL: https://learn.microsoft.com/en-us/microsoft-copilot-studio/human-supervision-computer-use (updated 2026-10-21)
- 확인 수준: 공식 문서 fetch(원문 확인).
- 확인된 내용: 에이전트가 확인이나 추가 정보가 필요하면 지정된 검토자에게 이메일과 인라인 카드로 요청한다. 이메일 필드: 에이전트 이름, 도구 이름, 대화 링크, 요청 시한, 요청자, 입력 칸(확인형은 Yes 또는 No). 응답이 없으면 워크플로가 일시 정지되고 시한에 자동 중단된다. 검토자를 지정하지 않으면 세션이 일시 정지 시점에 실패한다. 사람 감독을 끄면 완전 자율이 되는 것이 아니고 여전히 멈춘다. 중요한 한계: 확률적 모델 행동이라 필요할 때 트리거되지 않거나 불필요하게 트리거될 수 있으므로 안전장치(fail-safe)로 믿지 말라고 명시한다. 검토자는 비밀번호, PIN, 카드 정보 등 민감 정보를 제출하지 말라고 안내한다. 응답은 감사 로그에 남을 수 있다. 지원 모델에 Claude 계열 모델(버전명 생략)가 포함된다. 프롬프트 주입 위험도 명시한다.

M11. Microsoft Learn, Request information (RFI) 액션.
- URL: https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information
- 확인 수준: 공식 문서 fetch(원문 확인).
- 확인된 내용: 흐름을 멈추고 지정된 검토자의 입력을 받은 뒤 진행한다. 여러 명에게 보내면 최초 응답만 사용되고 이후 응답은 처리되지 않는다. 입력 유형은 텍스트, 예/아니요, 이메일, 숫자, 날짜. 발송은 Outlook만 가능하고 테넌트 밖 사용자에게는 보낼 수 없다고 명시한다. 주의: 요청이 실행 환경 밖 사용자에게 갈 수 있다는 언급이 있다.

M12. Microsoft Copilot Studio 도구별 승인 게이트.
- URL: https://mc.merill.net/message/RM570434 (검색 결과에 있는 Message Center 항목, 직접 열지 않음)
- 확인 수준: 검색 요약만.
- 상태: 검색 요약에 따르면 개발 중, 목표 2026년 9월. 오늘은 2026-12-21이므로 출시 여부는 UNKNOWN.

M13. OpenAI ChatGPT agent 도움말.
- URL: https://help.openai.com/en/articles/11752874-chatgpt-agent
- 확인 수준: 검색 요약만. 원문 미확인.
- 내용(검색 요약): 높은 영향 행동에 사용자 확인, 로그인 필요 시 takeover 모드로 사용자가 가상 브라우저를 직접 조작(비밀번호는 채팅 대신 takeover 사용을 권장), takeover 중 스크린샷 미수집. 단, 한 버전에서는 ChatGPT agent가 더 이상 제공되지 않고 "ChatGPT Work"로 안내한다고 나온다. 상충. 현재 상태 UNKNOWN.
- 과거 Operator 관련 보도(Futurism 경유 Yahoo)는 주문 제출과 이메일 발송 같은 중요한 행동 전 승인을 요구했다고 보도한다. 2차 보도이며 확인 수준 낮음.

M14. Google PAIR Explainability와 Feedback은 M4, M5 참고.

M15. Bansal, Wu, Zhou, Fok, Nushi, Kamar, Ribeiro, Weld. "Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance." CHI 2021. DOI 10.1145/3411764.3445717. URL: https://arxiv.org/abs/2006.14779
- 확인 수준: 초록 수준(검색 요약). 전문 미확인.
- 확인된 내용: 세 데이터셋에서 AI 정확도가 사람과 비슷할 때 설명은 팀 정확도를 추가로 올리지 못했다. 설명은 AI 추천의 수락률을 올렸고, 그 추천이 맞는지와 무관했다. 단순 확신도 표시보다 설명의 이득이 크지 않았다고 보고한다.

M16. Buçinca, Malaya, Gajos. "To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-assisted Decision-making." CSCW 2021 (PACM HCI, CSCW1 article 188). DOI 10.1145/3449287. URL: https://arxiv.org/abs/2102.09692
- 확인 수준: 검색 요약 수준.
- 확인된 내용: 체크리스트, 진단 타임아웃, 대안 배제 요구 같은 인지 강제 장치(cognitive forcing function)가 단순 설명형 XAI보다 과의존을 줄였다. 하지만 없애지는 못했다. 효과는 사용자가 더 어렵고 덜 선호하고 덜 신뢰하는 조건에서 크다. 혜택은 욕구 인지(NFC) 높은 집단에 더 많이 갔다. 불일치: arXiv 초록은 N=199, CACM 기사는 200명이라 한다. 논문 본문으로 확인 필요.

M17. Lee & See. "Trust in Automation: Designing for Appropriate Reliance." Human Factors 46(1), 50-80. DOI 10.1518/hfes.46.1.50_30392.
- 확인 수준: 초록 수준(검색 요약). 전문 미확인.
- 확인된 내용: 사람이 자동화에 적절히 의존하지 못하는 것이 문제다. 신뢰가 능력과 맞는 상태를 보정된 신뢰(calibrated trust)라 한다. 과소신뢰는 disuse, 과신은 misuse로 이어진다.

M18. Anthropic Engineering, "Demystifying evals for AI agents."
- URL: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
- 확인 수준: 공식 글 fetch 요약(원문 전체 아님).
- 확인된 내용: 등급은 코드 기반(결정적, 빠르고 재현 가능하지만 주관적 과제에 약함), 모델 기반(루브릭, 쌍대 비교 등 비결정적, 사람 채점과 보정 필요), 사람(골드 스탠더드, 비쌈·느림) 세 가지다. 오프라인 평가는 개발 중 매 커밋 실행할 수 있지만 실사용 패턴과 어긋나면 잘못된 확신을 준다. 운영 모니터링은 사후적이다(문제가 사용자에게 먼저 도달). 권장 조합은 빠른 반복용 자동 평가, 실제 정답 확인용 운영 모니터링, 보정용 주기적 사람 검토다. 시작은 20~50개 과제로 충분하고, 실제 실패에서 만든다. 운영에서 실패를 평가 케이스로 전환한다. 검색 요약에 있는 pass@k, pass^k 지표는 fetch 결과에서 확인하지 못했다.

## 마지막 항목 보고

### (1) AI 기능 설계 시 확인 항목 최소 체크리스트 후보
근거 ID는 괄호 안에 적었다. 모두 후보이며 확정 기준이 아니다.
- 기능이 무엇을 할 수 있고 무엇을 할 수 없는지 사용자 화면에 보이는가. (M1 가이드라인 1)
- 얼마나 잘하는지 또는 불확실한지를 보여줄 때 어떤 결정이 바뀌는지 정의했는가. 확신도 표시가 결정을 바꾸지 않거나 과신·불신을 키우면 숨긴다. (M5, M15)
- 수치형 확률을 보여줄지 여부를 사용자 조사로 확인했는가. 수치형은 확률 이해를 가정하므로 위험하다. (M5)
- 틀렸을 때 무시, 수정, 되돌리기, 사람에게 넘기기 경로가 각각 있는가. (M1 틀렸을 때 묶음, M6)
- 고위험·외부 영향·비가역 행동 전에 확인 단계가 있는가. 확인 대상 행동과 확인 시점은 어디인가. (M7, M10, M11)
- 확인 요청에 행동, 이유, 대상 도구, 응답 방법, 시한, 요청자가 있는가. (M10)
- 사람 응답이 없을 때 대기와 자동 중단 정책이 있는가. (M10)
- 민감 정보(비밀번호, 카드 등)를 채팅이나 승인 응답으로 받지 않는가. (M10, M13 검색 요약)
- 권한 규칙은 기본 모드, 허용, 확인, 차단으로 분리되어 있고 차단은 모든 모드에 우선하는가. (M7)
- 감독을 끄거나 자동화하는 권한 변경이 별도 승인되는가. (M7, M10에서 감독 끄기가 완전 자율이 아니라는 점)
- 사용자 피드백이 무엇을 바꾸는지와 언제 반영되는지 알려주는가. (M4)
- 전역 설정과 옵트아웃이 있는가. (M1 가이드라인 17, M4)
- 설명을 추가했을 때 결과 정확도가 올랐는지, 아니면 단지 수락률만 올랐는지 측정하는가. (M15, M16)
- 오프라인 평가, 운영 모니터링, 사람 검토를 각각 맡기고 실패를 평가 케이스로 되돌리는가. (M18)

### (2) 비동기·승인·실패 상태별 UX·콘텐츠 패턴 후보
- 승인 대기 카드: 무엇을 하려는지, 왜 필요한지, 대상 도구와 대상 객체, 승인과 거절 버튼, 응답 시한, 요청자. 응답 칸은 예 또는 아니요처럼 단순하게 한다. (M10, M11)
- 대기 상태 후 자동 중단: 시한이 지나면 자동 중단되며 그 사실과 다시 시작 방법을 알린다. (M10)
- 중복 응답 충돌: 여러 사람에게 요청하면 최초 응답만 반영되고 나머지는 무시된다는 점을 요청 화면에 명시한다. (M11)
- 민감 입력 우회: 비밀번호 입력은 채팅이 아닌 별도 직접 입력 화면으로 넘긴다. 단, 이 패턴은 검색 요약 근거(M13)만 있다. (확인 수준 낮음)
- 실패 상태: 무엇이 안 됐는지, AI가 필요로 하는 입력이 무엇인지, 안전하고 평범한 문구로 쓰고, 대안 다음 단계를 준다. 재시도 시점이 있으면 알린다. (M6)
- 사용자 제어권 반환: 사람이 이어받을 때 필요한 맥락을 함께 준다. (M6)
- 진행과 취소: 1차 근거 없음. 취소 방식, 진행률 표시, 백그라운드 작업 취소에 대한 공식 자료를 찾지 못했다. UNKNOWN. 추가 조사가 필요하다.
- 상태 복구: 실패 후 피드백 수집, 같은 실패 반복 시 피드백 요청. (M6)

### (3) AI 보조 vs 사람 결정
- 근거가 있는 사람 결정 경계 후보:
  - 고위험(건강, 안전, 금융) 또는 사용자 경험이 부족한 상황에서는 설명과 확인을 더 많이 한다. (M5, M6)
  - 외부 발송, 결제, 삭제, 권한 변경처럼 비가역이거나 외부 영향이 있는 행동은 사람이 확인한다. (M7, M10)
  - 비밀번호와 민감 정보는 사람이 직접 입력한다. (M10, M13)
  - 코드 리뷰 병합은 사람 승인이 필요하며, Copilot의 자기 승인은 필수 승인 수에 포함되지 않는다. (M9)
- AI 보조 쪽 후보: 되돌릴 수 있는 작은 작업, 초안 생성, 반복 정리. 단, 확인 단계와 수정 경로가 있어야 한다.
- 확인된 사실이 아닌 추론: 위 경계는 근거 문서의 공통점에서 뽑은 후보다. 구체 기준(금액, 법적 책임 등)은 제품별 Owner가 결정한다.

### (4) 과설계 위험
- 18개 가이드라인을 체크리스트로 쓰지 말라는 원저자 명시(M1). 전부 적용하는 것은 과설계다.
- PAIR 가이드북은 6챕터와 워크시트 구조라 전부 수행하면 비용이 크다. 필요한 챕터만 고르는 방식이 맞다. (M3, M4)
- HAX Workbook은 티셔츠 사이징과 우선순위 매트릭스를 쓴다. 소규모 기능에는 과하다. (M2)
- 평가 체계는 처음부터 완벽할 필요가 없다. 20~50개 과제로 시작한다. (M18)
- 설명 추가가 정확도를 높인다고 가정하지 말라. 설명은 수락률만 올릴 수 있다. (M15)
- 확신도 표시 확대는 과신 또는 불신을 만들 수 있다. 사용자 조사 없이 넣지 않는다. (M5)
- 감독이 있으니 안전하다는 가정은 금지된 단언이다. 두 공식 문서 모두 사람 감독을 안전장치로 믿지 말라고 명시한다. (M7, M10)
- 독립 Skill이나 신규 Gate를 만드는 것은 이 조사 범위 밖이다. 기존 dev-main-flow와 senior 체계에 맞추는 것이 낫다는 것은 추론이다. 결정은 Main이 한다.

## 불일치와 미확인 목록
- Amershi 논문 원문: 접근 실패. 49명·20제품 수치는 검색 요약, 블로그에서 미확인. (M1)
- Google "Be accountable for errors" 패턴: 패턴 페이지 검색 요약에는 있으나 챕터 페이지에는 없다. UNKNOWN. (M6)
- Google 워크시트 PDF 본문: 미확인. (M3, M4, M5)
- Google 2판 패턴 카드 본문: 미확인. (M3)
- HAX Workbook 열 구조: 미확인. (M2)
- Copilot Studio 도구별 승인: 출시 상태 UNKNOWN. (M12)
- ChatGPT agent 제공 상태: 상충. UNKNOWN. (M13)
- Buçinca 표본 수: 199 vs 200 불일치. (M16)
- Claude Code 권한 평가 순서와 백그라운드 취소: 1차 근거 없음. UNKNOWN. (M7, M8)
- Anthropic 평가 글의 pass@k: 검색 요약만 있고 fetch 결과에서는 확인하지 못했다. (M18)

## 미사용 내용
- 사용자 제품 정책, 제품별 Shared AI 계약, 내부 문서는 열람하지 않았다. 검색어와 URL에 내부 정보를 넣지 않았다.