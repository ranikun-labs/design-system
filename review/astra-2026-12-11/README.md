# 외부 종합 검수 근거 패키지 (2026-12-11)

이 폴더는 외부 종합 검수자(Astra)가 저장소 원격(GitHub)에서만 읽고 판단할 수 있도록 묶은 근거 목록이다.
검수 목표는 세 가지다. 디자인 체계 문서가 실제 제품 판단에 쓸 만한지, Finance·Carelog 시안이 방향 승인 근거를 갖췄는지, oh-my-ai 무료 Private Beta의 작업 흐름 UX가 맞는 방향인지 확인하는 것이다.

- 이 폴더는 로컬 전용 원본이 아니라 원격에 올릴 사본이다. 로컬 경로·계정 정보·이메일은 모두 지웠다(아래 "개인정보 처리" 참고).
- 이 README 자체는 "정본"이 아니다. 정본은 design-system 저장소의 `AI_START_HERE.md`, `docs/`, `tokens/`, `verification/`이다.
- 코드·문서만 보고 시각 품질을 추정하지 않는다. 시각 판단은 아래 대표 캡처와 HTML을 직접 열어 본 사람의 판정으로만 쓴다.

## 1. 대표 캡처와 HTML (먼저 볼 것)

| 제품 | 시안 | 파일 (이 폴더 기준) | 비고 |
|------|------|------------------|------|
| Finance | v0.5.1 (Direction Pilot 최신) | `finance/v0.5.1/index.html`, `finance/captures/v0.5-result-1440-light.png`, `finance/captures/v0.5-result-375-dark.png` | 결과 화면 캡처 2장 |
| Finance | v0.4 (이전 기준) | `finance/v0.4/index.html`, `finance/captures/v0.4-company-1440.png`, `finance/captures/v0.4-market-375.png` | 비교 기준 |
| Carelog | v0.5 최종 (cl04) | `carelog/v0.5-final/index.html`, `carelog/captures/cap-1440-light.png`, `carelog/captures/cap-1440-dark.png`, `carelog/captures/cap-375-light.png`, `carelog/captures/cap-375-dark.png`, `carelog/captures/cap-375-detail-record-light.png` | 1440·375, Light·Dark |
| Carelog | v0.5 승인본 (78e1) | `carelog/v0.5-approved/index.html` | Owner가 시각 방향을 승인한 원본 |
| devai(oh-my-ai) | v0.4 | `devai/v0.4/index.html`, `devai/captures/v0.4-cap-home-1440.png`, `devai/captures/v0.4-cap-landing-1440.png`, `devai/captures/v0.4-cap-home-375.png`, `devai/captures/v0.4-cap-landing-375.png` | 랜딩·홈 캡처 |

## 2. 자료 표

구분 값: 승인 정본 / 연구 후보 / 시안 / 검증 / 검수 기록 / 로컬 전용 patch.
sha256은 이 폴더에 **실제로 들어간 파일**의 앞 12자리다. 개인정보 치환을 거친 파일은 원본 해시가 다르다(비고 참고).
이 폴더 안 파일은 상대경로로 본다. 커밋 후 SHA 고정 URL은 PR이 없으므로 브랜치 HEAD 기준(`claude/astra-design-review`)으로 연다.

