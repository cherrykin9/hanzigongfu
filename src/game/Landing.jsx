// What the game is, for parents: the first page on a device without a Family Code, and from the parent page (onBack). It scrolls, so an upright phone works.
import { useMemo } from "react";
import "@fontsource/andika/400.css";
import { WORDS } from "../words.js";
import { WRITE, WRITE_LESSONS } from "../write.js";
import { TALES } from "../tales.js";
import { hero } from "../art/chars.js";
import { farLayer, cloudArt } from "../art/scenes.js";
import { MOST } from "../players.js";
import { NEW_LOOK } from "./Loading.jsx";
import { Zh, Art } from "./ui.jsx";

const HOW = [
  ["school", "学 xué", "Learn at School", "Teacher shows a few new characters a day and asks about the old ones."],
  ["fight", "打 dǎ", "Beat the demons", "Right answers win the fight. A wrong one costs a heart, never a character."],
  ["map", "玩 wán", "Explore", "Earn belts and Jin, help the villagers, raise a pet and fill a house."],
];
const LEARN = [[WORDS.length, "characters to read"], [WRITE.P1.length + WRITE.P2.length, "characters to write by hand"], [WRITE_LESSONS.length, "lessons, from 1A to 2B"], [TALES.length, "short stories to read"]];
const PARENTS = ["10 to 15 minutes a day is enough", "See what your child knows, and what keeps going wrong", "Add the words for the next spelling test", "No ads, and nothing to pay", `Up to ${["", "one", "two", "three", "four"][MOST]} children, each with their own game`];
const ASKED = [
  ["What do I need?", "An iPad is best. A computer works, and so does a phone turned sideways. Turn the sound on, as the game reads the Chinese aloud."],
  ["What is a Family Code?", "Six letters and numbers the game makes for you, in place of an account. Type it on another device to carry on there. Keep it to yourself: anyone who has it can open your game."],
  ["What is saved?", "Your child's progress in the game, and any name you type for a player. We never ask for an email, a surname, a birthday or a school."],
  ["Does my child need to know any Chinese?", "No. It starts from the first lesson of Primary 1. A child in Primary 2 can start from there."],
];

export default function Landing({ onStart, onCode, onBack }) {
  const art = useMemo(() => ({ sky: farLayer(), cloud: cloudArt(), kid: hero({ ...NEW_LOOK, pose: "attack", weapon: "staff" }) }), []);
  const start = onBack ? <button className="btn" onClick={onBack}><Zh t="回 huí|去 qù" /><b>Back</b></button> : <button className="btn" onClick={onStart}><Zh t="开 kāi|始 shǐ" /><b>Start playing</b></button>;
  return (
    <div className="hz lp">
      <header>
        <Art svg={art.sky} className="sky" />
        <div className="lp-top">
          <div className="lp-lead">
            <h1><Zh t="文 wén|武 wǔ|小 xiǎo|侠 xiá" /></h1>
            <div className="lp-say"><p>A kung fu game for learning Primary 1 and 2 Chinese characters.</p>
              <div className="lp-go">{start}{!onBack && <button className="btn jade" onClick={onCode}><Zh t="我 wǒ|有 yǒu" /><b>I have a code</b></button>}</div></div>
          </div>
          <div className="stand"><Art svg={art.cloud} /><Art svg={art.kid} /></div>
        </div>
      </header>
      <main>
        <section><h2>The Demon King took all the characters</h2><p>Every character your child learns comes back.</p>
          <div className="lp-how">{HOW.map(([pic, zh, title, text]) => <div key={pic}><img src={`/landing/${pic}.webp`} alt="" width="1180" height="820" /><div><Zh t={zh} /><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
        <section><h2>What they learn</h2><p>The characters follow the MOE Primary 1 and 2 lists, lesson by lesson, so practice matches school.</p>
          <div className="lp-nums">{LEARN.map(([n, what]) => <div key={what}><strong>{n}</strong>{what}</div>)}</div></section>
        <section className="lp-two"><div><h2>For parents</h2><ul>{PARENTS.map((t) => <li key={t}>{t}</li>)}</ul></div><img src="/landing/parents.webp" alt="The page for parents, with a summary of the week and ways to help" width="1060" height="780" loading="lazy" /></section>
        <section><h2>Good to know</h2>{ASKED.map(([q, a]) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</section>
      </main>
      <footer><h2>{onBack ? "That is the game" : "Ready?"}</h2>{start}<small>Made by a parent for their own child and shared with friends. Not made or endorsed by MOE or the textbook publisher.</small></footer>
    </div>
  );
}
