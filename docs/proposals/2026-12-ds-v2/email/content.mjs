// 유형별 콘텐츠·번역(ko/en)과 변수 스키마. 제품별 복제 없이 제품 이름·링크만 vars로 받는다.
// 인증번호 길이·유효시간은 정책이 아니라 호출자가 넘기는 변수다. 시안에서는 예시 값만 쓴다.
// 블록 종류: title, body, code, cta, notice, info, meta, link. render.mjs가 같은 블록을 HTML과 Plain Text로 만든다.

// 미리보기 문구: 본문 앞에서 120자 안에 들어가는 문장까지만 쓴다. 첫 문장이 더 길면 낱말 사이에서 줄이고 줄임표를 붙인다.
const PREVIEW_MAX = 120;
function previewText(body) {
  if (body.length <= PREVIEW_MAX) return body;
  const ends = [...body.matchAll(/[.!?](?=\s|$)/g)].map((m) => m.index + 1).filter((end) => end <= PREVIEW_MAX);
  if (ends.length) return body.slice(0, ends.at(-1));
  const head = Array.from(body.slice(0, PREVIEW_MAX - 1)).filter((ch) => !/^[\ud800-\udfff]$/.test(ch)).join("");
  return `${head.replace(/\s+\S*$/, "")}…`;
}

export const LOCALES = ["ko", "en"];

// 변수 스키마 타입: line(한 줄 텍스트), text(여러 줄 본문 허용 안 함, 개행 거부), int(범위), code(영숫자), https(허용 호스트 옵션)
export const TYPES = {
  // 인증 유형 하나. vars.method: "code"(인증번호형) | "link"(링크형). 한 이메일에 두 방식을 동시에 넣지 않는다.
  // codeLength·expiresMinutes·verifyUrl은 제품 계약에서 받는다. 렌더러는 기본값을 정하지 않는다.
  verify: {
    label: { ko: "이메일 인증", en: "Email verification" },
    schema: {
      method: { type: "enum", values: ["code", "link"], required: true },
      codeLength: { type: "int", min: 4, max: 10, requiredIf: { method: "code" } },
      code: { type: "code", requiredIf: { method: "code" } },
      verifyUrl: { type: "https", requiredIf: { method: "link" } },
      expiresMinutes: { type: "int", min: 1, max: 1440, required: true },
      supportContact: { type: "line", max: 120, required: false },
    },
  },
  // 비밀번호 재설정 코드. 실제 발송은 번호형뿐이라 링크 입력을 두지 않는다(누르면 바로 바뀌는 링크를 넣지 않는 계약).
  "password-reset": {
    label: { ko: "비밀번호 재설정", en: "Password reset" },
    schema: {
      loginId: { type: "line", max: 255, required: true },
      codeLength: { type: "int", min: 4, max: 10, required: true },
      code: { type: "code", required: true },
      expiresMinutes: { type: "int", min: 1, max: 1440, required: true },
      supportContact: { type: "line", max: 120, required: false },
    },
  },
  // 외부 앱 연결 확인 코드. appName은 등록된 앱의 고정 이름만 넘긴다(요청에서 받은 값 금지). 승인 링크 입력을 두지 않는다.
  "connect-code": {
    label: { ko: "외부 앱 연결 확인", en: "App connection check" },
    schema: {
      appName: { type: "line", max: 60, required: true },
      codeLength: { type: "int", min: 4, max: 10, required: true },
      code: { type: "code", required: true },
      expiresMinutes: { type: "int", min: 1, max: 1440, required: true },
      supportContact: { type: "line", max: 120, required: false },
    },
  },
  welcome: {
    label: { ko: "가입 환영", en: "Welcome" },
    schema: {
      displayName: { type: "line", max: 40, required: false },
      ctaUrl: { type: "https", required: false },
    },
  },
  "beta-invite": {
    label: { ko: "베타 초대", en: "Beta invite" },
    schema: {
      inviteUrl: { type: "https", required: true, fragment: "#t=" },
      expiresHours: { type: "int", min: 1, max: 168, required: true },
      supportContact: { type: "line", max: 120, required: true },
    },
  },
  "security-alert": {
    label: { ko: "보안 알림 (새 기기 로그인)", en: "Security alert (new device sign-in)" },
    schema: {
      eventTime: { type: "line", max: 60, required: true },
      deviceName: { type: "line", max: 80, required: true },
      locationText: { type: "line", max: 80, required: false },
      actionUrl: { type: "https", required: false },
    },
  },
  notice: {
    label: { ko: "일반 알림·리마인더", en: "General notice / reminder" },
    schema: {
      title: { type: "line", max: 80, required: true },
      body: { type: "line", max: 300, required: true },
      ctaLabel: { type: "line", max: 24, required: false },
      ctaUrl: { type: "https", required: false },
    },
  },
};