| 구분 | 제품 | 파일 | sha256 | 비고 |
|------|------|------|--------|------|
| 승인 정본 (시각 방향 승인, 구현 승인 아님) | Carelog | `carelog/v0.5-approved/index.html` | 78e1d0d8d328 | Owner 시각 방향 승인본. 구현 승인은 별도 |
| 시안 (최종) | Carelog | `carelog/v0.5-final/index.html` | d21e72501438 | cl04. 원본 해시 동일 |
| 시안 (중간) | Carelog | `carelog/v0.5-cl03/index.html` | 8369dc412c89 | cl03(= 01-final). 최종 전 결함 수정본 |
| 시안 (실패 사례) | Carelog | `carelog/v0.5-cl01-failed/wireframes.html`, `direction.md` | ca2c0c8f8622 | 실패 사례. direction.md에 실패 이유 |
| 시안 (v0.4) | Carelog | `carelog/v0.4/index.html` | d52c7af02f1b | 원본 024d4ed8c4ca. 개인정보 치환 후 해시 |
| 시안 (최종 후보) | Finance | `finance/v0.5.1/index.html` | be06aedd105c | Direction Pilot v0.5.1 |
| 시안 (v0.5) | Finance | `finance/v0.5/index.html` | 49c4e6c1ed6a | v0.5 원본. v0.5.1 보존본(`v05-original`)과 해시 동일 |
| 시안 (v0.4) | Finance | `finance/v0.4/index.html` | 45cd1248da4d | 비교 기준 |
| 데이터 명세 | Finance | `finance/decision/finance-data-display-spec.md` | (md) | 수치 표현 규칙 |
| 판정 근거 | Finance | `finance/decision/closure-01-pilot-closure-v05.md`, `closure-02-direction-skill-v2.md`, `closure-03-case-pattern-unverified.md`, `closure-04-handoff.md`, `closure-05-next-pilots.md` | (md) | v0.5 종료 판단과 미검증 패턴 |
| 비교 근거 | Finance | `finance/decision/reference-vs-v03.md`, `finance/decision/direction-effect.md`, `finance/decision/reference-observation.md` | (md) | 참고 제품 관찰(외부 캡처 없음) |
| 검증 | Carelog | `carelog/verify/cl03-verify.md`, `carelog/verify/cl04-verify.md` | (md) | cl03·cl04 측정 결과 |
| 검증 | Carelog | `carelog/verify/wireframe-visual-regression-case.md`, `carelog/verify/contract-candidates.md` | (md) | 와이어 회귀 사례, 계약 후보 |
| 연구 후보 (우리 분석) | 공통 | `research/01-confluence-research-draft.md`, `research/02-skill-and-jira-proposal.md`, `research/research-README.md` | (md) | 외부 사이트 화면 캡처 없이 우리 분석만 |
| 기준 v0.1 (승인된 기준선) | devai | `devai/v0.1/ranikun-product-baseline.html`, `devai/v0.1/baseline-handoff.md` | 4da55e635703 | 원본 a26099a380 |
| 시안 v0.2 | devai | `devai/v0.2/index.html` | c69f8d34f52f | 원본 41953eef829b |
| 시안 v0.4 | devai | `devai/v0.4/index.html`, `devai/v0.4/BRIEF-v04.md`, `devai/v0.4/NOTES.md` | c71970a2df54 | 원본 607a5d5e5aa0 |
| 원격 정본 (design-system) | 공통 | 아래 3절 링크 | (원격) | origin/dev 기준 |
| 로컬 전용 patch | 공통 | `harness/local-only-unpushed/0001-docs-rules.patch`, `harness/local-only-unpushed/0001-docs-Carelog-2026-11-24-16-10.patch` | (patch) | c4baa86·5ebe4cf. 원격 미푸시 |
| 패치 | 공통 | `harness/patches/0001-docs-rules-v2.patch`, `harness/patches/0001-radius-align.patch` | (patch) | 반경 정합, 근거 작성 규칙 v2 |
| 인계 기록 | 공통 | `harness/handoff/devai-design-enforcement.md`, `harness/handoff/devai-addendum-execution-cases.md`, `harness/handoff/ranikun-carelog-direction.md` | (md) | Dev AI 강제 규칙 초안, 실행 사례 |
| 검수 프롬프트 | 공통 | `reviews/prompts/*-prompt.md` (12개) | (md) | 요청 원문. 결과 아님 |
| 검수 결과 | Finance | `finance/decision/review-v05-result.md`, `finance/decision/delta-v05-result.md`, `finance/decision/delta-r1-result.md` | (md) | 상세 3절 |
| 검수 결과 | 공통 | `reviews/results/design-review-v03-result.md`, `reviews/results/design-review-v04-result.md` | (md) | 3개 제품 v0.3·v0.4 디자인 검수 |
| 검수 결과 | 공통 | `reviews/results/batch1-summary-result.md` | (md) | 묶음 1 종합 |

비공개 제외 목록은 6절.

## 3. 원격 정본 (SHA 고정 링크)

design-system 저장소는 비공개다. 링크를 열려면 저장소 읽기 권한이 있는 계정으로 로그인해야 한다.

