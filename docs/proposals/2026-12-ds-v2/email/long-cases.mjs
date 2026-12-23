// 긴 동적 값 측정 케이스의 단일 정의. build.mjs(out/long/ 산출물)와 measure.mjs(브라우저 측정)가 함께 쓴다.
// 긴 서비스명·긴 기기명·긴 인증 주소·공백 없는 긴 이름을 render.mjs에 넣어 HTML을 만든다. 서비스명은 호출 중에만 바꾸고 끝나면 되돌린다.
import { renderEmail, BRANDS } from "./render.mjs";

// 공백 없는 40자 이름(welcome displayName 상한 40). 제목에서 공백이 없어 줄바꿈 기회가 없다.
const NO_SPACE_NAME = "MaximilianusBartholomewFerdinandusQ1234567".slice(0, 40);

export const LONG_CASE_NAMES = [
  "carelog-long-security-ko",
  "carelog-long-code-ko",
  "carelog-long-welcome-en-minimal",
  "carelog-long-welcome-en-premium",
  "devai-long-password-reset-ko-premium",
  "devai-long-connect-ko-premium",
];

// 반환: { [LONG_CASE_NAMES 중 하나]: html }
export function renderLongCases() {
  const saved = BRANDS.carelog.serviceName.ko;
  BRANDS.carelog.serviceName.ko = "케어로그 통합 임상 기록 관리 플랫폼 프리미엄";
  try {
    const securityHtml = renderEmail({
      product: "carelog",
      type: "security-alert",
      locale: "ko",
      vars: {
        eventTime: "2026년 12월 21일 오전 9시 30분",
        deviceName: "Example Browser 123.0 on Ubuntu Linux x86_64 Workstation Edition",
        locationText: "대한민국 서울특별시 강남구 테헤란로 아주 긴 주소 예시",
      },
    }).html;
    const codeHtml = renderEmail({
      product: "carelog",
      type: "verify",
      locale: "ko",
      vars: { method: "code", codeLength: 8, code: "AB12CD34", expiresMinutes: 10, supportContact: "support-team-long-address@example.com" },
    }).html;
    const welcomeVars = { displayName: NO_SPACE_NAME };
    const welcomeMinimal = renderEmail({ product: "carelog", type: "welcome", locale: "en", vars: welcomeVars }).html;
    const welcomePremium = renderEmail({ product: "carelog", type: "welcome", locale: "en", vars: welcomeVars, options: { variant: "premium" } }).html;
    // 공백 없는 긴 아이디·앱 이름과 10자 코드가 정보 표와 번호 면을 넘기지 않는지 본다.
    const premium = { variant: "premium" };
    const resetPremium = renderEmail({ product: "devai", type: "password-reset", locale: "ko", vars: { loginId: "a1b2c3d4e5".repeat(6), codeLength: 10, code: "AB12CD34EF", expiresMinutes: 10 }, options: premium }).html;
    const connectPremium = renderEmail({ product: "devai", type: "connect-code", locale: "ko", vars: { appName: NO_SPACE_NAME, codeLength: 10, code: "AB12CD34EF", expiresMinutes: 5 }, options: premium }).html;
    return {
      "carelog-long-security-ko": securityHtml,
      "carelog-long-code-ko": codeHtml,
      "carelog-long-welcome-en-minimal": welcomeMinimal,
      "carelog-long-welcome-en-premium": welcomePremium,
      "devai-long-password-reset-ko-premium": resetPremium,
      "devai-long-connect-ko-premium": connectPremium,
    };
  } finally {
    BRANDS.carelog.serviceName.ko = saved;
  }
}
