// node design/v46/build.mjs — the village, to walk through before it is built
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
const js = buildSync({ entryPoints: [new URL("page.js", import.meta.url).pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(new URL("village.html", import.meta.url), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Friends' village</title>
<meta name="claude:search" content="A playable sample of a village in a children's kung-fu Chinese game. Tap to walk past a gate, house, school, market, shop and story tree, talk to villagers in Chinese, deliver a parcel, shop from a list and hear a story. Colourful cartoon drawing with day, sunset and night.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
<style>
:root{color-scheme:light;--ink:#43262b;--cream:#fff6dc;--gold:#e8be4a;--red:#d8432f}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:#17333f;color:var(--cream);font:700 16px/1.35 Andika,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent}
main{width:min(100%,calc((100vh - 170px)*1.44),1180px);min-width:min(100%,560px);margin:0 auto;padding:10px}
h1{font-size:24px;margin:0 0 2px;line-height:1.1}main>p{margin:0 0 8px;font-weight:400}
button{font:inherit;color:var(--ink);cursor:pointer;touch-action:manipulation}button:focus-visible{outline:4px solid #7fd4f0;outline-offset:2px}
#stage{position:relative;aspect-ratio:1180/820;overflow:hidden;border:4px solid var(--ink);border-radius:20px;user-select:none;-webkit-user-select:none;background:#4fa9a6}
#inner{position:absolute;left:0;top:0;width:1180px;height:820px;transform-origin:0 0;color:var(--ink)}
.layer{position:absolute;left:0;top:0;height:820px;pointer-events:none;will-change:transform}.layer svg{display:block;width:100%;height:100%}
#far{width:2300px}#near{width:2800px}#world{pointer-events:auto;width:4300px}
#ground div{position:absolute;top:686px;width:1602px;height:170px}#ground svg{overflow:hidden}
.spot{position:absolute;padding:0;border:0;background:none}
.who{position:absolute;top:492px;width:176px;height:220px;border:0;background:none;padding:0}.name{position:absolute;left:50%;top:222px;transform:translateX(-50%);background:var(--cream);border:3px solid var(--ink);border-radius:14px;padding:2px 12px 5px}.name .zh{font-size:22px}
.mark{position:absolute;left:62px;top:-58px;width:52px;height:52px;border-radius:50%;background:var(--red);border:4px solid var(--ink);color:#fff;font:700 34px/42px Andika;animation:hop 1.1s infinite}.mark.tale{background:#fff;color:var(--ink);line-height:26px}
@keyframes hop{50%{transform:translateY(-9px)}}
#kid,#pet,#carry{position:absolute;left:0;pointer-events:none}#kid{top:492px;width:176px;height:220px}#pet{top:606px;width:84px;height:100px}#carry{top:420px;width:64px}#kid svg,#pet svg,#carry svg{display:block;width:100%;height:100%}
.pill{position:absolute;background:var(--cream);border:3.5px solid var(--ink);border-radius:22px;padding:6px 18px;box-shadow:0 4px 0 #43262b55;display:flex;align-items:center;gap:8px;font-size:22px}
#coin{width:30px;display:block}#job .zh{font-size:28px}#note{left:50%;top:96px;transform:translateX(-50%);white-space:nowrap}
#talk{position:absolute;right:22px;bottom:34px;width:134px;height:134px;border-radius:50%;border:5px solid var(--ink);background:var(--red);color:var(--cream);box-shadow:0 7px 0 #6e1f1a,inset 0 0 0 4px var(--red),inset 0 0 0 6px var(--gold);font-size:20px;padding:0}#talk .zh{font-size:38px}#talk b{display:block}
.zh{font-family:"LXGW WenKai","Kaiti SC",KaiTi,sans-serif;font-size:34px;line-height:1.1;display:inline-block}.zh ruby{display:inline-flex;flex-direction:column-reverse;align-items:center;vertical-align:bottom}.zh rt{font:700 .44em/1.15 Andika;padding:0 .12em}
#dim{position:absolute;inset:0;background:#17333f99}
#panel{position:absolute;left:40px;right:40px;bottom:34px;background:#fff9e8;border:5px solid var(--ink);border-radius:30px;box-shadow:0 8px 0 #43262b77,inset 0 0 0 4px #fff9e8,inset 0 0 0 6px var(--gold);padding:28px 34px;display:flex;gap:28px;align-items:flex-end;font-size:22px}
.face{flex:none;width:260px;margin:-150px 0 -10px}.face svg{display:block;width:100%;height:325px}#panel.wide .face{width:210px;margin-top:-60px}#panel.wide .face svg{height:262px}
.say{flex:1;min-width:0}.say p{margin:10px 0;font-size:20px}.tag{color:#8e2a20;margin-bottom:8px}.tag .zh{font-size:24px;vertical-align:middle}
.line{display:grid;grid-template-columns:auto 1fr;gap:2px 16px;align-items:center}.line .zh{font-size:42px}.line b{grid-column:1/3}
.hear{width:58px;height:58px;border-radius:50%;border:4px solid var(--ink);background:#2e7f6b;color:#fff;font-size:28px;line-height:1}
.go{display:flex;flex-wrap:wrap;gap:14px;margin-top:14px}.b{border:4px solid var(--ink);border-radius:20px;background:var(--red);color:var(--cream);padding:8px 24px 11px;box-shadow:0 5px 0 #6e1f1a;min-height:64px}.b .zh{font-size:32px}.b b{display:block;font-size:18px}.b b:empty{display:none}.b.pale{background:#fbe9c0;color:var(--ink);box-shadow:0 5px 0 #c9a25e}
.x{position:absolute;right:-14px;top:-22px;width:60px;height:60px;border-radius:50%;border:4px solid var(--ink);background:var(--cream);font-size:36px;line-height:1}
.label{display:inline-flex;align-items:center;gap:18px;background:#fffdf4;border:3.5px dashed #c9a25e;border-radius:18px;padding:10px 26px;margin-top:10px}.label svg{width:84px;display:block}.zh.big{font-size:56px}.list .zh{font-size:40px}
.stall{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}.stall button{position:relative;border:4px solid var(--ink);border-radius:18px;background:#fbe9c0;padding:6px}.stall svg{display:block;width:100%}.stall em{position:absolute;right:-9px;top:-13px;width:42px;height:42px;border-radius:50%;background:var(--red);color:#fff;border:3.5px solid var(--ink);font:700 24px/34px Andika}
.won{color:#2e7f6b;font-size:34px!important}.mine{display:inline-block;background:#bfe5c4;border-radius:16px;padding:6px 18px;margin-bottom:10px}.mine .zh{font-size:28px}
.page{display:grid;grid-template-columns:480px 1fr;gap:28px;align-items:center}.pic svg{display:block;width:100%;border:4px solid var(--ink);border-radius:20px}.page .line .zh{font-size:36px}.page .line{grid-template-columns:1fr auto}.page .go{flex-direction:column;align-items:flex-start}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.row button{background:var(--cream);border:3px solid var(--ink);border-radius:14px;padding:7px 14px;min-height:44px}.row button[aria-pressed=true]{background:#ffd23f}.row span{flex:1}
@media(max-width:560px){.row button{padding:5px 10px;font-size:14px}}@media(prefers-reduced-motion:reduce){.mark{animation:none}}
</style></head><body><main><h1>Friends' village</h1><p>Tap the ground to walk, or tap a person or a building. A sample: nothing here is saved. On a phone, turn it sideways.</p>
<div id="stage"><div id="inner"><div id="far" class="layer"></div><div id="near" class="layer"></div>
<div id="world" class="layer"><div id="places"></div><div id="ground"></div><div id="people"></div><div id="pet"></div><div id="kid"></div><div id="carry" hidden></div></div>
<div class="pill" style="left:20px;top:18px"><span id="coin"></span><span id="jin">0</span></div>
<div class="pill" id="job" style="right:20px;top:18px" hidden><span>Give to</span><span class="zh">白鸟</span></div><div class="pill" id="note" role="status" hidden></div>
<button id="talk" hidden><span class="zh"><ruby>说<rt>shuō</rt></ruby></span><b>Talk</b></button><div id="dim" hidden></div><div id="panel" role="dialog" hidden></div></div></div>
<div class="row"><button data-jump="home">Talk</button><button data-jump="town">Deliver</button><button data-jump="market">Shop from a list</button><button data-jump="sea">Story</button><span></span><button data-time="day">Day</button><button data-time="sunset">Sunset</button><button data-time="night">Night</button></div>
</main><script>${js}</script></body></html>`);
