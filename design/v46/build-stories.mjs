// node design/v46/build-stories.mjs — the friends' four stories, to read and play before they are built
import { buildSync } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const at = (f) => new URL(f, import.meta.url);
const js = buildSync({ entryPoints: [at("stories-page.js").pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
const css = readFileSync(at("build.mjs"), "utf8").match(/<style>([\s\S]*?)<\/style>/)[1]; // the village's own look
writeFileSync(at("stories.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The friends' stories</title>
<meta name="claude:search" content="Four playable picture stories in simple Chinese for a children's kung-fu character game: a fish who wants to see the sea, one little bean, the missing bamboo, and a bird afraid of heights. Three short parts each, with choices.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
<style>${css}
#tree{left:330px;top:180px;width:500px;height:520px}#who{left:760px;pointer-events:none}#kid{left:470px;transform:scaleX(-1)}#pet{left:390px}#ground div,#ground svg{width:1602px}#ground{position:absolute;top:686px;left:-100px;width:1602px;height:170px;overflow:hidden}
.zh i{font-style:normal}.page{width:100%;grid-template-columns:540px 1fr}.page>div,.page .line .zh{min-width:0}.page .tag{margin:0}.page p{margin:4px 0 12px;font-size:17px}.page .go .b .zh{font-size:30px}#panel{min-height:440px}.page{align-self:center}
.row{margin:0 0 10px}.row b{align-self:center}h2{font-size:20px;margin:26px 0 8px}h2 .zh{font-size:30px;margin-right:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}figure{margin:0;background:var(--cream);color:var(--ink);border:3px solid var(--ink);border-radius:14px;overflow:hidden}figure svg{display:block;width:100%}figcaption{padding:6px 10px 9px;font:700 18px/1.3 "LXGW WenKai","Kaiti SC",KaiTi,sans-serif}
</style></head><body><main><h1>The friends' stories</h1><p>Pick a story and play it. One part a day: what he chooses changes how the next day starts. On a phone, turn it sideways.</p>
<div class="row"><button data-who="sea">Grandpa: the fish</button><button data-who="home">Grandma: the bean</button><button data-who="bamboo">Panda: the bamboo</button><button data-who="cloud">Crane: the little bird</button><span></span><button data-day="0">Day 1</button><button data-day="1">Day 2</button><button data-day="2">Day 3</button></div>
<div id="stage"><div id="inner"><div id="far" class="layer"></div><div id="near" class="layer"></div><div id="tree" class="spot"></div><div id="ground"></div><div id="who" class="who"></div><div id="pet"></div><div id="kid"></div><div id="dim"></div><div id="panel" role="dialog"></div></div></div>
<h2>All the pictures</h2><div id="all"></div></main><script>${js}</script></body></html>`);
