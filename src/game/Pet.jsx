// His pet: feed it, call out tricks, name it, and see how big it is. Also shown by itself on the day it has grown.
import { useEffect, useMemo, useRef, useState } from "react";
import { petOf, PET_SCALE } from "../art/pets.js";
import { foodArt } from "../art/food.js";
import { dojoScene, raysArt } from "../art/scenes.js";
import { sayOf } from "../words.js";
import { todayStr } from "../dates.js";
import { PET_GROWS } from "./rules.js";
import { nameFrom } from "./boss.js";
import { petOn } from "./petstall.js";
import { CALLS, MEALS, mealOf, mealsOn, tricksOf } from "./petplay.js";
import { fanfare, play } from "./sound.js";
import { useNumberKeys } from "./Question.jsx";
import { Zh, Art, Stage, Back, Dots, Heart, Listen, plainZh } from "./ui.jsx";

const SIZES = [["小 xiǎo", "Small"], ["大 dà", "Big"], ["很 hěn|大 dà", "Very big"]];
const TABS = [["eat", "吃 chī", "Eat"], ["tricks", "玩 wán", "Tricks"], ["name", "名 míng|字 zi", "Name"], ["size", "长 zhǎng|大 dà", "Growing"]];
const TRICK_MS = 2600;

// Read what it wants, tap the food. A miss costs nothing; after two the right one glows.
function Eat({ pet, meals, speak, onFeed, onHappy }) {
  const [n, setN] = useState(meals), [missed, setMissed] = useState([]), [ate, setAte] = useState(false);
  const { want, from } = mealOf(pet, todayStr(), Math.min(n, MEALS - 1)), say = () => speak(`我想${plainZh(want.zh)}！`);
  const full = n >= MEALS;
  function give(f) {
    if (ate || full || missed.includes(f.id)) return;
    if (f !== want) { play("wrong"); setMissed([...missed, f.id]); return say(); }
    play("right"); speak(f.zh.startsWith("喝") ? "好喝！" : "好吃！"); setAte(true); onHappy(f); onFeed();
  }
  useNumberKeys(from, give);
  if (full) return <><Zh t="我 wǒ|吃 chī|饱 bǎo|了 le|！" /><b>I am full! See you tomorrow.</b><Dots done={MEALS} total={MEALS} /></>;
  return (
    <>
      <Zh t={ate ? want.zh : "它 tā|想 xiǎng|要 yào|什 shén|么 me|？"} /><b role="status">{ate ? want.en : "What does it want?"}</b>
      <div className="foods">{from.map((f, i) => <button key={f.id} aria-label={`Food ${i + 1}`} aria-keyshortcuts={i + 1} className={ate && f === want ? "good" : missed.includes(f.id) ? "bad" : missed.length > 1 ? "glows" : ""} onClick={() => give(f)}><Art svg={foodArt(f.id)} /></button>)}</div>
      <Dots done={n + ate} total={MEALS} />
      {ate ? <button className="btn" autoFocus onClick={() => { setN(n + 1); setAte(false); setMissed([]); onHappy(null); }}><Zh t={n + 1 < MEALS ? "再 zài|来 lái|！" : "吃 chī|饱 bǎo|了 le|！"} /><b>{n + 1 < MEALS ? "One more!" : "All full!"}</b></button> : <Listen onClick={say} />}
      {!ate && <p>Read what it says, then tap the food.</p>}
    </>
  );
}

