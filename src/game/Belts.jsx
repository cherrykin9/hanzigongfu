// Opened from his belt on the map: how belts and Chi are earned.
import { useMemo } from "react";
import { teacher } from "../art/chars.js";
import { dojoScene, beltArt } from "../art/scenes.js";
import { WORDS } from "../words.js";
import { DAILY_CHI, MASTERED } from "./rules.js";
import { Ladder } from "./BeltUp.jsx";
import { Zh, Art, Stage, Back, Coin, Dots, Grid, Listen } from "./ui.jsx";

const TIMES = MASTERED - 1; // learning it gives the first level
const plainZh = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");

export default function Belts({ belt, speak, onBack }) {
  const { next, more } = belt, goal = next || belt;
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), master: teacher(), belt: beltArt(goal.color) }), []);
  const word = WORDS[0].hanzi;
  const say = (next ? `再学会${more}个字，就有${plainZh(next.zh)}带！` : "太棒了！你有金带了！") + "先学一个字，再答对三次，就学会了。每天来上课！";
  return (
    <Stage art={art.room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <Art svg={art.master} style={{ left: 40, top: 262, width: 300 }} />
      <div className="talk" style={{ left: 104, top: 116 }}><Zh t="每 měi|天 tiān|来 lái|上 shàng|课 kè|！" /><b>Come to class every day!</b></div>
      <div className="case how" style={{ left: 390, top: 40, width: 760 }}>
        <header>
          <Art svg={art.belt} />
          <div><Zh t={next ? `再 zài|学 xué|会 huì|${more}|个 gè|字 zì|！` : "太 tài|棒 bàng|了 le|！"} /><b>{next ? `Master ${more} more character${more === 1 ? "" : "s"} for your ${next.name.toLowerCase()} belt!` : "You have the top belt!"}</b></div>
          <Listen onClick={() => speak(say)} />
        </header>
        <ol>
          <li><Grid hanzi={word} size={112} /><Zh t="学 xué|一 yí|学 xué" /><b>Learn it in class</b></li>
          <li><div className="thrice"><Dots done={TIMES} total={TIMES} /></div><Zh t="答 dá|对 duì|三 sān|次 cì" /><b>Get it right 3 times in class</b></li>
          <li className="gold"><Grid hanzi={word} size={112} /><Zh t="学 xué|会 huì|了 le|！" /><b>It turns gold. Mastered!</b></li>
        </ol>
        <p>Characters come back on different days, so each one takes about a week. If you miss one, just try again next class.</p>
        <p className="chi"><Coin /> Chi is for the shop. Earn up to {DAILY_CHI} a day in class and adventures. The boss gives extra!</p>
      </div>
      <Ladder belt={belt} style={{ left: 24, top: 648, width: 1132 }} />
    </Stage>
  );
}
