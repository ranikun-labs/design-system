# 외부 검수 지적 조치 대장 (findings closure)

- 대상 검수: `ab54fcc635ca419975a2884ea1c756b6f06a3eb6` 에 대한 외부 검수 (판정 CHANGES_REQUIRED, BLOCKER 0 / MAJOR 4 / MINOR 5 / NOTE 2)
- 조치 기준 HEAD: 이 커밋 직전 HEAD(`ab54fcc635ca419975a2884ea1c756b6f06a3eb6`)에서 파생된 보완 커밋. 최종 SHA는 PR 본문에 고정한다.
- 상태: `FIXED`(조치 완료) / `UNKNOWN`(확인 못 함) / `NOT_RUN`(실행하지 않음, 사유 기재)
- 파일:줄은 `research/devai-art-direction-2026-12-11/` 기준이다.

| Finding ID | 조치 | 파일:줄 | 상태 | 근거 |
|---|---|---|---|---|
| MAJOR01 | v0.2는 `#stage`, v0.4는 `#product` 제품 영역만으로 같은 조건(1440x900, dsf 1, `?chrome=0`) 재측정. 제목·본문·CTA의 선택자와 실제 역할 명시, 글자 크기 종류·테두리·그림자·카드 수 재집계. 새 캡처 2장 추가. 이전 수치는 "범위 상이(폐기·이력)"로 표기 | `ours-analysis.md:7-60`, `measure-product.js`, `measure-product-out.json`, `v02-product-1440-top.png`, `v04-product-1440-top.png` | FIXED | v0.2 제목 30px·글자 크기 5종, v0.4 제목 52px·12종 (measure-product-out.json). 다크·375·1920 등은 NOT_RUN |
| MAJOR02 | 색 구간 면적 계산 스크립트와 원본 히스토그램 JSON 커밋. 양자화(>>5, 8단계), 채도·명도 기준, 중립 기준 2종(HSL, 크로마), PNG sha256 기록. `ours-analysis.md` 색 수치는 이 JSON에서만 인용 | `measure-color.py`, `color-histogram-product-1440.json`, `ours-analysis.md:18-36` | FIXED | 크로마 기준 무채색 v0.2 97.74% / v0.4 95.31%. 외부 레퍼런스 색 수치의 재계산은 NOT_RUN (원본 PNG 미보존) |
| MAJOR03 | 원인 분석을 확인된 사실 / 우선 검증 가설 / 미확인으로 재구성. "주된 원인" 단정 제거. 모델 원인은 상대 판단 불가로 표기 | `ours-analysis.md:60-84` | FIXED | 가설 A·B·C·D 분리. 모델 원인은 `[미확인]` 처리 |
| MAJOR04 | 지원 상태표를 정적 선언 / 설치 / 등록 / 인증 / 실제 호출 성공 독립 열로 분리. 각 칸에 근거 또는 NOT_RUN·UNKNOWN·BLOCKED. 401은 등록 성공 증거가 아님을 명시 | `product-research/w2-contracts.md:34-50` | FIXED | 실제 호출 성공은 모든 행 NOT_RUN (클라이언트 1회 호출 기록 없음) |
| MINOR01 | 요소별 선택자와 실제 역할 명시. 14px 문구는 푸터 저작권, Linear 15px 문구는 목업 내부 문구, Muse 12px 문구는 SMS 고지로 정정 | `ref-analysis.md:31,40,52` | FIXED | 본문 타이포 근거에서 제외 |
| MINOR02 | 색 구간 면적과 그래픽 객체 면적을 구분. 측정 조건에 "객체 면적 아님" 명시. HSL 81.8%와 중립 71.4%는 다른 지표로 분리 | `ref-analysis.md:5-8`, `:57-58`, `:68-71` | FIXED | 객체 단위 면적은 미측정 (UNKNOWN) |
| MINOR03 | "Finance와 동일 팔레트 사용"으로 표현. 차용 경위는 UNKNOWN으로 분리 | `ours-analysis.md:66`, `:80-82` | FIXED | 값 일치 사실만 기재 |
| MINOR04 | 세션 ID, 로컬 작업 경로, 업로드 원본 경로, 로컬 브랜치 이름, Jira cloud ID를 비식별화. `capture.js`는 출력 경로를 환경변수로 받고 프록시 기본값 제거 | `capture.js:3-4,46`, `product-research/w3-design.md:10-14`, `product-research/w4-lanes.md` 전반 | FIXED | 잔존 검사 결과는 아래 게이트 절 참조 |
| MINOR05 | 비교 실험 프로토콜을 README에 보존. Owner 최신 결정 반영(A 따뜻한 작업 노트 / B 컬러풀 라이트 프리미엄). GPT 제안(오브젝트 단일 변수, 100점 기준)은 "검수자 제안, 미채택/참고"로 기록 | `README.md:33-49` | FIXED (판정 기준 자체는 UNKNOWN, Owner 승인 전) | 판정 조건은 미확정으로 남김 |
| NOTE01 | 축약 SHA를 전체 SHA로 바꾸고 이동 가능한 참조를 근거에서 제외. platform-infra `origin/main`은 조사 시점 SHA가 기록되지 않아 UNKNOWN | `product-research/w2-contracts.md:5-8` | FIXED (platform-infra는 UNKNOWN) | oh-my-ai 23a414f…, 38a0d9a…, platform-services 03b4cee… 전체 SHA 기재 |
| NOTE02 | Slate는 기존 v0.1 기준의 임시안이며 최종 브랜드 색 확정과 분리 | `ours-analysis.md:118-121` | FIXED | 최적 색상 증거는 없음 |