export default function Pet({ progress, growth: { size, more }, grew, speak, onRoom, onClothes, onFeed, onName, onDone, onParent }) {
  const { pet } = progress, { zh, en, draw } = petOf(petOn(progress)), kind = en.toLowerCase(), name = nameFrom(progress.petName) || { zh, en };
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), rays: raysArt(), idle: draw("idle"), happy: draw("happy"), asleep: draw("asleep") }), [pet.id]);
  const meals = mealsOn(progress, todayStr()), [tab, setTab] = useState(meals < MEALS ? "eat" : "tricks");
  const [mood, setMood] = useState(grew ? { look: "hop" } : null); // what it is doing: { look, food, says }
  const timer = useRef(null);
  useEffect(() => { if (grew) fanfare(); return () => clearTimeout(timer.current); }, []);
  const act = (doing) => { clearTimeout(timer.current); setMood({ ...doing, at: Date.now() }); timer.current = setTimeout(() => setMood(null), TRICK_MS); };
  const open = (id) => { play("tap"); clearTimeout(timer.current); setMood(null); id === "name" ? onName() : setTab(id); };
  const width = 250 * PET_SCALE[size], top = 650 - width * 1.19;
  const says = mood?.says || (mood?.food ? [mood.food.zh.startsWith("喝") ? "好 hǎo|喝 hē|！" : "好 hǎo|吃 chī|！", "Yummy!"] : !mood && !grew && tab === "eat" && meals < MEALS ? [`我 wǒ|想 xiǎng|${mealOf(pet, todayStr(), meals).want.zh}|！`] : !mood && !grew && tab === "eat" ? ["来 lái|我 wǒ|的 de|房 fáng|间 jiān|！", "Come to my room!"] : null);
  return (
    <Stage art={art.room} onParent={onParent}>
      {grew && <Art svg={art.rays} style={{ left: -660, top: -510, width: 1900 }} />}
      {!grew && <Back onClick={onDone} style={{ left: 20, top: 60 }} />}
      {!grew && <div className="sign now" style={{ left: 104, top: 24 }}><Zh t={name.zh} /><b>{name.en}{progress.petName && `, my ${kind}`}</b></div>}
      <button className="pet" style={{ left: 290 - width / 2, top, width }} aria-label={`Say hello to the ${kind}`} onClick={() => { play("jump"); speak("你好！"); act({ look: "hop", says: ["你 nǐ|好 hǎo|！", "Hello!"] }); }}><Art key={mood?.at} svg={mood?.look === "sleeps" ? art.asleep : mood && mood.look !== "sits" ? art.happy : art.idle} className={mood?.look || ""} /></button>
      {says && <div className="talk pet-says" style={{ left: 290, top: Math.max(118, top - 92) }}><Zh t={says[0]} />{says[1] && <b>{says[1]}</b>}</div>}
      {mood?.food && <><Art svg={foodArt(mood.food.id)} style={{ left: 300 + width / 2, top: 560, width: 110 }} /><div className="loves" style={{ left: 130, top: top + 10 }} aria-hidden="true"><Heart on /><Heart on /><Heart on /></div></>}
      {mood?.look === "sings" && <div className="loves notes" style={{ left: 120, top: top + 10 }} aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></div>}
      {mood?.look === "sleeps" && <div className="loves notes" style={{ left: 330, top: top + 10 }} aria-hidden="true"><i>z</i><i>z</i><i>Z</i></div>}
      {!grew && <button className="btn gold" style={{ left: onClothes ? 70 : 176, top: 690 }} onClick={onRoom}><Zh t="它 tā|的 de|房 fáng|间 jiān" /><b>Its room</b></button>}
      {!grew && onClothes && <button className="btn gold" style={{ left: 320, top: 690 }} onClick={onClothes}><Zh t="它 tā|的 de|衣 yī|服 fu" /><b>Its clothes</b></button>}
      <div className="case pet-card" style={{ left: 590, top: 110, width: 530 }}>
        {!grew && <div className="pages" role="tablist">{TABS.map(([id, z, e]) => <button key={id} role="tab" aria-selected={id === tab} className={"tab" + (id === tab ? " on" : "")} onClick={() => open(id)}><Zh t={z} /><b>{e}</b></button>)}</div>}
        {(grew || tab === "size") && <>
          <Zh t={grew ? `${name.zh}|长 zhǎng|大 dà|了 le|！` : zh} /><b>{grew ? `Your ${kind} grew!` : en}</b>
          <Listen onClick={() => speak(plainZh(grew ? name.zh : zh) + (grew ? "长大了！" : ""))} />
          <ol>{SIZES.map(([z, e], i) => <li key={e} className={i === size ? "now" : i > size ? "todo" : ""}><Art svg={art.idle} style={{ width: 74 * PET_SCALE[i] }} /><Zh t={z} /><b>{e}</b></li>)}</ol>
          <p>{more ? `Master ${more} more character${more === 1 ? "" : "s"} and it grows!` : "It is as big as it can be. Well done!"}</p>
          {grew && <button className="btn" onClick={onDone}><Zh t="太 tài|好 hǎo|了 le|！" /><b>Hooray!</b></button>}
        </>}
        {!grew && tab === "eat" && <Eat pet={pet} meals={meals} speak={speak} onFeed={onFeed} onHappy={(food) => setMood(food && { look: "hop", food })} />}
        {!grew && tab === "tricks" && <>
          <b>Tap a word and it does it</b>
          <div className="tricks">{tricksOf(progress).map(({ word, en: does, look, known }) => <button key={word.id} disabled={!known} onClick={() => { play("tap"); speak(sayOf(word)); act({ look, says: look === "calls" ? CALLS[pet.id] : undefined }); }}><Zh t={known ? `${word.hanzi} ${word.pinyin}` : "？"} /><b>{known ? does : `Learn ${word.hanzi}`}</b></button>)}</div>
          <p>Learn the character, and it learns the trick.</p>
        </>}
      </div>
    </Stage>
  );
}
