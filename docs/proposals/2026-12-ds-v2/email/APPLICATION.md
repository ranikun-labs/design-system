# 이메일 디자인 적용 추적

> 상태: 디자인 자산은 준비됨. 제품에 적용된 메일은 아직 0건이다. 이 문서는 발송이나 제품 연동을 승인하지 않는다.
> 확인일 2026-12-23. 기준(`origin/dev`, 읽기 전용): platform-services `537dca2`, oh-my-ai `5640821`, oh-my-ai-fe `a556a5b`, finance-harness-be `2ec8fec`, carelog-be `78acdc8`.

## 1. 지금 보내는 메일은 모두 글자 메일이다

- platform-services의 메일 클래스 3개는 본문에 글자(`Body.text`)만 넣는다. HTML 본문과 첨부는 없다.
- oh-my-ai의 `ses-sender.mjs`도 글자 본문(`Body.Text`)만 넣는다.
- finance-harness-be와 carelog-be에서는 SES·JavaMail 발송 코드를 찾지 못했다. 그래서 실사용 대상은 Dev AI뿐이다.
- 코드가 있다는 사실만 확인했다. 운영에서 실제로 켜져 있는지는 확인하지 못했다(UNKNOWN).

## 2. 메일별 입력값과 유형 판정

| 메일 | 발송 코드가 받는 값 | 유효시간 출처 | 맞는 유형 | 판정 |
|---|---|---|---|---|
| 가입 이메일 인증번호 | 인증번호(숫자 6자리), 유효시간(초) | 배포 설정값 | `verify` (`method: "code"`) | 기존 유형으로 된다 |
| 비밀번호 재설정 코드 | 로그인 아이디, 코드(숫자 6자리), 유효시간(초) | 서비스 코드 상수(600초) | `password-reset` | 새로 추가. 기존 `verify`는 "가입을 마무리하려면"이라 뜻이 틀리고 아이디를 담지 못한다 |
| 비밀번호 변경 알림 | 바뀐 시각 | 없음 | `notice` | 기존 유형으로 된다. `security-alert`는 새 기기 로그인 문구라 쓰면 안 된다 |
| Google 가입자 로그인 안내 | 없음 | 없음 | `notice` | 기존 유형으로 된다 |
| 외부 앱 연결 확인 코드 | 앱 이름(등록된 고정 이름), 코드(숫자 6자리), 유효시간(초) | 서비스 코드 상수(300초) | `connect-code` | 새로 추가. 기존 유형에는 어떤 앱의 연결인지 알릴 자리가 없다 |
| 베타 승인·초대 | 초대 링크(`#t=`), 유효시간(시간), 서비스 이름, 문의처 | 코드 상수(72시간) | `beta-invite` | 기존 유형으로 된다. 승인과 초대는 메일 1통이다 |
| 가입 미완료·재가입 안내 | 지금은 이메일 주소뿐이고 발송하지 않는다 | 없음 | 만들지 않음 | 계정 존재를 어디까지 알릴지와 발송 정책이 제품 결정 전이다. 결정되면 웹 주소(선택)와 확정 문구가 필요하다 |

- 재설정과 연결 확인은 번호형만 있다. 두 발송 코드 모두 누르면 바로 바뀌거나 승인되는 링크를 넣지 않는다고 적고 있어, 유형에도 링크 입력을 두지 않았다.
- 초를 분으로 바꾸는 일은 발송 코드가 한다. 번호 길이와 유효시간은 렌더러가 정하지 않는다.
- `welcome`, `security-alert`, `verify`의 링크형은 지금 대응하는 발송 코드가 없다.

## 3. 적용 추적

적용 상태는 담당 없음 / 대기 / 구현 중 / 병합됨 / 적용 확인됨 중 하나다. "적용"은 이 디자인의 HTML 메일이 나가는 것을 뜻한다. 관련 이슈: 내부 추적.

| 메일 | 유형 | 적용 대상(저장소·클래스) | 담당 | 적용 상태 | 검증 증거 |
|---|---|---|---|---|---|
| 가입 이메일 인증번호 | `verify` | platform-services `SesVerificationCodeSender` | 미정 | 담당 없음 | 시안 렌더·자동 검사만. 실제 수신 NOT_RUN |
| 비밀번호 재설정 코드 | `password-reset` | platform-services `SesPasswordResetMailer.sendCode` | 미정 | 담당 없음 | 시안 렌더·자동 검사만(`shots/types/`). 실제 수신 NOT_RUN |
| 비밀번호 변경 알림 | `notice` | platform-services `SesPasswordResetMailer.sendChanged` | 미정 | 담당 없음 | 실제 문구를 `notice`에 넣은 자동 검사. 실제 수신 NOT_RUN |
| Google 가입자 로그인 안내 | `notice` | platform-services `SesPasswordResetMailer.sendGoogleNotice` | 미정 | 담당 없음 | 위와 같음. 실제 수신 NOT_RUN |
| 외부 앱 연결 확인 코드 | `connect-code` | platform-services `SesConnectCodeMailer` | 미정 | 담당 없음 | 시안 렌더·자동 검사만(`shots/types/`). 실제 수신 NOT_RUN |
| 베타 승인·초대 | `beta-invite` | oh-my-ai `server/beta/ses-sender.mjs`, `mail-templates.mjs` | 미정 | 담당 없음 | 시안 렌더·자동 검사만. 실제 수신 NOT_RUN |
| 가입 미완료·재가입 안내 | 없음 | platform-services `VerificationCodeSender.notifyRegistrationNotCreated` | 제품 결정 필요 | 대기 | 없음 |

제품별 구분:

| 제품 | 실사용 대상 | 나머지 출력의 뜻 |
|---|---|---|
| Dev AI | `verify`(번호형), `password-reset`, `connect-code`, `notice`, `beta-invite` | 발송 코드가 없는 유형은 형식 확인용 |
| Finance | 없음 | 모두 형식 확인용. 문구 속 안내가 제품 동작과 맞는지 확인하지 않았다 |
| Carelog | 없음 | 모두 형식 확인용. 문구 속 안내가 제품 동작과 맞는지 확인하지 않았다 |

## 4. 적용할 때 발송 담당이 정할 것

- HTML을 만드는 방법. 렌더러는 JavaScript이고 platform-services 발송 코드는 Java라 그대로 부를 수 없다. HTML과 글자 본문을 함께 보내야 한다.
- 문구 차이. 재설정·연결 확인·초대 유형은 실제 메일과 뜻은 같지만 문장이 조금 다르다. 가입 인증번호 메일은 지금 영어 두 문장뿐이다.
- 재설정 메일의 "Dev AI는 코드를 물어보지 않아요"는 "코드는 다른 사람에게 알려주지 마세요"로 바꿔 담았다. 원래 문장이 꼭 필요하면 제품이 정한다.
- 언어 선택과 문의처. platform-services 발송 코드에는 두 입력이 없다.
- 초대 메일의 서비스 이름. 발송 코드는 설정값을 쓰고, 렌더러는 제품 프로필 이름을 쓴다. 두 값이 같은지 확인해야 한다.
