// node design/v44/png.mjs — draws public/icon-*.png from sealIcon
import { buildSync } from "esbuild";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const code = buildSync({ entryPoints: [new URL("../../src/art/opening.js", import.meta.url).pathname], bundle: true, write: false, format: "esm", charset: "utf8" }).outputFiles[0].text;
const { sealIcon } = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64")), b = await chromium.launch();
for (const [name, px, size] of [["icon-180", 180], ["icon-192", 192], ["icon-512", 512], ["icon-mask-512", 512, 0.74]]) {
  const p = await b.newPage({ viewport: { width: px, height: px } });
  await p.setContent(`<style>body{margin:0}svg{display:block;width:${px}px;height:${px}px}</style>${sealIcon(size)}`);
  await p.screenshot({ path: new URL(`../../public/${name}.png`, import.meta.url).pathname });
}
await b.close();
