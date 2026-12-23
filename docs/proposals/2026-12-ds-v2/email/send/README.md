# 발송용 완성 서식 (Dev AI, 한국어)

> 상태: 발송 담당이 가져다 쓸 서식이다. 아직 어떤 제품 메일에도 적용되지 않았고, 이 폴더가 발송을 승인하지 않는다.
> 발송 코드 기준: platform-services `origin/dev` `3e1aaec`(읽기 전용).

서버에서 렌더러를 부르지 않는다. `devai/`의 파일을 서버 리소스로 넣고, 발송 코드는 `{{이름}}` 자리에 값만 채운다. 한국어 서식만 있다. 지금 발송 코드에는 언어 입력이 없다.

## 1. 메일별 파일과 자리표시

| 메일 | 파일(`devai/`) | 자리표시(HTML / 글자 본문 횟수) | 제목 | 붙일 곳(platform-services) |
|---|---|---|---|---|
| 가입 인증번호 | `verify-code-ko.html`, `.txt` | `{{CODE}}` 1/1, `{{MINUTES}}` 2/1 | Dev AI 이메일 인증번호 안내 | `SesVerificationCodeSender.send` |
| 가입 인증번호(그림 없음) | `verify-code-ko-noart.html`, 글자 본문은 위와 같음 | 위와 같음 | 위와 같음 | 위와 같음 |
| 비밀번호 재설정 코드 | `password-reset-ko.html`, `.txt` | `{{CODE}}` 1/1, `{{MINUTES}}` 2/1, `{{LOGIN_ID}}` 1/1 | [Dev AI] 비밀번호 재설정 코드 | `SesPasswordResetMailer.sendCode` |
| 비밀번호 변경 알림 | `password-changed-ko.html`, `.txt` | `{{CHANGED_AT}}` 2/1 | [Dev AI] 비밀번호가 바뀌었어요 | `SesPasswordResetMailer.sendChanged` |
| Google 가입자 안내 | `google-notice-ko.html`, `.txt` | 없음 | [Dev AI] 로그인 방법 안내 | `SesPasswordResetMailer.sendGoogleNotice` |
| 외부 앱 연결 확인 코드 | `connect-code-ko.html`, `.txt` | `{{CODE}}` 1/1, `{{MINUTES}}` 2/1, `{{APP_NAME}}` 2/2 | [Dev AI] 연결 확인 코드 | `SesConnectCodeMailer.send` |

- 제목은 `devai/subjects.json`에도 있다. 재설정, 변경 알림, Google 안내, 연결 확인의 제목은 지금 발송 코드의 "[Dev AI] …"를 그대로 쓴다. 가입 인증번호만 디자인 제목을 쓴다.
- 파일 지문은 `devai/SHA256SUMS`에 있다. `devai/` 안에서 `sha256sum -c SHA256SUMS`로 확인한다.

## 2. 값의 형식

| 자리표시 | 값 | 받는 형식 | HTML 이스케이프 |
|---|---|---|---|
| `{{CODE}}` | 서버가 만든 번호 | 숫자 6자리. 앞자리 0을 지우지 않게 문자열로 다룬다 | 형식 검사로 충분 |
| `{{MINUTES}}` | 유효시간을 분으로 바꾼 값 | 양의 정수. 지금 발송 코드의 계산을 그대로 쓴다 | 형식 검사로 충분 |
| `{{LOGIN_ID}}` | 계정의 로그인 아이디 | 한 줄 글자, 줄바꿈·제어문자 없음 | **필요** |
| `{{APP_NAME}}` | 등록된 앱의 고정 이름. 요청에서 받은 값을 쓰지 않는다 | 한 줄 글자, 60자 이하, 줄바꿈·제어문자 없음 | **필요** |
| `{{CHANGED_AT}}` | 바뀐 시각(한국 시간) | `yyyy-MM-dd HH:mm`. "한국 시간" 글자는 서식에 들어 있다 | **필요**(형식이 고정이어도 같은 방법으로 처리) |

- 앱 이름은 60자 이하인지, 제어문자가 없는지 채우기 전에 검사한다. 서식에는 이 검사가 없다.
- 아이디 길이는 가입 규칙이 4~32자다. 서식은 255자까지 화면이 깨지지 않게 줄을 바꾸므로, 255자를 넘으면 채우지 않는다.
- 미리보기 화면의 10분은 예시다. 번호 길이, 유효시간, 발송 제한은 제품 정책이며 이 서식이 정하지 않는다.

