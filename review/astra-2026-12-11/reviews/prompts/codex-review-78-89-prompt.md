Preflight: senior 1회 완료

역할: 독립 검수자(Reviewer). 코드는 읽기만 한다. 수정·커밋·push·PR 댓글은 하지 않는다. GitHub 읽기(gh api GET)는 허용한다.
실행 구조: 이 세션(솔 미드)은 계획·분배·종합만 한다. 아래 A·B·C 하위작업은 Terra Low 에이전트로 병렬 처리한다. 하위 세션·예약 생성 금지.

대상 (HEAD SHA 고정 — 다른 SHA를 보면 BLOCKED로 끝낸다)
- A: ranikun-labs/carelog-fe #78, base dev, HEAD 8055131eb4a636b97f61f4a80f5b423c1bf01bf6
  가입: 이메일 하나만 받고 userId로 보냄. 로그인: 라벨 "이메일", 형식은 강제하지 않음. 비밀번호 보기 토글 추가.
- B: ranikun-labs/finance-harness-fe #89, base dev, HEAD d3fff2b0c27747988007a64a4371f251bd28948d
  /auth/login과 /auth/signup 분리. 로그인 칸 type=email. 72바이트 검사. #88을 대체.

검수 등급: 아직 정식 서비스가 아니라 개발 중이고, 실제 사용자 계정도 없다(Owner 확인). 그래서 일반 검수로 1라운드만 한다. 아래 의심점 1·2는 기존 계정 보호와 운영 데이터 문제가 아니므로 MAJOR로 세지 않는다. NOTE로만 적는다. 안전 경계를 넘지 않는 공격적 우회 시나리오는 범위 밖이다.

병렬 분할 (서로 독립)
- A 하위작업: #78 diff 검수
- B 하위작업: #89 diff 검수
- C 하위작업: BE 계약 대조 (carelog-be, finance-harness-be의 가입·로그인 userId 검증 규칙: 길이, 허용 문자, 대소문자, 중복 판정)

반드시 확인할 의심점
1. B: 로그인 type=email 때문에 브라우저가 이메일이 아닌 기존 ID 로그인을 막는가? 막으면 기존 계정이 잠기므로 MAJOR(안전 경계 또는 데이터 접근 손실)로 판단한다. A는 형식을 강제하지 않는데 B만 강제하는 불일치도 적는다.
2. A·B: 이메일을 userId로 보낼 때 BE의 userId 제약(길이, '@'와 '.' 허용, 대소문자 정규화)을 통과하는가? 대소문자 차이로 같은 사람이 계정을 두 개 만들 수 있으면 MAJOR(중복 생성)다.
3. B: 72바이트 검사가 UTF-8 기준으로 맞는가? 초과하면 서버를 호출하지 않는가?
4. B: /auth 리다이렉트가 원래 가려던 화면(복귀 state)을 유지하는가? OAuth-first 드라이버의 /auth 동작이 바뀌지 않았는가?
5. A·B: 보기 토글의 aria-pressed·aria-label이 맞는가? 비밀번호가 로그·URL·저장소에 남지 않는가?
6. B가 #88의 문구 변경을 빠짐없이 포함하는가? (#88을 닫아도 되는지 판단)

테스트: 각 레포에서 관련 테스트를 한 번만 돌린다(vitest의 auth와 AppRouter 관련 파일). 돌릴 수 없으면 NOT_RUN으로 적는다. 다시 돌리지 않는다.
시간 제한: 목표 25분. 40분이 되면 그때까지 본 결과로 마감한다.

판정 기준: MAJOR는 4가지만 센다(안전 경계 우회 / 데이터 손실·덮어쓰기 / 중복 실행·생성 / 거짓 성공). 나머지는 MINOR 또는 NOTE로 적는다. 검수는 1라운드만 한다.

출력 (한국어, PR별)
- 판정: MERGE_READY / CHANGES_REQUIRED / BLOCKED
- Finding 표: 심각도 | 파일:줄 | 문제 | 재현 방법 | 고칠 방향
- 테스트 결과(PASS / FAIL / NOT_RUN)와 실행한 명령
- #88을 닫아도 되는지: 예 / 아니오와 근거
