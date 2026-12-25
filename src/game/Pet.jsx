// His pet: how big it is and what makes it grow. Also shown by itself on the day it has grown.
import { useEffect, useMemo, useState } from "react";
import { petOf, PET_SCALE } from "../art/pets.js";
import { dojoScene, raysArt } from "../art/scenes.js";
import { PET_GROWS } from "./rules.js";
import { fanfare, play } from "./sound.js";
import { Zh, Art, Stage, Back, Listen, plainZh } from "./ui.jsx";

const SIZES = [["小 xiǎo", "Small"], ["大 dà", "Big"], ["很 hěn|大 dà", "Very big"]];

export default function Pet({ pet, growth: { size, more }, grew, speak, onDone, onParent }) {
  const { zh, en, draw } = petOf(pet), name = en.toLowerCase();
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), rays: raysArt(), idle: draw("idle"), happy: draw("happy") }), [pet.id]);
  const [happy, setHappy] = useState(grew);
  useEffect(() => { if (grew) fanfare(); }, []);
  useEffect(() => { if (!happy || grew) return; const t = setTimeout(() => setHappy(false), 1200); return () => clearTimeout(t); }, [happy]);
  const width = 250 * PET_SCALE[size];
  return (
    <Stage art={art.room} onParent={onParent}>
      {grew && <Art svg={art.rays} style={{ left: -660, top: -510, width: 1900 }} />}
      {!grew && <Back onClick={onDone} style={{ left: 20, top: 60 }} />}
      <button className="pet" style={{ left: 290 - width / 2, top: 650 - width * 1.19, width }} aria-label={`Say hello to the ${name}`} onClick={() => { play("jump"); speak("你好！"); setHappy(true); }}><Art svg={happy ? art.happy : art.idle} className={happy ? "hop" : ""} /></button>
      <div className="case pet-card" style={{ left: 590, top: 130, width: 530 }}>
        <Zh t={grew ? `${zh}|长 zhǎng|大 dà|了 le|！` : zh} /><b>{grew ? `Your ${name} grew!` : en}</b>
        <Listen onClick={() => speak(plainZh(zh) + (grew ? "长大了！" : ""))} />
        <ol>{SIZES.map(([z, e], i) => <li key={e} className={i === size ? "now" : i > size ? "todo" : ""}><Art svg={art.idle} style={{ width: 74 * PET_SCALE[i] }} /><Zh t={z} /><b>{e}</b></li>)}</ol>
        <p>{more ? `Master ${more} more character${more === 1 ? "" : "s"} and it grows!` : "It is as big as it can be. Well done!"}</p>
        {grew && <button className="btn" onClick={onDone}><Zh t="太 tài|好 hǎo|了 le|！" /><b>Hooray!</b></button>}
      </div>
    </Stage>
  );
}
