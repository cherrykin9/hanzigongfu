import { useEffect, useMemo, useRef, useState } from "react";
import { hero, teacher, necromancer, jiangshi, niuTou, hairGhost } from "../art/chars.js";
import { dojoScene, cloudArt, raysArt } from "../art/scenes.js";
import { cityScene, lantern, medal, mistArt, ITEM } from "../art/boss.js";
import { WORDS, sayOf } from "../words.js";
import { TREASURES, medalCount } from "./rules.js";
import { HIT_CHI, WIN_CHI, newFight, roundOf, afterAnswer, heartsFor, lanternHearts } from "./boss.js";
import { play, fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Heart } from "./ui.jsx";
import { RestButton } from "./House.jsx";
import { QuestionScroll, useQuestion } from "./Question.jsx";

const ROUNDS = [["雾 wù", "Mist"], ["影 yǐng|子 zi", "Shadows"], ["妖 yāo|王 wáng", "Boss"]];
const wordOf = (item) => WORDS.find((w) => w.id === item.id);
const Hearts = ({ n, max = n }) => Array.from({ length: max }, (_, i) => <Heart key={i} on={i < n} />);

function Fight({ art, look, maxHp, start, total, speak, onAnswer, onWin, onLose, onBack }) {
  const left = useRef(start), hp = useRef(maxHp), muted = useRef(false);
  const [item, setItem] = useState(start[0]); // the one being asked; the round changes with it, not with the hit
  const modeOf = (i) => (muted.current && i.mode === "sound" ? "pinyin" : i.mode);
  const state = useQuestion(wordOf(item), (right) => {
    left.current = afterAnswer(left.current, right);
    if (right) play("hit", 0.2);
    else hp.current -= 1;
    onAnswer(item.id, right, left.current);
  }, () => {
    if (!left.current.length) return onWin();
    if (!hp.current) return onLose();
    const next = left.current[0];
    setItem(next);
    return { word: wordOf(next), mode: modeOf(next) };
  }, item.mode);
  const { q, right, change } = state;
  useEffect(() => { if (q.mode === "sound") speak(sayOf(q.word)); }, [q]);

  const round = roundOf(item), done = total - left.current.length;
  const struck = right ? " hurt" : right === false ? " lunge" : "";
  const kid = useMemo(() => hero({ ...look, pose: right ? "attack" : "idle" }), [right]);
  const foes = useMemo(() => ({ boss: necromancer(), mist: mistArt(), shades: [[niuTou(), 960, 250, 190], [hairGhost(), 842, 330, 200], [jiangshi(), 930, 388, 230]] }), []);
  const foe = (svg, left, top, width, look) => <Art key={left} svg={svg} className={`fighter foe ${look}${struck}`} style={{ left, top, width }} />;

  return (
    <Stage art={art}>
      {round === 0 ? foe(foes.boss, 868, 230, 300, "ghost") : round === 1 ? foes.shades.map((s) => foe(...s, "shade")) : foe(foes.boss, 840, 268, 330, "glow")}
      {round === 0 && <Art svg={foes.mist} style={{ left: 822, top: 258, width: 350 }} />}
      <Art svg={kid} className={"fighter mirrored" + (right ? " lunge" : right === false ? " hurt" : "")} style={{ left: 0 }} />
      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      <ol className="pill rounds" style={{ left: 96, top: 8, margin: 0, listStyle: "none" }}>
        {ROUNDS.map(([zh, en], i) => <li key={en} aria-current={i === round ? "step" : undefined}><span className={i < round ? "done" : i === round ? "now" : ""} style={{ display: "block" }}><Zh t={zh} /><b>{en}{i < round ? " ✓" : ""}</b></span></li>)}
      </ol>
      <div className="pill hearts" role="img" aria-label={`${hp.current} of ${maxHp} hearts left`} style={{ left: 24, top: 206 }}><Hearts n={hp.current} max={maxHp} /></div>
      <div className="pill foe-life" role="img" aria-label={`Boss: ${total - done} of ${total} left`} style={{ right: 20, top: 22 }}><Heart on /><span className="bar"><i style={{ width: `${((total - done) / total) * 100}%` }} /></span><b>{total - done}</b></div>
      <QuestionScroll state={{ ...state, change: (mode) => { muted.current = true; change(mode); } }} speak={speak} style={{ left: 350, top: 112, width: 480 }} />
    </Stage>
  );
}

