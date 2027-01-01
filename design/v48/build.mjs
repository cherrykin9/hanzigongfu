// node design/v48/build.mjs — visiting another player's house, to try before it is built
import { buildSync } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const at = (f) => new URL(f, import.meta.url);
const js = buildSync({ entryPoints: [at("page.js").pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
const css = readFileSync(at("../v47/petstall.html"), "utf8").match(/<style>([\s\S]*?)<\/style>/)[1]; // the last sample's look
writeFileSync(at("visit.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Visiting a family house</title>
<meta name="claude:search" content="A playable sample for a children's Chinese character game: the child visits the house of another player in the family, looks around the living room and the pet's room, and leaves a present with a ready-made Chinese note.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
<style>${css}
.row button[aria-pressed=true]{background:#ffd23f}
#inner svg{display:block}.bg,.bg svg{position:absolute;left:0;top:0;width:1180px;height:820px}.gr{position:absolute;top:686px;left:-100px;width:1602px;height:170px;overflow:hidden}.gr svg{width:1602px}
.at{position:absolute;pointer-events:none}.at svg{width:100%;height:auto;overflow:visible}
.hot{position:absolute;background:none;border:0;padding:0;border-radius:18px;box-shadow:none}.hot:focus-visible{outline:5px solid #ffd23f}
.bk{position:absolute;left:20px;top:16px;width:62px;height:62px;border-radius:50%;border:4px solid var(--ink);background:#fff9e8;color:var(--ink);font-size:42px;line-height:44px;padding:0 4px 8px 0;text-align:center}
.sg{position:absolute;top:12px;background:#C23A34;color:#fff9e8;border:4px solid var(--ink);border-radius:16px;padding:6px 20px 8px;text-align:center}.sg .zh{font-size:28px}.sg b{display:block;font-size:17px}
.ask{position:absolute;left:370px;top:26px;width:440px;box-sizing:border-box;background:#fff9e8;border:4px solid var(--ink);border-radius:24px;padding:10px 20px 14px;text-align:center}.ask .zh{font-size:44px}.ask b{display:block;font-size:20px}
.hs{position:absolute;top:206px;width:470px;height:596px;background:none;border:0;padding:0;box-shadow:none;color:var(--ink)}.hs>div{position:absolute}.hs svg{width:100%;height:auto;overflow:visible}.ho{left:0;top:110px;width:470px}.hk{left:24px;top:268px;width:190px}.hp{left:318px;top:366px;width:124px}.hs strong{position:absolute;left:135px;top:522px;width:200px;box-sizing:border-box;background:#fff9e8;border:4px solid var(--ink);border-radius:16px;font-size:30px;padding:6px 0 8px;box-shadow:0 5px 0 #43262b}
.tk{position:absolute;transform:translateX(-50%);background:#fff;border:4px solid var(--ink);border-radius:24px;padding:8px 24px 12px;text-align:center;white-space:nowrap;pointer-events:none}.tk .zh{font-size:36px}.tk b{display:block;font-size:18px}.tk::after{content:"";position:absolute;left:calc(50% - 12px);bottom:-15px;width:22px;height:22px;background:#fff;border:solid var(--ink);border-width:0 4px 4px 0;transform:rotate(45deg)}
.ft{position:absolute;right:28px;top:18px;display:flex;gap:16px}.ft.in{position:static;justify-content:center;margin-top:24px}.b.gold{background:#efc24e;color:var(--ink)}.b.jade{background:#2e7f72;color:#fff9e8}.ft .b{text-align:center;padding:8px 24px 12px}.ft .b .zh{font-size:28px}.ft .b b{display:block;font-size:17px}
.dm{position:absolute;inset:0;background:#2b1238;opacity:.5}
.cd{position:absolute;left:130px;top:110px;width:920px;box-sizing:border-box;background:#fff9e8;border:5px solid var(--ink);border-radius:30px;padding:26px 34px 34px;text-align:center}.cd>.zh{font-size:50px}.cd p{margin:4px 0 0;font-size:20px}
.gs{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:22px}.gs button{background:#fbe9c0;border:4px solid var(--ink);border-radius:22px;padding:22px 10px 14px;color:var(--ink)}.gs svg{width:100%;height:190px;margin-bottom:12px}.gs .zh{font-size:44px}
.hd{display:flex;align-items:center;gap:24px;text-align:left}.hd>svg{width:110px;height:90px}.hd .zh{font-size:44px}
.ns{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:22px}.ns>div{display:flex;gap:8px;align-items:stretch}.nt{flex:1;min-width:0;background:#fbe9c0;border:4px solid var(--ink);border-radius:18px;padding:12px 8px 14px;color:var(--ink)}.nt .zh{font-size:35px}.cd .hear{position:static}
.got{left:210px;top:140px;width:760px}.fc{width:130px;height:130px;overflow:hidden;border:4px solid var(--ink);border-radius:50%;background:#cfe6dc;flex:none}.fc svg{width:190px!important;height:auto;margin:-4px 0 0 -34px}
.lt{display:flex;align-items:center;justify-content:center;gap:30px;background:#fbe9c0;border:4px solid var(--ink);border-radius:22px;margin-top:22px;padding:20px}.lt>svg{width:170px;height:140px}.lt .zh{font-size:58px}.lt>div{display:flex;align-items:center;gap:20px}
</style></head><body><main><h1>Visiting a family house</h1><p>Tap a house to visit, tap things in the room to hear their names, then leave a present. Nothing is saved. On a phone, turn it sideways.</p>
<div id="stage"><div id="inner"></div></div>
<div class="row">${[["choose", "1 Choose a house"], ["visit", "2 The visit"], ["petroom", "3 The pet's room"], ["gift", "4 Leave a present"], ["home", "5 Someone visited him"]].map(([k, t]) => `<button data-step="${k}">${t}</button>`).join("")}</div>
</main><script>${js}</script></body></html>`);