// 문구. 해요체, 금지어(서버·세션·토큰·요청·응답·데이터 보존·중복) 없음. 의미 단위 줄바꿈은 CSS keep-all로 처리.
const COPY = {
  verify: {
    ko: {
      code: {
        subject: (v, s) => `${s} 이메일 인증번호 안내`,
        preheader: (v) => `인증번호는 ${v.expiresMinutes}분 안에 입력해 주세요.`,
        title: () => "인증번호를 입력해 주세요",
        body: (v, s) => `${s} 가입을 마무리하려면 아래 인증번호를 입력해 주세요.`,
        codeLabel: () => "인증번호",
        info: (v) => [["유효시간", `${v.expiresMinutes}분`]],
        notice: () => "본인이 요청하지 않았다면 이 메일을 무시해 주세요. 인증번호는 다른 사람에게 알려주지 마세요.",
      },
      link: {
        subject: (v, s) => `${s} 이메일 인증 안내`,
        preheader: (v) => `이메일 인증은 ${v.expiresMinutes}분 안에 마쳐 주세요.`,
        title: () => "이메일 주소를 인증해 주세요",
        body: (v, s) => `아래 버튼을 누르면 ${s} 이메일 인증이 완료돼요.`,
        cta: () => "이메일 인증하기",
        info: (v) => [["유효시간", `${v.expiresMinutes}분`]],
        fallback: () => "버튼이 열리지 않으면 아래 주소를 브라우저 주소창에 붙여 넣어 주세요.",
        notice: () => "본인이 요청하지 않았다면 이 메일을 무시해 주세요.",
      },
    },
    en: {
      code: {
        subject: (v, s) => `${s} email verification code`,
        preheader: (v) => `Enter the code within ${v.expiresMinutes} minutes.`,
        title: () => "Enter your verification code",
        body: (v, s) => `Enter the code below to finish signing up for ${s}.`,
        codeLabel: () => "Verification code",
        info: (v) => [["Valid for", `${v.expiresMinutes} minutes`]],
        notice: () => "If you did not request this, you can ignore this email. Do not share this code with anyone.",
      },
      link: {
        subject: (v, s) => `${s} email verification`,
        preheader: (v) => `Verify within ${v.expiresMinutes} minutes.`,
        title: () => "Verify your email address",
        body: (v, s) => `Tap the button below to finish verifying your email for ${s}.`,
        cta: () => "Verify email",
        info: (v) => [["Valid for", `${v.expiresMinutes} minutes`]],
        fallback: () => "If the button does not open, paste this address into your browser.",
        notice: () => "If you did not request this, you can ignore this email.",
      },
    },
  },
  // 큰 제목은 사실만 적는다. 요청하지 않은 사람에게 행동을 시키지 않도록 입력 안내는 본문에 둔다.
  // 코드 이름은 이용자가 입력하는 화면의 말(재설정 코드, 확인 코드)과 같게 둔다. 제목·미리보기에 코드·아이디를 넣지 않는다.
  "password-reset": {
    ko: {
      subject: (v, s) => `${s} 비밀번호 재설정 코드 안내`,
      preheader: (v) => `재설정 코드는 ${v.expiresMinutes}분 동안 쓸 수 있어요.`,
      title: () => "비밀번호 재설정 코드예요",
      body: (v, s) => `${s} 비밀번호 재설정 화면에 아래 코드를 입력해 주세요.`,
      codeLabel: () => "재설정 코드",
      info: (v) => [["로그인 아이디", v.loginId, true], ["유효시간", `${v.expiresMinutes}분, 새 코드를 받으면 이전 코드는 쓸 수 없어요`]],
      notice: (v, promise) => `직접 요청하지 않았다면 이 메일을 무시해 주세요. 비밀번호는 바뀌지 않아요. ${promise ? `${promise} ` : ""}코드는 다른 사람에게 알려주지 마세요.`,
    },
    en: {
      subject: (v, s) => `${s} password reset code`,
      preheader: (v) => `The reset code is valid for ${v.expiresMinutes} minutes.`,
      title: () => "This is your password reset code",
      body: (v, s) => `Enter the code below on the ${s} password reset screen.`,
      codeLabel: () => "Reset code",
      info: (v) => [["Login ID", v.loginId, true], ["Valid for", `${v.expiresMinutes} minutes. A new code replaces this one`]],
      notice: (v, promise) => `If you did not request this, you can ignore this email. Your password will not change. ${promise ? `${promise} ` : ""}Do not share this code with anyone.`,
    },
  },
  "connect-code": {
    ko: {
      subject: (v, s) => `${s} 연결 확인 코드 안내`,
      preheader: (v) => `확인 코드는 ${v.expiresMinutes}분 동안 쓸 수 있어요.`,
      title: () => "연결 확인 코드예요",
      body: (v, s) => `${v.appName}에서 ${s}를 연결하려면 ${s} 연결 화면에 아래 코드를 입력해 주세요.`,
      codeLabel: () => "확인 코드",
      info: (v) => [["연결할 앱", v.appName, true], ["유효시간", `${v.expiresMinutes}분, 새 코드를 받으면 이전 코드는 쓸 수 없어요`]],
      notice: () => "직접 요청하지 않았다면 코드를 입력하거나 다른 사람에게 알려주지 마세요. 코드를 입력하고 연결을 허용하기 전에는 연결되지 않아요.",
    },
    en: {
      subject: (v, s) => `${s} connection code`,
      preheader: (v) => `The connection code is valid for ${v.expiresMinutes} minutes.`,
      title: () => "This is your connection code",
      body: (v, s) => `To connect ${s} in ${v.appName}, enter the code below on the ${s} connection screen.`,
      codeLabel: () => "Connection code",
      info: (v) => [["App", v.appName, true], ["Valid for", `${v.expiresMinutes} minutes. A new code replaces this one`]],
      notice: () => "If you did not request this, do not enter this code or share it with anyone. Nothing is connected until you enter the code and allow the connection.",
    },
  },
  welcome: {
    ko: {
      subject: (v, s) => `${s}에 오신 것을 환영해요`,
      preheader: (v, s) => `${s} 가입이 완료됐어요.`,
      title: (v, s) => (v.displayName ? `${v.displayName}님, ${s}에 오신 것을 환영해요` : `${s}에 오신 것을 환영해요`),
      body: () => "가입이 완료됐어요. 지금 바로 시작해 보세요.",
      cta: () => "시작하기",
      notice: () => "가입한 적이 없다면 이 메일을 무시해 주세요.",
    },
    en: {
      subject: (v, s) => `Welcome to ${s}`,
      preheader: (v, s) => `Your ${s} account is ready.`,
      title: (v, s) => (v.displayName ? `Welcome to ${s}, ${v.displayName}` : `Welcome to ${s}`),
      body: () => "Your account is ready. Start whenever you like.",
      cta: () => "Get started",
      notice: () => "If you did not sign up, you can ignore this email.",
    },
  },
  "beta-invite": {
    ko: {
      subject: (v, s) => `${s} 베타 초대 안내`,
      preheader: (v) => `베타 신청이 승인됐어요. 링크는 ${v.expiresHours}시간 동안 유효해요.`,
      title: () => "베타 신청이 승인됐어요",
      body: () => "아래 버튼을 눌러 가입을 이어서 진행해 주세요.",
      plainBody: () => "아래 링크에서 가입을 이어서 진행해 주세요.",
      cta: () => "가입 이어가기",
      info: (v) => [["유효시간", `${v.expiresHours}시간, 한 번만 사용할 수 있어요`]],
      notice: () => "신청하지 않으셨다면 이 메일을 무시해 주세요.",
      contact: (v) => `문의: ${v.supportContact}`,
    },
    en: {
      subject: (v, s) => `${s} beta invitation`,
      preheader: (v) => `Your beta request was approved. The link is valid for ${v.expiresHours} hours.`,
      title: () => "Your beta request was approved",
      body: () => "Use the button below to continue signing up.",
      plainBody: () => "Use the link below to continue signing up.",
      cta: () => "Continue signing up",
      info: (v) => [["Valid for", `${v.expiresHours} hours, single use`]],
      notice: () => "If you did not request access, you can ignore this email.",
      contact: (v) => `Contact: ${v.supportContact}`,
    },
  },
  "security-alert": {
    ko: {
      subject: (v, s) => `${s} 보안 알림`,
      preheader: (v) => `${v.eventTime}에 새 기기에서 로그인했어요.`,
      title: () => "새 기기에서 로그인했어요",
      body: (v) => `${v.eventTime}에 ${v.deviceName}에서 로그인했어요.`,
      info: (v) => [["시간", v.eventTime], ["기기", v.deviceName], ...(v.locationText ? [["위치", v.locationText]] : [])],
      cta: () => "계정 확인하기",
      notice: () => "본인이 아니라면 비밀번호를 바꾸고 로그인한 기기를 확인해 주세요.",
    },
    en: {
      subject: (v, s) => `${s} security alert`,
      preheader: (v) => `New device sign-in at ${v.eventTime}.`,
      title: () => "New device sign-in",
      body: (v) => `Your account was signed in at ${v.eventTime} from ${v.deviceName}.`,
      info: (v) => [["Time", v.eventTime], ["Device", v.deviceName], ...(v.locationText ? [["Location", v.locationText]] : [])],
      cta: () => "Review account",
      notice: () => "If this was not you, change your password and review the devices you signed in on.",
    },
  },
  notice: {
    ko: {
      subject: (v) => v.title,
      preheader: (v) => previewText(v.body),
      title: (v) => v.title,
      body: (v) => v.body,
      cta: (v) => v.ctaLabel || "자세히 보기",
    },
    en: {
      subject: (v) => v.title,
      preheader: (v) => previewText(v.body),
      title: (v) => v.title,
      body: (v) => v.body,
      cta: (v) => v.ctaLabel || "View details",
    },
  },
};

