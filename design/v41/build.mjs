// node design/v41/build.mjs [out.html] — the new gear as one page
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
const js = buildSync({ entryPoints: [new URL("page.js", import.meta.url).pathname], bundle: true, write: false, format: "iife", charset: "utf8" }).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(process.argv[2] || new URL("new-gear.html", import.meta.url), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>New gear</title>
<meta name="claude:search" content="A dressing room for a cartoon kung-fu hero on a game fight screen. Pick double swords, double sabres or another weapon, a weapon colour and a silk wushu suit, and watch him fight, at full speed or in slow motion.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap">
<style>
:root{color-scheme:light;--ink:#43262b;--cream:#fff6dc;--red:#c93a28}
*{box-sizing:border-box;min-width:0}
body{margin:0;min-height:100vh;color-scheme:light;background:#17333f;color:var(--ink);font:700 16px/1.35 Andika,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
main{width:min(100%,1180px,1000px);min-width:min(100%,640px);margin:0 auto;padding:10px 12px 20px}
#fight{display:block;width:100%;border:4px solid var(--ink);border-radius:22px;background:#9bd0bf}
header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:12px 0;color:var(--cream)}
h1{font-size:26px;line-height:1.1;margin:0}header p{margin:0;font-weight:400}header div{flex:1 1 260px}
button{font:inherit;color:var(--ink);cursor:pointer;background:var(--cream);border:3px solid var(--ink);border-radius:16px;min-height:46px;padding:6px 16px}
button[aria-pressed=true]{background:#ffd23f}
button:focus-visible{outline:4px solid #7fd4f0;outline-offset:2px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px}
@media(min-width:640px){#arms{grid-template-columns:repeat(10,1fr)}#dress{grid-template-columns:repeat(4,1fr)}}
.tiles button{padding:6px 2px;display:grid;justify-items:center;font-size:13px;line-height:1.15}
.tiles svg{height:50px;width:100%}#arms button:nth-child(n+3) svg{transform:rotate(24deg)}#dress svg{height:120px}
h2{color:var(--cream);font-size:18px;margin:14px 0 6px}#dye{display:flex;flex-wrap:wrap;gap:8px}#dye button{display:flex;align-items:center;gap:8px}#dye i{width:24px;height:24px;border-radius:50%;border:3px solid var(--ink)}
.tiles span{min-height:30px;display:grid;align-items:center}
</style></head><body><main>
<svg id="fight" viewBox="0 215 1180 520" role="img" aria-label="The hero fights a demon"><defs></defs><g id="scene"></g>
<g><rect x="350" y="150" width="480" height="470" fill="#fff9e8" stroke="#43262b" stroke-width="4"/><rect x="324" y="608" width="532" height="32" rx="16" fill="#b8392b" stroke="#43262b" stroke-width="4"/><text x="590" y="330" text-anchor="middle" font-size="96" font-family="LXGW WenKai,Kaiti SC,KaiTi,sans-serif" fill="#43262b">花</text>
<g font-size="26" text-anchor="middle" fill="#43262b"><rect x="400" y="370" width="380" height="60" rx="18" fill="#bfe5c4" stroke="#43262b" stroke-width="3.5"/><text x="590" y="409">flower</text><rect x="400" y="446" width="380" height="60" rx="18" fill="#fbe9c0" stroke="#43262b" stroke-width="3.5"/><text x="590" y="485">tree</text><rect x="400" y="522" width="380" height="60" rx="18" fill="#fbe9c0" stroke="#43262b" stroke-width="3.5"/><text x="590" y="561">bird</text></g></g>
<g id="live"></g></svg>
<header><div><h1>New gear</h1><p>Tap to dress him and watch the move</p></div><button data-k="hit">He hits</button><button data-k="last">Last hit</button><button data-k="block">He blocks</button><button id="slow" aria-pressed="false">Slow</button></header>
<h2>Weapons</h2><div id="arms" class="tiles"></div><h2>Weapon colour</h2><div id="dye"></div><h2>Clothes</h2><div id="dress" class="tiles"></div></main>
<script>${js}</script></body></html>`);
