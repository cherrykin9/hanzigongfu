// node design/v43/build.mjs [out.html] — three opening screens to choose from
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
const js = buildSync({ entryPoints: [new URL("page.js", import.meta.url).pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(process.argv[2] || new URL("openings.html", import.meta.url), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Opening screens</title>
<meta name="claude:search" content="Three opening screens to choose from for a children's kung-fu Chinese game: temple gates that swing open, a brush that writes the name, and a round crest with a crossed brush and sword, plus an app icon.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap">
<style>
:root{color-scheme:light;--ink:#43262b;--cream:#fff6dc}
*{box-sizing:border-box;min-width:0}
body{margin:0;min-height:100vh;background:#17333f;color:var(--cream);font:700 16px/1.35 Andika,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
main{width:min(100%,900px);margin:0 auto;padding:12px 12px 24px}
h1{font-size:26px;line-height:1.1;margin:4px 0 2px}p{margin:0 0 10px;font-weight:400}h2{font-size:18px;margin:18px 0 8px}
#screen{position:relative;border:4px solid var(--ink);border-radius:22px;overflow:hidden}#big{display:block;width:100%}
#pill{position:absolute;left:50%;bottom:3%;transform:translateX(-50%);background:var(--cream);color:var(--ink);border:3px solid var(--ink);border-radius:18px;padding:4px 24px 8px;text-align:center;min-width:34%;transition:opacity .3s}
#pill span{display:block;font:26px/1.2 "LXGW WenKai","Kaiti SC",KaiTi,sans-serif}#pill b{font-size:14px}
button{font:inherit;color:var(--ink);cursor:pointer;background:var(--cream);border:3px solid var(--ink);border-radius:16px;padding:6px}
button[aria-pressed=true]{background:#ffd23f}button:focus-visible{outline:4px solid #7fd4f0;outline-offset:2px}
#picks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}#picks svg{display:block;width:100%;border-radius:10px}#picks span{display:block;padding:6px 0 2px}
#icons{display:flex;flex-wrap:wrap;gap:22px;align-items:end}figure{margin:0;text-align:center}figure div{width:112px;height:112px;border-radius:26px;overflow:hidden;background:radial-gradient(#cfe3b8,#4fa9a6);margin:0 auto 6px}figure div svg{display:block;width:100%;height:100%}#tiny{width:48px;height:48px;border-radius:11px}
@media(max-width:560px){#picks{gap:6px}#picks span{font-size:13px}#pill{padding:2px 14px 4px;bottom:2%}#pill span{font-size:17px}#pill b{font-size:11px;display:block;line-height:1.1}}
</style></head><body><main><h1>Opening screens</h1><p>Tap one to watch it. It plays again by itself.</p>
<div id="screen"><svg id="big" viewBox="0 0 1180 820" role="img" aria-label="The opening screen"></svg><div id="pill"><span id="zh"></span><b id="en"></b></div></div>
<div id="picks"></div><h2>App icon</h2><div id="icons"><figure><div id="old"></div>Now</figure><figure><div id="new"></div>The crest</figure><figure><div id="tiny"></div>Small</figure></div></main>
<script>${js}</script></body></html>`);
