// node --test email/send/send-templates.test.mjs : 완성 서식에 값을 채운 결과가 렌더러 결과와 같은지 본다.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { escapeHtml, renderEmail, EmailTemplateError } from "../render.mjs";
import { MAILS, OUT, buildTemplates, renderMail } from "./make-send-templates.mjs";

const read = (n) => readFileSync(join(OUT, n), "utf8");
const txt = (n) => read(`${MAILS[n].textOf ?? n}.txt`);
const subjects = JSON.parse(read("subjects.json"));
// README의 채우기 규칙: 서식을 한 번만 훑어 바꾼다. 채운 값 안의 {{…}}는 다시 바꾸지 않는다.
const fill = (s, v, esc) => s.replace(/\{\{([A-Z_]+)\}\}/g, (all, k) => (k in v ? esc(String(v[k])) : all));
const VALUES = { CODE: "048291", MINUTES: 15, LOGIN_ID: "sample.user-01", APP_NAME: "Example AI", CHANGED_AT: "2026-01-02 03:04" };

test("서식 파일은 다시 만들어도 같고, 목록 밖 파일이 없다", () => {
  const files = buildTemplates();
  assert.deepEqual(readdirSync(OUT).sort(), Object.keys(files).sort());
  for (const [n, body] of Object.entries(files)) assert.equal(read(n), body, n);
});

test("가입 인증번호 서식은 먼저 인계한 파일과 바이트까지 같다", () => {
  const handoff = {
    "verify-code-ko.html": "aff9e8cdce4d90789432ffc70568cf01d6a345f6cc586e135c7bb3916fd458de",
    "verify-code-ko.txt": "40a5a062104923eea8dae779be987d7807bad5a801d1ef76a7f2be1a2dfb8812",
    "verify-code-ko-noart.html": "12ed01c94050e1a7eea5634a90a3ee18b680fca92dc93f75bb93bbe660ea8808",
    "../../art/devai-verify.png": "5e1bd81d8d1d169fb40e7da056a8a515855806743da98f9a2e9a2774a6ed0814",
  };
  for (const [n, sha] of Object.entries(handoff)) assert.equal(createHash("sha256").update(readFileSync(join(OUT, n))).digest("hex"), sha, n);
});

test("값을 채운 결과 = 직접 렌더한 결과, 자리표시 잔존 0", () => {
  for (const name of Object.keys(MAILS))
    for (const v of [VALUES, { ...VALUES, CODE: "999999", MINUTES: 1, LOGIN_ID: "a".repeat(32), APP_NAME: "가나다 Assistant" }]) {
      const real = renderMail(name, v);
      const html = fill(read(`${name}.html`), v, escapeHtml);
      const text = fill(txt(name), v, (x) => x);
      assert.equal(html, real.html, name);
      assert.equal(text, real.text, name);
      assert.equal(subjects[MAILS[name].textOf ?? name], real.subject, name);
      assert.ok(!(html + text).includes("{{"), `${name} 자리표시`);
    }
});

test("위험한 문자: HTML은 이스케이프하고 글자 본문은 그대로 둔다", () => {
  const evil = `<b a="1">A&B'$1\\{{CODE}}`;
  for (const [name, key] of [["password-reset-ko", "LOGIN_ID"], ["connect-code-ko", "APP_NAME"]]) {
    const v = { ...VALUES, [key]: evil };
    const html = fill(read(`${name}.html`), v, escapeHtml);
    assert.equal(html, renderMail(name, v).html);
    assert.ok(!html.includes("<b a=") && html.includes("&lt;b a=&quot;1&quot;&gt;A&amp;B&#39;$1\\{{CODE}}"));
    assert.equal(html.split(VALUES.CODE).length, 2, "값 안의 {{CODE}}가 번호로 바뀌지 않는다");
    assert.ok(fill(txt(name), v, (x) => x).includes(evil));
    // 줄바꿈은 이스케이프로 막을 수 없다. 렌더러도 거부하므로 발송 코드도 채우기 전에 거부한다.
    for (const bad of ["a\nb", "a\r\nb"]) assert.throws(() => renderMail(name, { ...VALUES, [key]: bad }), EmailTemplateError);
  }
});

test("재설정 메일은 제품이 유지하기로 한 문장을 그대로 담고, 다른 메일과 다른 제품에는 넣지 않는다", () => {
  const line = "Dev AI는 코드를 물어보지 않아요.";
  for (const name of Object.keys(MAILS)) for (const body of [read(`${name}.html`).replace(/<[^>]+>/g, ""), txt(name)]) assert.equal(body.includes(line), name === "password-reset-ko", name);
  assert.ok(txt("password-reset-ko").includes("코드는 다른 사람에게 알려주지 마세요."));
  for (const product of ["finance", "carelog"]) assert.ok(!renderEmail({ product, type: "password-reset", locale: "ko", vars: MAILS["password-reset-ko"].vars(VALUES) }).text.includes("물어보지"));
});

test("제목·미리보기에 번호·아이디·앱 이름이 없고, HTML에 링크·버튼·외부 주소가 없다", () => {
  for (const name of Object.keys(MAILS)) {
    const html = read(`${name}.html`);
    const head = html.match(/<title>(.*?)<\/title>/)[1] + html.match(/<div style="display:none[^>]*>(.*?)<\/div>/)[1] + subjects[MAILS[name].textOf ?? name];
    for (const k of ["CODE", "LOGIN_ID", "APP_NAME"]) assert.ok(!head.includes(`{{${k}}}`), `${name} ${k}`);
    assert.ok(!html.includes("<a ") && !html.includes("https://") && !html.includes("<script"), name);
    assert.equal((html.match(/<img/g) ?? []).length, MAILS[name].art ? 1 : 0, name);
  }
});

test("미리보기 문구는 완결된 문장으로 끝나고, 본문이 길어도 문장 중간에서 끊기지 않는다", () => {
  const pre = (html) => html.match(/<div style="display:none[^>]*>(.*?)<\/div>/)[1];
  for (const name of Object.keys(MAILS)) assert.match(pre(read(`${name}.html`)), /[.!?]$/, name);
  const changed = pre(read("password-changed-ko.html"));
  assert.ok(txt("password-changed-ko").includes(`${changed} `), "본문에 있는 문장을 그대로 쓴다");
  const notice = (body, locale = "ko") => renderEmail({ product: "devai", type: "notice", locale, vars: { title: "제목", body } }).preheader;
  assert.equal(notice("가".repeat(119) + "."), "가".repeat(119) + ".");
  assert.equal(notice("Version 1.5 is ready. " + "word ".repeat(30) + "end.", "en"), "Version 1.5 is ready.");
  // 첫 문장이 상한보다 길면 낱말 사이에서 줄이고 줄임표로 끊긴 것을 드러낸다.
  const long = notice("낱말 ".repeat(60) + "끝.");
  assert.ok(long.length <= 120 && long.endsWith("낱말…"), long);
  assert.equal(notice("가".repeat(200)), "가".repeat(119) + "…");
});
