#!/usr/bin/env node
// Offline test for the CI owner-approval gate (verification gate policy and its exception lists).
// Uses an injected fake GitHub API, so it never touches the network.
//
// Usage: node scripts/test-owner-approval.mjs
import { runCheck } from "./ci/check-owner-approval.mjs";

const REPO = "example/repo";
const PR = 1;
const HEAD = "a".repeat(40);
const OLD = "b".repeat(40);
const AUTHOR = "author-login";
const OWNER = "owner-login";
const OTHER = "other-login";
const PROTECTED = "verification/check.py";
const PER_PAGE = 100;

// Fake API: serves the PR object and paginated file / review lists.
function fakeApi({ files = [], reviews = [] }) {
  const paged = (rows, query) => {
    const page = Number(new URLSearchParams(query).get("page") ?? "1");
    return rows.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  };
  return async (route) => {
    const [pathname, query = ""] = route.split("?");
    if (pathname === `/repos/${REPO}/pulls/${PR}`) return { head: { sha: HEAD }, user: { login: AUTHOR } };
    if (pathname === `/repos/${REPO}/pulls/${PR}/files`) return paged(files, query);
    if (pathname === `/repos/${REPO}/pulls/${PR}/reviews`) return paged(reviews, query);
    throw new Error(`unexpected API route in test: ${route}`);
  };
}

const file = (filename) => ({ filename, status: "modified" });
const review = (user, state, commit_id = HEAD) => ({ user: { login: user }, state, commit_id });
const env = (owners) => ({ GITHUB_REPOSITORY: REPO, PR_NUMBER: String(PR), ...(owners === undefined ? {} : { RULES_OWNER_LOGINS: owners }) });

const CHANGED = [file("docs/02-foundation.md"), file(PROTECTED)];
const UNCHANGED = [file("docs/02-foundation.md")];

const CHECK_SCRIPT = "scripts/ci/check-owner-approval.mjs";
const WORKFLOW = ".github/workflows/owner-approval.yml";
const CONTRACT_TEST = "scripts/test-owner-approval.mjs";
const CODEOWNERS = ".github/CODEOWNERS";
const TOKENS_BASELINE = "verification/tokens-baseline.json";

