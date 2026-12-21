// 제품별 Brand Profile. 제품마다 HTML을 복제하지 않고 이 프로필 값만 바꿔 렌더한다.
// 색 값은 design-system 토큰 정본(tokens/foundation.tokens.json, brand.*.tokens.json)에서 옮겼다.
// status: "정본" = 토큰·Owner 결정으로 확정, "후보" = 정식 확정 전 임시 값.

export const BRANDS = {
  devai: {
    id: "devai",
    serviceName: { ko: "Dev AI", en: "Dev AI" },
    nameStatus: "후보", // 정식 이름 결정 전까지 "Dev AI"로 표기
    colorStatus: "후보", // 브랜드 색 미정. 파란색은 새로 도입하지 않고 중립 잉크 계열 후보로 둔다.
    colorBasis: "미정. 중립 잉크(palette.gray.900) 후보. 기존 Dev AI 파란 계열은 근거 없이 쓰지 않는다.",
    sources: ["docs/proposals/2026-12-ds-v2/email/DESIGN.md"],
    light: { strong: "#191f28", onStrong: "#ffffff", deep: "#191f28", subtle: "#f2f4f6" },
    dark: { strong: "#f2f4f6", onStrong: "#0f1114", deep: "#f2f4f6", subtle: "#22262b" },
  },
  finance: {
    id: "finance",
    serviceName: { ko: "Finance", en: "Finance" },
    nameStatus: "후보", // 제품 정식 서비스명은 제품 정본에서 확인 필요
    colorStatus: "정본", // tokens/brand.finance.light.tokens.json: brand.strong = palette.blue.500
    colorBasis: "tokens/brand.finance.light.tokens.json (brand.strong = blue.500, deep = blue.600, subtle = blue.50) / dark = brand.finance.dark.tokens.json",
    sources: ["tokens/brand.finance.light.tokens.json", "tokens/brand.finance.dark.tokens.json", "products.md"],
    light: { strong: "#1d64d8", onStrong: "#ffffff", deep: "#174fb0", subtle: "#e8f0fd" },
    dark: { strong: "#4f95ff", onStrong: "#0b1220", deep: "#9cc2ff", subtle: "#172a4d" },
  },
  carelog: {
    id: "carelog",
    serviceName: { ko: "Carelog", en: "Carelog" },
    nameStatus: "후보",
    colorStatus: "정본", // Owner 확정 2026-12-09 (carelog-b = Teal). products.md 근거
    colorBasis: "tokens/brand.carelog-b.light.tokens.json (Teal, Owner 확정 2026-12-09) / dark = brand.carelog-b.dark.tokens.json",
    sources: ["tokens/brand.carelog-b.light.tokens.json", "tokens/brand.carelog-b.dark.tokens.json", "products.md"],
    light: { strong: "#007974", onStrong: "#ffffff", deep: "#00605c", subtle: "#d9f1ef" },
    dark: { strong: "#3cb7ab", onStrong: "#0b1220", deep: "#8fe0d6", subtle: "#0f2e2c" },
  },
};

export const PRODUCT_IDS = Object.keys(BRANDS);
