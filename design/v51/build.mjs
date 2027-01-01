// node design/v51/build.mjs — the homes of the Book 2B friends, to try before they are built; the page around them is design/v48/friends.html
import { buildSync } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const at = (f) => new URL(f, import.meta.url);
const js = buildSync({ entryPoints: [at("friends.js").pathname], bundle: true, write: false, format: "iife", charset: "utf8", minifySyntax: true }).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(at("friends.html"), readFileSync(at("../v48/friends.html"), "utf8").replace(/<script>[\s\S]*<\/script>/, () => `<script>${js}</script>`).replaceAll("Visiting the friends", "Visiting the Book 2B friends").replace("Grandma, Panda, Grandpa and Crane", "Auntie, Mouse, Bee and Lion").replace(/<button data-step="home">.*?<\/button>/, ""));