// Visual Slot 그래픽 라벨(유형명). 이미지가 막혀도 보이는 텍스트이며 문구 정책이 아니라 그래픽 라벨이다.
export const KICKER = {
  verify: { ko: "이메일 인증", en: "Email verification" },
  welcome: { ko: "가입 환영", en: "Welcome" },
  "beta-invite": { ko: "베타 초대", en: "Beta invite" },
  "security-alert": { ko: "보안 알림", en: "Security alert" },
  notice: { ko: "알림", en: "Notice" },
};

// 공통 문구(발신처·푸터)
export const FOOTER = {
  ko: (s) => `이 메일은 ${s}에서 자동으로 보냈어요.`,
  en: (s) => `This email was sent automatically by ${s}.`,
};

// 번호 하나를 전달하는 유형. 인증번호형 verify와 같은 블록 구성을 쓴다(검증은 render.mjs).
export const CODE_TYPES = ["password-reset", "connect-code"];

// 유형별 블록 구성. 반환: { subject, preheader, blocks[] }
export function composeContent(type, locale, vars, serviceName, resetPromise = "") {
  const c = type === "verify" ? COPY.verify[locale][vars.method] : COPY[type][locale];
  const s = serviceName;
  const blocks = [];
  if (CODE_TYPES.includes(type) || (type === "verify" && vars.method === "code")) {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    // 본문에 앱 이름이 들어가는 연결 확인만 긴 이름의 줄바꿈을 허용한다.
    blocks.push({ kind: "body", text: c.body(vars, s), breakable: type === "connect-code" });
    blocks.push({ kind: "code", label: c.codeLabel(), code: vars.code });
    blocks.push({ kind: "info", rows: c.info(vars) });
    blocks.push({ kind: "notice", text: c.notice(vars, resetPromise) });
  } else if (type === "verify") {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    blocks.push({ kind: "body", text: c.body(vars, s) });
    blocks.push({ kind: "cta", label: c.cta(vars), url: vars.verifyUrl });
    blocks.push({ kind: "link", text: c.fallback(vars), url: vars.verifyUrl });
    blocks.push({ kind: "info", rows: c.info(vars) });
    blocks.push({ kind: "notice", text: c.notice(vars) });
  }
  if (type === "welcome") {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    blocks.push({ kind: "body", text: c.body(vars, s) });
    if (vars.ctaUrl) blocks.push({ kind: "cta", label: c.cta(vars), url: vars.ctaUrl });
    blocks.push({ kind: "notice", text: c.notice(vars) });
  } else if (type === "beta-invite") {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    blocks.push({ kind: "body", text: c.body(vars, s), plain: c.plainBody(vars, s) });
    blocks.push({ kind: "cta", label: c.cta(vars), url: vars.inviteUrl });
    blocks.push({ kind: "info", rows: c.info(vars) });
    blocks.push({ kind: "notice", text: c.notice(vars) });
    blocks.push({ kind: "meta", text: c.contact(vars) });
  } else if (type === "security-alert") {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    blocks.push({ kind: "body", text: c.body(vars, s) });
    blocks.push({ kind: "info", rows: c.info(vars) });
    blocks.push({ kind: "notice", text: c.notice(vars) });
    if (vars.actionUrl) blocks.push({ kind: "cta", label: c.cta(vars), url: vars.actionUrl });
  } else if (type === "notice") {
    blocks.push({ kind: "title", text: c.title(vars, s) });
    blocks.push({ kind: "body", text: c.body(vars, s) });
    if (vars.ctaUrl) blocks.push({ kind: "cta", label: c.cta(vars), url: vars.ctaUrl });
  }
  if ((type === "verify" || CODE_TYPES.includes(type)) && vars.supportContact) blocks.push({ kind: "meta", text: `${locale === "ko" ? "문의" : "Contact"}: ${vars.supportContact}` });
  return { subject: c.subject(vars, s), preheader: c.preheader(vars, s), blocks };
}