| 대상 | 고정 기준 | 링크 |
|------|-----------|------|
| 작업 기준 (origin/dev) | `8bf6fad5157e17f92fd11c175819dbccbce035f3` | `https://github.com/ranikun-labs/design-system/blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/AI_START_HERE.md` |
| 디자인 규칙 목록 | 위와 같음 | `.../blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/docs/rules/README.md` |
| 사례 목록 | 위와 같음 | `.../blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/docs/cases/README.md` |
| 토큰 | 위와 같음 | `.../blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/tokens/README.md` |
| 검증 게이트 | 위와 같음 | `.../blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/verification/run-gate.sh` |
| 버전·변경 기록 | 위와 같음 | `.../blob/8bf6fad5157e17f92fd11c175819dbccbce035f3/VERSION`, `.../CHANGELOG.md` |
| 기준선 v0.1·v0.2 (product-design) | `8bb7896aea551516415e4e67d56f3d820bcc00a2` (branch `claude/product-design-v02`) | `https://github.com/ranikun-labs/design-system/blob/8bb7896aea551516415e4e67d56f3d820bcc00a2/pilots/product-design-baseline/README.md` |
| PR #50 (Art Direction 분석) | PR head는 `02da23913126df143ad27c5718e60f40fef30d7b`(gh 확인). 브랜치 `claude/devai-art-direction-analysis`는 `ab54fcc635ca419975a2884ea1c756b6f06a3eb6` | `https://github.com/ranikun-labs/design-system/pull/50` |
| oh-my-ai 디자인 검사기·스킬 (master) | `a85046cceb12002aa5cf77353f7008fe8c66f4ff` | `https://github.com/ranikun-labs/oh-my-ai/blob/a85046cceb12002aa5cf77353f7008fe8c66f4ff/scripts/design-evidence-check.mjs`, `.../skills/design/SKILL.md` |

원격에서 찾지 못한 항목은 "원격 미발견"으로 적는다. 현재 확인된 것은 없다.
`claude/rpl-494-case-index`(`db509051`), `claude/rpl-507-design-ci`(`b53818af`), `claude/rpl-507-fail-probe`(`cd593344`)는 원격 브랜치로 존재한다. 이 패키지에서 별도로 열어 검토하지 않았다.
oh-my-ai 원격 브랜치 `claude/rpl-503-design-case-index`(`8fe452ba`)와 `feat/RPL-444-design-evidence-check`(`50ecaa05`)에도 디자인 관련 파일이 있으나 이번 패키지에서 열지 않았다.

## 4. 이전 검수 결과 요약

| 검수 | 대상 | 판정 | Finding 종결 | 비고 |
|------|------|------|--------------|------|
| 디자인 검수 v0.3 (`reviews/results/design-review-v03-result.md`) | 3개 제품 v0.3 | 정보는 정확하나 블록 무게가 같은 문서형 목업 | UNKNOWN (후속 검수 대조 필요) | 검수자·대상 SHA 미확인 |
| 디자인 검수 v0.4 (`reviews/results/design-review-v04-result.md`) | 3개 제품 v0.4 7화면 | 필수 BLOCKER·MAJOR 0건, 상용 제품으로 읽힘 | UNKNOWN | "시장 상위권 완성도"에는 마감 결함 남음 |
| Finance 검수 v0.5 (`finance/decision/review-v05-result.md`) | Finance v0.5 | 계약 위반 BLOCKER·MAJOR 없음 | 아래 delta로 이어짐 | 비교 한계: 현재 화면은 수치 없는 fixture, 새 시안은 합성 수치 |
| Finance Delta v0.5 (`finance/decision/delta-v05-result.md`) | Finance v0.5 | READY_FOR_OWNER | 1줄 수정 권고 | BLOCKER·MAJOR 0 |
| Finance Delta R1 (`finance/decision/delta-r1-result.md`) | Finance v0.5.1 | READY_FOR_OWNER | 1440 출처 줄 말줄임 지적은 닫힘 | 375 고지 줄바꿈 MINOR 1건은 알려진 한계 |
| 묶음 1 종합 (`reviews/results/batch1-summary-result.md`) | 규칙 v1.1 초안 + 앱 2개 | 묶음 상태 BLOCKED(날짜 결정 1건) | UNKNOWN | 눈 확인 항목은 NOT_RUN |
| Codex 검수 #71·#75·#75-77·#78-89·#86, Delta #71·#73 | carelog-fe·finance-harness-fe PR | 결과 원문 미발견 (UNKNOWN). 이 폴더에는 요청 프롬프트만 있다 | UNKNOWN | `reviews/prompts/` 참고 |
| Fable·Astra 전략·컨셉·반응형 검토 | design-system·Carelog 컨셉 | 결과 원문 미발견 (UNKNOWN) | UNKNOWN | 프롬프트만 `reviews/prompts/` |
| 외부 GPT Art Direction 검수 (ab54fcc 대상) | design-system PR #50 | 결과 로컬 미발견 (UNKNOWN) | UNKNOWN | 원격 PR 댓글 확인 필요 |
| 원격 인계 문서 (`handoff/FABLE_REVIEW.md`, `SOL_REVIEW.md`, `DELTA_REVIEW_rc2.md`, `FINDING_CLOSURE_rc2.md`) | design-system origin/dev | 이번 작업에서 본문 미검토 (UNKNOWN) | UNKNOWN | 원격 링크만 확인 |

