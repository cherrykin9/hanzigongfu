// The red packet of the day, over the map the first time he opens it each day.
import { useState } from "react";
import { packetArt } from "../art/food.js";
import { raysArt } from "../art/scenes.js";
import { GIFTS } from "./rules.js";
import { play } from "./sound.js";
import { Zh, Art, Coin } from "./ui.jsx";

const RAYS = raysArt();

// at: which of the seven is waiting, or null once today's is open
export default function RedPacket({ at, onOpen }) {
  const [opened, setOpened] = useState(null);
  const now = opened ?? at, open = opened !== null;
  if (now === null) return null;
  return (
    <div className="gift-of-day" role="dialog" aria-modal="true" aria-label="Today's red packet">
      <div className="dim" />
      {open && <Art svg={RAYS} className="rays" />}
      <div className="case">
        <Zh t={open ? "谢 xiè|谢 xie|！" : "今 jīn|天 tiān|的 de|红 hóng|包 bāo"} /><b role="status">{open ? `+${GIFTS[now]} Jin` : "Today's red packet"}</b>
        <ol>{GIFTS.map((jin, i) => { const got = i < now || (open && i === now); return <li key={i} className={i === now ? "now" : got ? "got" : ""} aria-current={i === now ? "true" : undefined}><b>Day {i + 1}</b><Art svg={packetArt(got ? "open" : i === now ? "today" : "later")} /><em><Coin />{jin}</em>{got && <u>✓</u>}</li>; })}</ol>
        {open ? <button key="close" autoFocus className="btn" onClick={() => setOpened(null)}><Zh t="出 chū|发 fā|！" /><b>Let's go!</b></button>
          : <button key="open" autoFocus className="btn" onClick={() => { play("coin"); play("master", 0.3); setOpened(at); onOpen(); }}><Zh t="打 dǎ|开 kāi" /><b>Open it</b></button>}
        <p>{open ? `Come back tomorrow for ${GIFTS[(now + 1) % GIFTS.length]}.` : "Miss a day? You carry on where you stopped."}</p>
      </div>
    </div>
  );
}
