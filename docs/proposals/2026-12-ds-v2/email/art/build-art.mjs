// 그래픽 원본 SVG(art/<product>-<type>.svg)를 PNG(1200×560, 메일에서는 600×280으로 표시하는 2배 해상도)로 만든다.
// 의존성 추가 없이 이미 설치된 playwright(Chromium)를 쓴다. 외부 리소스는 SVG 안에 없다.
// 실행: node art/build-art.mjs  (email 폴더에서). 결과는 같은 이름의 .png로 art/ 안에 쓴다. 필요: playwright, ImageMagick convert.
import { createRequire } from "node:module";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const svgs = readdirSync(here).filter((f) => f.endsWith(".svg")).sort();

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 560 }, deviceScaleFactor: 1 });
  for (const f of svgs) {
    const svg = readFileSync(join(here, f), "utf8");
    await page.setContent(`<!doctype html><html><body style="margin:0">${svg}</body></html>`);
    const png = await page.locator("svg").first().screenshot({ type: "png", omitBackground: false });
    const target = join(here, basename(f, ".svg") + ".png");
    writeFileSync(target, png);
    // 팔레트 128색으로 줄인다(PNG 200KB 이하 상한). 시각 확인은 줄인 결과로 한다. ImageMagick(convert)이 필요하다.
    execFileSync("convert", [target, "-strip", "-dither", "FloydSteinberg", "-colors", "128", "-define", "png:compression-level=9", `PNG8:${target}`]);
    console.log(`${basename(f, ".svg")}.png ${readFileSync(target).length} bytes`);
  }
} finally {
  await browser.close();
}