## 잔여 MAJOR 2차 보완 (HEAD 1454f21 이후)

| Finding ID | 처리 | 근거 파일:줄 | 상태 | 확인 |
|---|---|---|---|---|
| MAJOR01 | 측정 셀렉터·영역·역할을 0절에 명시. v0.2 22px은 `header.app-head` 탐색 도구 제목 값이며 제품 지표가 아니라고 표시. 같은 스크립트·같은 원본으로 재실행해 산출 JSON과 PNG 2장이 커밋본과 바이트 동일함을 확인 | `ours-analysis.md:9-13`(영역), `:18-37`(재측정 표·재현), `ours-analysis.md:41`, `measure-product.js:4-18`, `measure-product-out.json` | FIXED | 재실행 diff 0, cmp 일치 (2026-12-14). 다크·375·1920·2560·Pretendard 실렌더는 NOT_RUN |
| MAJOR04 | 클라이언트 행을 문서 주장과 실행 증거로 분리. Claude 웹·Claude Code는 "문서상 가능(Owner 실행 필요)", 실제 호출 NOT_RUN. Codex는 UNKNOWN(조건부). ChatGPT 웹은 BLOCKED. 정적 선언과 401은 등록·호출 성공 근거가 아니라고 명시 | `product-research/w2-contracts.md:15`, `:18`, `:44-45`, `:49` (근거 원문: oh-my-ai `docs/architecture/remote-harness-client-check.md:17-20`) | FIXED | 실제 호출 성공 칸은 전 행 NOT_RUN 또는 BLOCKED |

## 게이트 및 검증 (조치 후)

- `bash verification/run-gate.sh`: exit 0 (check 112 PASS / 2 WARN, qa_static 96 PASS, interaction 259 PASS). `verification/gate-summary.md`는 실행 후 원본으로 복구.
- `sha256sum -c MANIFEST.sha256`: 통과 (복구 후 확인).
- 민감정보 검사(이메일 형식, 로컬 작업 경로 접두어, 업로드 경로 접두어, 세션 ID 형식): research 디렉터리 전체 0건 (커밋 직전 확인).
- 미실행(NOT_RUN): 자동 시크릿 스캐너, 외부 사이트 재캡처, 다크·375·1920 측정, Pretendard 실제 렌더.
- 조치 중 임시 파일 1건이 저장소 밖 루트에 생성됨(작성자 실수). 삭제 명령이 안전 검사에서 차단돼 삭제하지 못했다. 저장소에는 영향 없음.
