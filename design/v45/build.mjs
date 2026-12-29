// node design/v45/build.mjs — faces, hair, shoes, belt ties, outfits and saved looks as a dress-up page
import { buildSync } from "esbuild";
import { writeFileSync } from "node:fs";
const js = buildSync({ entryPoints: [new URL("page.js", import.meta.url).pathname], bundle: true, write: false, format: "iife", charset: "utf8" }).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(new URL("new-looks.html", import.meta.url), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>New looks</title>
<meta name="claude:search" content="A dress-up page for a cartoon kung-fu hero: a boy or a girl; pick eyes, eyebrows, freckles, glasses, hairstyles, hair clips and hair colours, shoes, how the belt is tied, new outfits, and save three whole looks on hangers.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap">
<style>
:root{color-scheme:light;--ink:#43262b;--cream:#fff6dc}*{box-sizing:border-box;min-width:0}
body{margin:0;min-height:100vh;background:#17333f;color:var(--ink);font:700 16px/1.3 Andika,sans-serif;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
main{width:min(100%,1100px);margin:0 auto;padding:12px;display:grid;grid-template-columns:minmax(260px,340px) 1fr;gap:12px 16px;align-items:start}
h1{font-size:26px;margin:0;color:var(--cream);grid-column:1/-1}h3{font-size:17px;margin:14px 0 8px}h3:first-child{margin-top:0}small{font-weight:400;font-size:14px}
#left{position:sticky;top:12px}#stage{display:block;width:100%;border:4px solid var(--ink);border-radius:22px;background:#9bd0bf}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.row button{flex:1 1 auto}
button{font:inherit;color:var(--ink);cursor:pointer;background:var(--cream);border:3px solid var(--ink);border-radius:14px;min-height:44px;padding:4px 12px}
button[aria-pressed=true]{background:#ffd23f}button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:4px solid #2c6fb8;outline-offset:2px}
#tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
#panel{background:#fbe9c0;border:4px solid var(--ink);border-radius:22px;padding:14px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}.tiles button{padding:6px 4px;display:grid;justify-items:center;align-content:start;gap:4px;font-size:14px}.tiles:has([data-k=shoes],[data-k=tie]){grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.tiles svg{width:100%;max-height:150px}
em{font-style:normal;font-size:13px;background:#e8be4a;border-radius:9px;padding:0 8px}em:before{content:"金 "}
.dots{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.dots button{padding:4px;width:46px;height:46px;border-radius:50%}.dots i{display:block;width:100%;height:100%;border-radius:50%;border:2px solid var(--ink)}
.hangers{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.hangers div{display:grid;gap:8px;align-content:end;text-align:center}.hangers svg{width:100%}.hangers p{font-weight:400;margin:auto;padding:40px 0}.big{background:#3f9d6b;color:#fff}
@media(max-width:720px){main{grid-template-columns:1fr}#left{z-index:2;background:#17333f;top:0;padding:6px 0;display:grid;grid-template-columns:42% 1fr;gap:6px 10px;align-content:center}#stage{grid-row:1/3}.row{margin:0;gap:6px;align-self:center}.row button{font-size:14px;padding:2px 8px}.tiles,.tiles:has([data-k=shoes],[data-k=tie]){grid-template-columns:repeat(3,1fr);gap:8px}.tiles button{font-size:13px}#tabs button{padding:4px 10px;font-size:14px}.hangers{gap:6px}.hangers button{font-size:13px;padding:2px}h1{font-size:22px}}
</style></head><body><main><h1>New looks</h1>
<div id="left"><svg id="stage" viewBox="0 0 340 370" role="img" aria-label="The hero in the look you pick"><g id="sky"></g><g id="kid"></g></svg>
<div class="row"><button data-who="boy">Boy</button><button data-who="girl">Girl</button></div><div class="row"><button data-pose="idle">Stand</button><button data-pose="jump">Jump</button><button data-pose="mabu">Horse stance</button><button data-reset>Start again</button></div></div>
<div><div id="tabs"></div><div id="panel"></div></div></main><script>${js}</script></body></html>`);