## 5. 현재 상태: 가능한 일, 이번 변경, 아직 안 되는 일

현재 가능한 일:
- 디자인 문서·토큰·검증 게이트를 원격 기준으로 읽고 재현할 수 있다(6절 검증 결과).
- Carelog 시안은 Owner가 시각 방향을 승인했다(v0.5 승인본). 구현은 승인되지 않았다.
- Finance 시안은 Direction Pilot v0.5.1까지 READY_FOR_OWNER 판정을 받았다. 제품 적용은 하지 않았다.

이번 변경:
- 근거 패키지 추가(이 폴더). 제품 코드, 토큰 값, 규칙 본문은 바꾸지 않았다.

아직 안 되는 일:
- 제품 구현 반영, 운영 반영은 하지 않았다.
- Dev AI 비교 제작은 방향 승인 대기 중이라 시작하지 않았다.
- RPL-516 수신은 확인되지 않았다.
- Jira 디자인 티켓은 아직 만들지 않았다.

Owner 결정 (이미 내려진 것):
- Carelog v0.5 시각 방향 승인. 구현 승인은 아니다.
- oh-my-ai는 무료 Private Beta로 간다. 작업 흐름 이야기형 UX·IA를 채택한다.
- oh-my-ai 시각 방향과 브랜드 색은 미확정이다.
- 반경 16/10은 2026-11-24 승인값을 그대로 쓴다.

진행 중 변경:
- design-system PR #50은 외부 검수 대기 중이다.
- `c4baa86`, `5ebe4cf`는 로컬 전용 커밋이다. 원격에 없다. 이 패키지에는 patch로만 들어 있다.
- 로컬 전용 커밋 `c4baa86`은 "근거 인용이 잘려 규범을 두 번 고친 문제를 막도록 사실 근거 작성 기준을 더함"이다. `5ebe4cf`는 "Carelog 반경 서술을 2026-11-24 승인 값(16/10)과 맞춤"이다.

## 6. 검증 결과와 NOT_RUN

검증 명령: `bash verification/run-gate.sh` (design-system 저장소, 로컬 HEAD = origin/dev `8bf6fad`). 실행 1회.

| 항목 | 결과 |
|------|------|
| 전체 게이트 | 종료 코드 0 (GATE exit 0) |
| 체크 요약 | PASS 112 / FAIL 0 / ERROR 0 / NOT_RUN 0 / MISSING 0 / WARN 2 |
| 토큰 비교 (TASK1) | 조합 6개 모두 실패 0, DTCG→CSS 누락 0, 해석 오류 0 |
| 글자 간격·굵기 (TASK1b) | 108 검사 FAIL 0 |
| 대비 (TASK2) | 36쌍 × 6조합 216 검사. 실제 실패 0, 알려진 한계 1건 |
| 알려진 한계 | carelog-b Light compact의 `brand.strong` 글자 on `brand.subtle` 4.46:1 (기준 4.5:1 미달). Carelog 계약상 글자 금지 조합으로 예외 추적. RPL-463·RPL-468 |
| 하드코딩 리터럴 (TASK3) | 142건: 예외 97, 알려진 부채 45, 미분류 0 |
| 원시값 노출 (TASK4) | 30개 파일 검사, 노출 0 |
| 계약 문구 | PASS 48 / 48 |
| QA 정적 검사 | PASS 96 / FAIL 0 |
| 상호작용 검사 | PASS 259 / FAIL 0 |
| 실행 후 복구 | 게이트가 바꾼 `verification/gate-summary.md`는 `git checkout --`으로 되돌림. 다른 변경 없음 |
| 무결성 | `sha256sum -c MANIFEST.sha256 --quiet` 통과 |