export default function Boss({ progress, visit, look, speak, again, onSave, onWear, onTired, onRest, onExit }) {
  const [phase, setPhase] = useState(again ? "fight" : "arrive"); // then fight, and rest or win; straight back in after a rest
  const [fight, setFight] = useState(() => (progress.boss?.visit === visit.start ? { ...progress.boss, tries: progress.boss.tries + 1 } : newFight(progress, visit.start)));
  const maxHp = heartsFor(look, visit.lanterns);
  const art = useMemo(() => ({ city: cityScene(), room: dojoScene({ lanterns: false }), boss: necromancer(), kid: hero(look) }), []);

  // Damage, Chi and answers are saved when a try ends, and if he leaves or the iPad goes to sleep in the middle.
  const missed = useRef([]), unsaved = useRef({ answers: [], hits: 0 }), latest = useRef(null);
  latest.current = { fight, onSave };
  function bank() {
    const { answers, hits } = unsaved.current;
    if (!answers.length) return;
    unsaved.current = { answers: [], hits: 0 };
    latest.current.onSave(latest.current.fight, answers, hits);
  }
  useEffect(() => {
    const onHide = () => document.hidden && bank();
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);
  function answered(id, right, left) {
    unsaved.current.answers.push([id, right]);
    if (right) unsaved.current.hits += 1; else missed.current.push(id);
    setFight((f) => ({ ...f, left }));
  }
  const finish = (next) => { bank(); setPhase(next); };
  const leave = () => { bank(); onExit(); };
  const home = <button className="btn jade" onClick={leave}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>;

  if (phase === "fight") return <Fight art={art.city} look={look} maxHp={maxHp} start={fight.left} total={fight.total} speak={speak} onAnswer={answered} onWin={() => { finish("win"); fanfare(); }} onLose={() => { finish("rest"); onTired({ words: missed.current, hearts: maxHp }); }} onBack={leave} />;

  if (phase === "rest") return (
    <Stage art={art.room}>
      <Art svg={teacher()} style={{ left: 40, top: 268, width: 300 }} />
      <div className="talk" style={{ left: 62, top: 146 }}><Zh t="休 xiū|息 xi|一 yí|下 xià|！" /><b>Rest a little!</b></div>
      <Art svg={hero({ ...look, weapon: "none" })} style={{ left: 905, top: 460, width: 220 }} />
      <Scroll className="result" style={{ left: 400, top: 150, width: 450 }}>
        <Zh t="再 zài|来 lái|！" /><b>{fight.left.length < fight.total ? "You wore him down!" : "Good try!"}</b>
        <div className="worn"><Art svg={art.boss} /><div><span className="bar"><i style={{ width: `${(fight.left.length / fight.total) * 100}%` }} /></span><b>Only {fight.left.length} left to beat</b><p>He keeps this damage. Rest, and you have all {maxHp} hearts again.</p></div></div>
        <div className="row"><RestButton onClick={onRest} />{home}</div>
        <p>He stays until Sunday night.</p>
      </Scroll>
    </Stage>
  );

  if (phase === "win") {
    const medals = medalCount(progress), gift = TREASURES.find((t) => t.medals === medals);
    return (
      <Stage art={art.room}>
        <Art svg={raysArt()} style={{ left: -650, top: -610, width: 1900 }} />
        <Art svg={cloudArt()} style={{ left: 120, top: 520, width: 400 }} />
        <Art svg={hero({ ...look, ...(gift && { [gift.slot]: gift.id }), pose: "jump" })} style={{ left: 150, top: 200, width: 330 }} />
        <Art svg={medal()} style={{ left: 228, top: 40, width: 160 }} />
        <Scroll className="result" style={{ left: 530, top: gift ? 96 : 170, width: 580 }}>
          <Zh t="你 nǐ|赢 yíng|了 le|！" /><b>You beat the boss! Medal number {medals}.</b>
          <div className="earned"><Coin /> +{fight.total * HIT_CHI + WIN_CHI} Chi</div>
          <p>{HIT_CHI} for each of {fight.total} characters, {WIN_CHI} for winning</p>
          {gift && <div className="gift"><Art svg={ITEM[gift.id]} /><div><Zh t={gift.zh} /><b>{gift.en}</b><p>For {medals} medals. Chi can't buy this one!</p></div></div>}
          <div className="row">{gift && <button className="btn" onClick={() => { onWear(gift.slot, gift.id); onExit(); }}><Zh t="穿 chuān|上 shàng" /><b>Wear it</b></button>}{home}</div>
        </Scroll>
      </Stage>
    );
  }

  const extra = lanternHearts(visit.lanterns);
  return (
    <Stage art={art.city}>
      <Back onClick={onExit} style={{ left: 20, top: 60 }} />
      <Art svg={art.boss} className="glow" style={{ left: 690, top: 150, width: 470 }} />
      <Art svg={art.kid} className="mirrored" style={{ left: 30, top: 300, width: 330 }} />
      <Scroll className="arrive" style={{ left: 370, top: 128, width: 430 }}>
        <Zh t="妖 yāo|王 wáng|来 lái|了 le|！" /><b>The boss is here!</b>
        <p>{fight.left.length < fight.total ? `Only ${fight.left.length} left to beat!` : "He leaves on Sunday night"}</p>
        <div className="sums">
          <span>Your hearts</span><i role="img" aria-label="5 hearts"><Hearts n={5} /></i>
          {look.armour !== "none" && <><span>Your armour</span><i role="img" aria-label="1 heart"><Hearts n={1} /></i></>}
          <span className="lit"><Art svg={lantern(visit.lanterns > 0)} />{visit.lanterns} lantern{visit.lanterns === 1 ? "" : "s"} lit</span><i role="img" aria-label={`${extra} hearts`}>{extra ? <Hearts n={extra} /> : "5 give a heart"}</i>
        </div>
        <button className="btn big" onClick={() => setPhase("fight")}><Zh t="开 kāi|始 shǐ" /><b>Start the fight</b></button>
      </Scroll>
    </Stage>
  );
}
