// node design/v44/build.mjs — ideas for the app icon as one page
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
const code = buildSync({ entryPoints: [new URL("icons.js", import.meta.url).pathname], bundle: true, write: false, format: "esm", charset: "utf8" }).outputFiles[0].text;
const { ICONS } = await import("data:text/javascript;base64," + Buffer.from(code).toString("base64"));
const app = (art, name, cls = "") => `<div class="app ${cls}"><i>${art}</i><b>${name}</b></div>`;
writeFileSync(new URL("icons.html", import.meta.url), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>App icons</title>
<meta name="claude:search" content="Six app icon ideas for a children's kung-fu Chinese game, large and at home-screen size: brush and character on cream or red, red seal, lantern, gates and a little demon.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap">
<style>
:root{color-scheme:light}*{box-sizing:border-box;min-width:0}
body{margin:0;min-height:100vh;background:#17333f;color:#fff6dc;font:700 16px/1.35 Andika,sans-serif}
main{width:min(100%,860px);margin:0 auto;padding:14px 14px 28px}h1{font-size:26px;margin:4px 0 14px}h2{font-size:18px;margin:26px 0 10px}
.big{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 16px}.app{text-align:center}.app i{display:block;overflow:hidden;border-radius:23%;aspect-ratio:1;margin:0 auto 8px;width:min(100%,210px)}.app svg{display:block;width:100%;height:100%}
.home{background:linear-gradient(160deg,#6aa7d8,#c9b4e6 60%,#f3c6b4);color:#1d2430;border-radius:26px;padding:20px 10px 12px;display:grid;grid-template-columns:repeat(6,1fr);gap:14px 6px}.home i{width:60px;margin-bottom:5px}.home b{font-size:12px;font-weight:400}
@media(max-width:560px){.big{gap:14px 10px}.big b{font-size:14px}.home{grid-template-columns:repeat(3,1fr)}}
</style></head><body><main><h1>App icons</h1><div class="big">${ICONS.map(([, name, art], i) => app(art, `${i + 1}. ${name}`)).join("")}</div>
<h2>On the home screen</h2><div class="home">${ICONS.map(([, , art]) => app(art, "文武小侠")).join("").replace(/\bc(\d+)\b(?=")|#c(\d+)\)/g, (m, a, b) => (a ? `cs${a}` : `#cs${b})`))}</div></main></body></html>`);