NOT_RUN (이번에 하지 않은 것):
- 키보드 조작 검증: NOT_RUN. 이유: 자동 검사 범위 밖이며 사람이 해야 함.
- 스크린리더(음성 안내) 검증: NOT_RUN. 이유: 실기기 필요.
- 실사용자 평가: NOT_RUN. 이유: 사용자 모집 전이다.
- Pretendard 웹폰트 미설치 환경의 렌더 확인: NOT_RUN. 이유: 이번 실행에서 폰트 유무별 렌더를 비교하지 않았다. 실제 글자 폭·줄바꿈은 다를 수 있다.
- 실기기(iOS·Android, Capacitor) 렌더: NOT_RUN. 이유: 이 작업 범위 밖.
- 외부 사이트 캡처와 권리 확인: NOT_RUN. 이유: 제외함(7절).
- 원격 Codex·Fable·Astra 검수 결과 원문 재확인: UNKNOWN. 이유: 로컬에 원문이 없음.

## 7. 제외 자료와 이유

- 외부 사이트 화면 캡처(pickle, muse, linear, granola, 토스, 쓰론, 앤트위키): 저작권과 공개 범위 문제로 제외. 우리 분석 문서만 `research/`에 넣었다.
- ZIP 원본 묶음 (finance-direction-pilot-v05, v051, carelog-v05-final, design-main, 보존 ZIP 등): 통째로 넣으면 검수 범위를 벗어나므로 제외. 필요한 파일만 꺼내 넣었다.
- `astra-v11-appendix.md`: design-system 원격 문서의 사본이라 중복이어서 제외. 원격 링크로 대체.
- 중간본 `finance-direction-pilot-v05/06-preserved` 및 `v05-original` 보존 ZIP: 중복이라 제외. 해시(49c4e6c1…)로 동일함을 확인했다.
- 개인 정책 파일, 계정 설정, 인증 토큰, 개인 작업 경로: 제외.
- 로컬 작업 디렉터리·사설 저장소 목록: 제외. 필요한 저장소 이름만 3절 링크에 남겼다.
- 실명·계정 식별자: 제외 또는 치환.

## 8. 개인정보 처리 (redaction)

치환 규칙: 이메일 → `[redacted]`, 로컬 절대 경로(개인 작업 디렉터리 접두사) → `<local>`, 계정 식별자·토큰 값 → `[redacted]`.

치환 건수 (텍스트 파일 md·html·patch·json·js·css·txt 대상):
- 이메일: 17건 → `[redacted]`. (샘플 HTML의 예시 주소 `example.com`/`example.test`와 패치 작성자 주소 포함)
- 로컬 경로: 36건 → `<local>`.
- 계정 식별자(accountId 패턴 `712020:`): 0건 검출.
- 토큰(`Bearer`, `token=`, `ghp_`, `sk-`): 0건 검출.

치환으로 해시가 바뀐 파일 (원본 → 패키지):
- `carelog/v0.4/index.html`: 024d4ed8c4ca → d52c7af02f1b
- `devai/v0.1/ranikun-product-baseline.html`: a26099a3802c → 4da55e635703
- `devai/v0.2/index.html`: 41953eef829b → c69f8d34f52f
- `devai/v0.4/index.html`: 607a5d5e5aa0 → c71970a2df54

한계: 자동 검사는 이메일·계정 ID·경로·토큰 패턴만 본다. 실명은 자동 검사로 잡지 못했다(NOT_RUN). 커밋 전 사람 눈으로 한 번 더 본다.

## 9. 파일 규모와 검수 요청 범위

- 파일 수: 이 README 포함 80개 이하(79 + README). 용량 약 7MB(그 이하).
- 요청 범위: 디자인 체계 문서와 검증 결과, 시안 근거, 원격 정본과의 정합 여부.
- 범위 밖: 외부 사이트 원본 화면 평가, 실사용자 평가 결과 추정, 제품 구현 적합성(코드 리뷰).
- 검수 요청에 "안전 경계를 넘지 않는 공격적 우회 시나리오는 범위 밖"을 포함한다.
- 검수 결과는 검수 대상 HEAD SHA에 고정한다. 그 뒤 HEAD가 바뀌면 바뀐 범위만 Delta 재검수한다.
