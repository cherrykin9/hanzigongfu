// node design/v47/build.mjs — the pet stall at the market, to try before it is built
import { buildSync } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const at = (f) => new URL(f, import.meta.url);
const js = buildSync({ entryPoints: [at("page.js").pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
const css = readFileSync(at("../v46/build.mjs"), "utf8").match(/<style>([\s\S]*?)<\/style>/)[1]; // the village's own look
writeFileSync(at("petstall.html"), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The pet stall</title>
<meta name="claude:search" content="A playable sample of a pet stall in a children's Chinese character game: six cartoon pets try on a leaf, flower, star, headband, scarf, sweater, raincoat, red wushu jacket and school bag, eat treats, and the child buys by choosing the right Chinese words.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&display=swap"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
<style>${css}
.zh i{font-style:normal}#ground div,#ground svg{width:1602px}#ground{position:absolute;top:686px;left:-100px;width:1602px;height:170px;overflow:hidden}
#market{position:absolute;left:-60px;top:312px;width:520px;opacity:.96}#market svg{display:block;width:100%}
#pet{left:70px;top:396px;width:280px;height:350px}#pet.hop{animation:joy .5s ease-in-out 3}@keyframes joy{50%{transform:translateY(-26px)}}
#said{position:absolute;left:24px;top:112px;width:360px;background:#fff;border:4px solid var(--ink);border-radius:26px;padding:12px 20px 14px;text-align:center}#said .zh{font-size:38px}#said b{display:block;font-size:19px}#said::after{content:"";position:absolute;left:170px;bottom:-17px;width:26px;height:26px;background:#fff;border:solid var(--ink);border-width:0 4px 4px 0;transform:rotate(45deg)}
#hear{position:absolute;left:350px;top:196px}
#tabs{position:absolute;left:424px;top:22px;display:flex;gap:10px}.tab{border:4px solid var(--ink);border-bottom:0;border-radius:20px 20px 0 0;background:#e6d3a3;padding:8px 22px 20px}.tab .zh{font-size:30px}.tab b{display:block;font-size:17px}.tab[aria-pressed=true]{background:#fff9e8}
#box{position:absolute;left:404px;top:106px;width:752px;height:690px;background:#fff9e8;border:5px solid var(--ink);border-radius:30px;box-shadow:0 8px 0 #43262b77,inset 0 0 0 4px #fff9e8,inset 0 0 0 6px var(--gold);padding:26px}
.shelf{height:100%;display:grid;gap:14px;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr}.shelf.treat{grid-template-columns:repeat(2,1fr)}.shelf.room{grid-template-columns:repeat(4,1fr)}
.item{min-height:0;border:4px solid var(--ink);border-radius:20px;background:#fbe9c0;padding:10px 8px 8px;display:flex;flex-direction:column;align-items:center;gap:6px}.item svg:first-child{flex:1;min-height:0;width:100%}.item.on{background:#bfe5c4}.cost{display:inline-flex;align-items:center;gap:6px;font-size:22px}.has .zh{font-size:28px}
#ask{height:100%;display:grid;grid-template-columns:230px 1fr;gap:26px;align-items:center}.big{background:#fbe9c0;border:4px solid var(--ink);border-radius:24px;padding:16px;text-align:center}.big>svg{display:block;width:100%;height:190px}.want .zh{font-size:46px}#ask p{margin:0 0 10px;font-size:20px}.opts{display:grid;gap:14px;margin:16px 0 26px}.opts .b{text-align:left;padding:10px 26px 14px}.opts .b .zh{font-size:42px}.b.back{background:var(--cream);color:var(--ink);box-shadow:0 5px 0 #c9a25e}.b.back .zh{font-size:24px}.b.back b{font-size:16px}
h2{font-size:20px;margin:26px 0 8px}.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}#all{grid-template-columns:repeat(6,1fr)}#list{grid-template-columns:repeat(auto-fit,minmax(108px,1fr))}#walk{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
figure{margin:0;background:#cfe6dc;color:var(--ink);border:3px solid var(--ink);border-radius:14px;overflow:hidden;padding:10px}figure>svg{display:block;width:100%;height:150px}#all figure>svg{height:auto;overflow:visible}figcaption{text-align:center;display:grid;justify-items:center;gap:2px}figcaption .zh{font-size:28px}.duo{display:flex;align-items:flex-end;justify-content:center}.duo>div:first-child{width:38%}.duo>div{width:56%}.duo svg{display:block;width:100%;height:auto}
@media(prefers-reduced-motion:reduce){#pet.hop{animation:none}}
</style></head><body><main><h1>The pet stall at the market</h1><p>Tap something to buy it, then choose the right words. He has 5,000 Jin to try with; nothing is saved. On a phone, turn it sideways.</p>
<div id="stage"><div id="inner"><div id="far" class="layer"></div><div id="near" class="layer"></div><div id="market"></div><div id="ground"></div><div id="pet"></div>
<div class="pill" style="left:24px;top:22px">${"" /* his Jin */}<b>金</b><span id="jin"></span></div><div id="said" role="status"></div><button class="hear" id="hear" data-hear aria-label="Listen">♪</button>
<div id="tabs"></div><div id="box"><div id="shelf"></div><div id="ask"></div></div></div></div>
<div class="row" id="pets"></div>
<h2>Out walking together</h2><div class="grid" id="walk"></div><h2>The nine things to wear</h2><div class="grid" id="list"></div><h2>On all six pets</h2><div class="grid" id="all"></div></main><script>${js}</script></body></html>`);