const cases = [
  {
    name: "protected files unchanged -> pass",
    api: { files: UNCHANGED },
    env: env(""),
    expectOk: true,
  },
  {
    name: "only docs changed (not protected) -> pass",
    api: { files: [file("docs/02-foundation.md"), file("README.md")] },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "doc-only change -> pass without any review API call",
    api: { files: [file("docs/owner-approval.md"), file("README.md")], forbidReviews: true },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "report .md under verification (not protected) -> pass without review API call",
    api: { files: [file("verification/gate-summary.md")], forbidReviews: true },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "MANIFEST.sha256 changed, no approval -> fail (pins the v1.0.0 originals)",
    api: { files: [file("MANIFEST.sha256")] },
    env: env(OWNER),
    expectOk: false,
    mustMention: "MANIFEST.sha256",
  },
  {
    name: "check-1440.json changed, no approval -> fail (gate input)",
    api: { files: [file("images/screens/check-1440.json")] },
    env: env(OWNER),
    expectOk: false,
    mustMention: "images/screens/check-1440.json",
  },
  {
    name: "react-ui-publish.yml changed, no approval -> fail (publish permission/secret)",
    api: { files: [file(".github/workflows/react-ui-publish.yml")] },
    env: env(OWNER),
    expectOk: false,
    mustMention: ".github/workflows/react-ui-publish.yml",
  },
  {
    name: "react-ui.yml changed (not protected) -> pass without review API call",
    api: { files: [file(".github/workflows/react-ui.yml")], forbidReviews: true },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "CODEOWNERS changed, no approval -> fail",
    api: { files: [file(CODEOWNERS)] },
    env: env(OWNER),
    expectOk: false,
    mustMention: CODEOWNERS,
  },
  {
    name: "tokens baseline changed, owner approval on head -> pass",
    api: { files: [file(TOKENS_BASELINE)], reviews: [review(OWNER, "APPROVED")] },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "protected file deleted (status removed) -> fail without approval",
    api: { files: [{ filename: PROTECTED, status: "removed" }] },
    env: env(OWNER),
    expectOk: false,
    mustMention: PROTECTED,
  },
  {
    name: "protected file renamed away (previous_filename protected) -> fail without approval",
    api: { files: [{ filename: "verification/moved.py", previous_filename: PROTECTED, status: "renamed" }] },
    env: env(OWNER),
    expectOk: false,
    mustMention: PROTECTED,
  },
  {
    name: "check script changed, no approval -> fail",
    api: { files: [file(CHECK_SCRIPT)] },
    env: env(OWNER),
    expectOk: false,
    mustMention: CHECK_SCRIPT,
  },
  {
    name: "check script changed, owner approval on head -> pass",
    api: { files: [file(CHECK_SCRIPT)], reviews: [review(OWNER, "APPROVED")] },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "workflow changed, no approval -> fail",
    api: { files: [file(WORKFLOW)] },
    env: env(OWNER),
    expectOk: false,
    mustMention: WORKFLOW,
  },
  {
    name: "contract test changed, no approval -> fail",
    api: { files: [file(CONTRACT_TEST)] },
    env: env(OWNER),
    expectOk: false,
    mustMention: CONTRACT_TEST,
  },
  {
    name: "contract test changed, owner approval on head -> pass",
    api: { files: [file(CONTRACT_TEST)], reviews: [review(OWNER, "APPROVED")] },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "contract test renamed away from its path -> fail without approval",
    api: { files: [{ filename: "scripts/x.mjs", previous_filename: CONTRACT_TEST, status: "renamed" }] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "protected path changed and RULES_OWNER_LOGINS unset -> fail (fail-closed)",
    api: { files: [file(WORKFLOW)], reviews: [review(OWNER, "APPROVED")] },
    env: env(undefined),
    expectOk: false,
    mustMention: "RULES_OWNER_LOGINS",
  },
  {
    name: "protected file changed, no review -> fail",
    api: { files: CHANGED },
    env: env(OWNER),
    expectOk: false,
    mustMention: "에 대한 Owner 승인이 없다",
  },
  {
    name: "protected file changed, approval by non-owner -> fail",
    api: { files: CHANGED, reviews: [review(OTHER, "APPROVED")] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "protected file changed, owner approval on older commit -> fail",
    api: { files: CHANGED, reviews: [review(OWNER, "APPROVED", OLD)] },
    env: env(OWNER),
    expectOk: false,
    mustMention: "이전 커밋에 대한 승인",
  },
  {
    name: "protected file changed, owner approval on head -> pass",
    api: { files: CHANGED, reviews: [review(OWNER, "APPROVED")] },
    env: env(OWNER),
    expectOk: true,
  },
  {
    name: "protected file changed, RULES_OWNER_LOGINS unset -> fail (fail-closed)",
    api: { files: CHANGED, reviews: [review(OWNER, "APPROVED")] },
    env: env(undefined),
    expectOk: false,
    mustMention: "RULES_OWNER_LOGINS",
  },
  {
    name: "protected file changed, RULES_OWNER_LOGINS empty -> fail (fail-closed)",
    api: { files: CHANGED, reviews: [review(OWNER, "APPROVED")] },
    env: env("  ,  "),
    expectOk: false,
    mustMention: "RULES_OWNER_LOGINS",
  },
  {
    name: "protected file changed, author approval while author is listed as owner -> fail",
    api: { files: CHANGED, reviews: [review(AUTHOR, "APPROVED")] },
    env: env(`${OWNER},${AUTHOR}`),
    expectOk: false,
    mustMention: "PR 작성자 본인",
  },
  {
    name: "protected file changed, owner approved then requested changes -> fail",
    api: { files: CHANGED, reviews: [review(OWNER, "APPROVED"), review(OWNER, "CHANGES_REQUESTED")] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "protected file changed, owner approval dismissed -> fail",
    api: { files: CHANGED, reviews: [review(OWNER, "DISMISSED")] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "protected file renamed away from the path (verification/check.py) -> treated as changed",
    api: { files: [{ filename: "docs/renamed.md", previous_filename: PROTECTED, status: "renamed" }] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "protected file on page 2 of the file list (101 files) -> detected",
    api: { files: [...Array.from({ length: 100 }, (_, i) => file(`other/${i}.md`)), file(PROTECTED)] },
    env: env(OWNER),
    expectOk: false,
  },
  {
    name: "author self-approval with protected file changed, no owner approval -> fail",
    api: { files: CHANGED, reviews: [review(AUTHOR, "APPROVED")] },
    env: env(OWNER),
    expectOk: false,
  },
];

const failures = [];
for (const c of cases) {
  let result;
  try {
    const api = fakeApi(c.api);
    const guardedApi = c.api.forbidReviews
      ? async (route) => {
          if (route.includes("/reviews")) throw new Error(`review API called: ${route}`);
          return api(route);
        }
      : api;
    result = await runCheck({ env: c.env, api: guardedApi });
  } catch (e) {
    failures.push(`${c.name}: 예외 ${e.message}`);
    continue;
  }
  if (result.ok !== c.expectOk) {
    failures.push(`${c.name}: expected ok=${c.expectOk}, got ok=${result.ok}\n${result.message}`);
  } else if (c.mustMention && !result.message.includes(c.mustMention)) {
    failures.push(`${c.name}: message lacks "${c.mustMention}"\n${result.message}`);
  } else {
    console.log(`ok - ${c.name}`);
  }
}

if (failures.length > 0) {
  console.error("test-owner-approval failed:");
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log("test-owner-approval passed");
