// node email/send/make-send-templates.mjs : 발송 코드가 값만 채우는 완성 서식을 send/devai/에 만든다(Dev AI, 한국어).
// 렌더는 기존 render.mjs만 쓴다. 자리표시와 같은 모양의 임시 값으로 렌더한 뒤 그 값만 {{이름}}으로 바꾼다.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderEmail } from "../render.mjs";

const here = dirname(fileURLToPath(import.meta.url));
export const OUT = join(here, "devai");

// 임시 값. CHANGED_AT은 실제 값(yyyy-MM-dd HH:mm)과 길이·띄어쓰기가 같아야 줄바꿈과 미리보기 길이가 같다.
export const SLOTS = { CODE: "ZQXJKV", MINUTES: 1437, LOGIN_ID: "QZLOGINQZ", APP_NAME: "QZAPPQZ", CHANGED_AT: "9876-54-32 10:98" };

const code = (v) => ({ codeLength: 6, code: v.CODE, expiresMinutes: v.MINUTES });
const verify = (v) => ({ method: "code", ...code(v) });
// slots: 자리표시별로 HTML·글자 본문에 나오는 횟수 [html, text]. subject가 없으면 렌더러 제목을 쓴다.
// 가입 인증번호를 뺀 4종은 현재 발송 코드의 제목을 그대로 쓴다(제품 결정).
export const MAILS = {
  "verify-code-ko": { type: "verify", art: "cid:devai-verify", vars: verify, slots: { CODE: [1, 1], MINUTES: [2, 1] } },
  "verify-code-ko-noart": { type: "verify", textOf: "verify-code-ko", vars: verify, slots: { CODE: [1, 1], MINUTES: [2, 1] } },
  "password-reset-ko": { type: "password-reset", subject: "[Dev AI] 비밀번호 재설정 코드", vars: (v) => ({ loginId: v.LOGIN_ID, ...code(v) }), slots: { CODE: [1, 1], MINUTES: [2, 1], LOGIN_ID: [1, 1] } },
  "password-changed-ko": {
    type: "notice", subject: "[Dev AI] 비밀번호가 바뀌었어요", slots: { CHANGED_AT: [2, 1] },
    vars: (v) => ({ title: "비밀번호가 바뀌었어요", body: `${v.CHANGED_AT}(한국 시간)에 비밀번호가 바뀌었어요. 모든 기기에서 로그아웃되고 연결한 AI도 끊었어요. 이미 열려 있던 화면은 최대 30분 동안 보일 수 있어요. 직접 바꾸지 않았다면 바로 비밀번호를 다시 재설정하고 고객 지원에 알려 주세요.` }),
  },
  "google-notice-ko": {
    type: "notice", subject: "[Dev AI] 로그인 방법 안내", slots: {},
    vars: () => ({ title: "로그인 방법 안내", body: '이 이메일은 Google로 가입했어요. 비밀번호 없이 "Google로 계속"을 눌러 로그인하세요. 직접 요청하지 않았다면 이 메일을 무시하세요.' }),
  },
  "connect-code-ko": { type: "connect-code", subject: "[Dev AI] 연결 확인 코드", vars: (v) => ({ appName: v.APP_NAME, ...code(v) }), slots: { CODE: [1, 1], MINUTES: [2, 1], APP_NAME: [2, 2] } },
};

export function renderMail(name, values) {
  const m = MAILS[name];
  const options = m.art ? { variant: "premium", artSrc: m.art } : { variant: "premium" };
  const r = renderEmail({ product: "devai", type: m.type, locale: "ko", vars: m.vars(values), options });
  return { ...r, subject: m.subject ?? r.subject };
}

// 반환: { 파일 이름: 내용 }. 자리표시 개수가 다르거나 임시 값이 남으면 멈춘다.
export function buildTemplates() {
  const files = {};
  const subjects = {};
  for (const [name, m] of Object.entries(MAILS)) {
    const r = renderMail(name, SLOTS);
    const mark = (s) => Object.entries(SLOTS).reduce((t, [k, v]) => t.replaceAll(String(v), `{{${k}}}`), s);
    const html = mark(r.html);
    const text = mark(r.text);
    for (const k of Object.keys(SLOTS)) {
      const want = m.slots[k] ?? [0, 0];
      const got = [html, text].map((s) => s.split(`{{${k}}}`).length - 1);
      if (got.join() !== want.join()) throw new Error(`${name} ${k}: 자리표시 개수가 다름 (${got} / ${want})`);
    }
    if (mark(r.subject) !== r.subject) throw new Error(`${name}: 제목에 자리표시가 있음`);
    files[`${name}.html`] = html;
    if (m.textOf) {
      if (files[`${m.textOf}.txt`] !== text) throw new Error(`${name}: 글자 본문이 ${m.textOf}와 다름`);
    } else {
      files[`${name}.txt`] = text;
      subjects[name] = r.subject;
    }
  }
  files["subjects.json"] = JSON.stringify(subjects, null, 2) + "\n";
  const sha = (b) => createHash("sha256").update(b).digest("hex");
  const art = "../../art/devai-verify.png";
  files.SHA256SUMS = [...Object.entries(files).map(([n, b]) => `${sha(b)}  ${n}`), `${sha(readFileSync(join(OUT, art)))}  ${art}`].join("\n") + "\n";
  return files;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  mkdirSync(OUT, { recursive: true });
  const files = buildTemplates();
  for (const [name, body] of Object.entries(files)) writeFileSync(join(OUT, name), body, "utf8");
  console.log(`${Object.keys(files).length} files -> send/devai/`);
}