## 3. 채우는 규칙

1. 값의 형식을 먼저 검사한다. 줄바꿈은 이스케이프로 막을 수 없으므로 여기서 거부한다.
2. HTML에는 `&`, `<`, `>`, `"`, `'`를 `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`로 바꾼 값을 넣는다. 글자 본문(`.txt`)에는 이스케이프하지 않은 값을 넣는다. 이스케이프하면 `&amp;` 같은 글자가 그대로 보인다.
3. 서식을 처음부터 끝까지 한 번만 훑어 바꾼다. 자리표시를 하나씩 차례로 바꾸면, 앱 이름에 `{{CODE}}`라는 글자가 있을 때 번호가 새어 들어간다. Java의 `replaceAll`처럼 `$`와 `\`를 특별하게 다루는 함수는 `Matcher.quoteReplacement`를 함께 쓴다.
4. 채운 결과에 `{{`가 남아 있으면 HTML을 보내지 않는다. 값 검사 실패, 서식 읽기 실패도 같다. 이때는 **지금의 글자 메일**을 대신 보낸다.
5. HTML과 글자 본문을 한 통에 함께 넣는다.
6. 제목에 번호, 아이디, 앱 이름, 이메일 주소를 넣지 않는다. 채운 HTML과 값은 저장하거나 로그에 남기지 않는다.

**두 번 보내지 않는다.** 글자 메일로 대신하는 판단은 SES를 부르기 전에만 한다. SES 호출이 실패하거나 결과를 모르면 글자 메일로 다시 보내지 않는다. 이미 접수된 메일과 겹칠 수 있다. 기존 실패 처리를 그대로 쓴다.

## 4. 그림

- 그림이 있는 서식은 `verify-code-ko.html` 하나다. 그림은 `../art/devai-verify.png`(107,533바이트)를 쓴다.
- 메일에 인라인으로 첨부한다. Content-ID는 HTML의 `cid:devai-verify`와 같은 `devai-verify`여야 한다.

```java
.attachments(Attachment.builder().contentId("devai-verify").fileName("devai-verify.png")
    .contentType("image/png").contentDisposition(AttachmentContentDisposition.INLINE)
    .rawContent(SdkBytes.fromByteArray(png)).build())
```

- `rawContent`는 바이트 배열을 바로 받지 않는다. `SdkBytes`로 감싸서 넘긴다.

- 이미지가 막히면 그림 줄이 접히고 `-noart` 서식과 같은 모습이 된다. 번호, 유효시간, 안내는 모두 글자라 그대로 읽힌다.
- 첨부 때문에 발송이 느려지거나 권한이 거부되면 `verify-code-ko-noart.html`을 쓴다. 제한 시간을 늘리거나 권한을 넓히지 않는다.
- 나머지 4종에는 그림이 없어 첨부가 필요 없다.

`preview.png`는 375px 폭의 브라우저 화면이다. 위에서부터 밝게, 어둡게, 이미지 차단이고, 왼쪽부터 1절 표의 순서다.

## 5. 지금 글자 메일과 다른 문구

- 비밀번호 변경 알림: 첫 문장이 "비밀번호가 바뀌었어요(시각, 한국 시간)."에서 "시각(한국 시간)에 비밀번호가 바뀌었어요."로 바뀐다. 큰 제목과 같은 문장이 반복되지 않게 했다. 나머지 문장은 같다.
- 비밀번호 재설정 코드: "Dev AI는 코드를 물어보지 않아요."를 그대로 두고, "코드는 다른 사람에게 알려주지 마세요."를 더했다.
- Google 가입자 안내: 문장은 같다.
- 가입 인증번호, 재설정 코드, 연결 확인 코드의 차이와 제품 확인 항목은 `../APPLICATION.md` 5절에 있다.

## 6. 다시 만들기와 시험

```
node make-send-templates.mjs
node --test send-templates.test.mjs
```

- 같은 렌더러에서는 다시 만들어도 같은 파일이 나온다. `devai/`의 파일은 손으로 고치지 않는다.
- 시험은 채운 결과가 렌더러의 직접 출력과 같은지, 자리표시가 남지 않는지, 위험한 문자가 이스케이프되는지, 제목과 미리보기에 번호가 없는지 확인한다.
- 실제 메일 앱 수신은 확인하지 않았다(NOT_RUN).
