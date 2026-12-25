// node design/v10/build.mjs <folder> — writes the sound samples page and its pictures there
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { hero, necromancer, jiangshi } from "../../src/art/chars.js";
import { villageScene, mapScene } from "../../src/art/scenes.js";
import { cityScene } from "../../src/art/boss.js";
const to = process.argv[2], here = new URL(".", import.meta.url).pathname;
mkdirSync(to, { recursive: true });
copyFileSync(here + "index.html", to + "/index.html");
for (const f of ["sound.js", "tunes.js"]) copyFileSync(`${here}../../src/game/${f}`, `${to}/${f}`);
const look = { belt: "#FFD23F", outfit: "blue" };
const art = { map: mapScene([true, true, true, true], "", 0), adventure: villageScene("bamboo"), boss: cityScene(), hero: hero(look), jump: hero({ ...look, pose: "jump" }), foe: jiangshi(), necro: necromancer() };
for (const [name, svg] of Object.entries(art)) writeFileSync(`${to}/${name}.svg`, svg.includes("xmlns=") ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'));
