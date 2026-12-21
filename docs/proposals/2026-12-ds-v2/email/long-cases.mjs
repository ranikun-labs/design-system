// 긴 동적 값 측정 케이스의 단일 정의. build.mjs(out/long/ 산출물)와 measure.mjs(브라우저 측정)가 함께 쓴다.
// 긴 서비스명·긴 기기명·긴 인증 주소를 render.mjs에 넣어 HTML을 만든다. 서비스명은 호출 중에만 바꾸고 끝나면 되돌린다.
import { renderEmail, BRANDS } from "./render.mjs";

export const LONG_CASE_NAMES = ["carelog-long-security-ko", "carelog-long-code-ko"];

// 반환: { "carelog-long-security-ko": html, "carelog-long-code-ko": html }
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
    return { "carelog-long-security-ko": securityHtml, "carelog-long-code-ko": codeHtml };
  } finally {
    BRANDS.carelog.serviceName.ko = saved;
  }
}
