import { useEffect, useMemo, useRef, useState } from "react";
import { hero, teacher, necromancer, jiangshi, niuTou, hairGhost } from "../art/chars.js";
import { dojoScene, cloudArt, raysArt } from "../art/scenes.js";
import { LAIRS } from "../art/lairs.js";
import { cityScene, lantern, medal, mistArt, ITEM } from "../art/boss.js";
import { WORDS, sayOf } from "../words.js";
import { bigNian, crackers, firework } from "../art/newyear.js";
import { DEMON_ART, demonAt, book } from "../art/demons.js";
import { FESTIVE, TREASURES, medalCount } from "./rules.js";
import { hurtOn, maxHearts } from "./rest.js";
import { todayStr } from "../dates.js";
import { HIT_CHI, WIN_CHI, EXTRA, demonOn, nameOf, nextFromBook, newFight, roundOf, afterAnswer, heartsFor, lanternHearts } from "./boss.js";
import { play, fanfare } from "./sound.js";
import { landsAt } from "../art/strikes.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Heart } from "./ui.jsx";
import { RestButton } from "./House.jsx";
import { Cheer, Clash, Guard, QuestionScroll, useEscape, useQuestion } from "./Question.jsx";

const ROUNDS = [["雾 wù", "Mist"], ["影 yǐng|子 zi", "Shadows"], ["妖 yāo|王 wáng", "Demon King"]];
const ART = { ...DEMON_ART, nian: ({ beaten = 0 } = {}) => bigNian({ scared: beaten > 0 }) }; // Nian is not from the book
const wordOf = (item) => WORDS.find((w) => w.id === item.id);
const Hearts = ({ n, max = n }) => Array.from({ length: max }, (_, i) => <Heart key={i} on={i < n} />);

const SAYS = { gold: ["他 tā|说 shuō|什 shén|么 me|？", "What did he shout?"] };

function Fight({ art, look, king, demon, name, maxHp, startHp, start, total, speak, onAnswer, onHurt, onWin, onLose, onBack }) {
  const left = useRef(start), hp = useRef(startHp), muted = useRef(false);
  const [item, setItem] = useState(start[0]); // the one being asked; the round changes with it, not with the hit
  const nian = demon.id === "nian";
  const modeOf = (i) => (muted.current && i.mode === "sound" ? "pinyin" : i.mode);
  const state = useQuestion(wordOf(item), (right) => {
    left.current = afterAnswer(left.current, right);
    if (right) play(nian ? "crackers" : "hit", landsAt(look.weapon));
    onAnswer(item.id, right, left.current);
  }, () => {
    if (!left.current.length) return onWin();
    if (!hp.current) return onLose();
    const next = left.current[0];
    setItem(next);
    return { word: wordOf(next), mode: modeOf(next) };
  }, item.mode, () => { hp.current -= 1; onHurt(item.id); });
  const { q, right, change } = state;
  useEscape(onBack);
  useEffect(() => { if (q.mode === "sound") speak(sayOf(q.word)); }, [q]);

  const round = roundOf(item), done = total - left.current.length;
  const foes = useMemo(() => ({ boss: king(), mist: mistArt(), shades: [[niuTou(), 960, 250, 190], [hairGhost(), 842, 330, 200], [jiangshi(), 930, 388, 230]] }), []);
  const beaten = demon.mode ? done / total : 0, paint = ART[demon.id], drawn = useMemo(() => paint?.({ beaten }), [beaten]);
  const foe = (svg, left, top, width, look) => <Art key={left} svg={svg} className={look} style={{ left, top, width }} />;

  return (
    <Stage art={art}>
      {nian && <Art svg={crackers(total, done)} style={{ left: 1072, top: 92, width: 108 }} />}
      <Clash look={look} right={right} guard={state.guard} last={done === total}>
        {nian ? foe(drawn, 846, 330, 270, "") : drawn ? foe(drawn, 800, 272, 372, "") : round === 0 ? foe(foes.boss, 868, 230, 300, "ghost") : round === 1 ? foes.shades.map((s) => foe(...s, "shade")) : foe(foes.boss, 840, 268, 330, "glow")}
        {!drawn && round === 0 && <Art svg={foes.mist} style={{ left: 822, top: 258, width: 350 }} />}
      </Clash>
      <Cheer look={look} right={right} />
      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      {drawn ? <div className="pill foe-name" style={{ left: 96, top: 12 }}><Zh t={name.zh} /><b>{name.en}</b></div> : <ol className="pill rounds" style={{ left: 96, top: 8, margin: 0, listStyle: "none" }}>
        {[...ROUNDS.slice(0, 2), [name.zh, demon === name ? ROUNDS[2][1] : name.en]].map(([zh, en], i) => <li key={en} aria-current={i === round ? "step" : undefined}><span className={i < round ? "done" : i === round ? "now" : ""} style={{ display: "block" }}><Zh t={zh} /><b>{en}{i < round ? " ✓" : ""}</b></span></li>)}
      </ol>}
      <div className="pill hearts" role="img" aria-label={`${hp.current} of ${maxHp} hearts left`} style={{ left: 24, top: 206 }}><Hearts n={hp.current} max={maxHp} /></div>
      <div className="pill foe-life" role="img" aria-label={`${name.en}: ${total - done} of ${total} left`} style={{ right: 20, top: 22 }}>{nian ? <b>{total - done} firecracker{total - done === 1 ? "" : "s"} left</b> : <><Heart on /><span className="bar"><i style={{ width: `${((total - done) / total) * 100}%` }} /></span><b>{total - done}</b></>}</div>
      <QuestionScroll state={{ ...state, change: (mode) => { muted.current = true; change(mode); } }} speak={speak} say={SAYS[demon.id]} style={{ left: 350, top: 112, width: 480 }} />
      <Guard state={state} at={{ left: 24, top: 146 }} say={6} />
    </Stage>
  );
}

export const demonPicture = (id) => (ART[id] || necromancer)();

export default function Boss({ progress, visit, look, speak, again, onSave, onWear, onHurt, onTired, onRest, onRename, onExit }) {
  const [phase, setPhase] = useState(again ? "fight" : "arrive"); // then fight, and rest or win (after "book", if it goes back there); straight back in after a rest
  const [fight, setFight] = useState(() => (!visit.trial && progress.boss?.visit === visit.start ? { ...progress.boss, tries: progress.boss.tries + 1 } : newFight(progress, visit.start)));
  const demon = demonOn(visit.start), name = nameOf(demon, progress), maxHp = heartsFor(look, visit.lanterns), lost = hurtOn(progress, todayStr()).lost;
  const nian = demon.id === "nian";
  const friend = !demon.mode && !!progress.story?.gold, king = () => necromancer(friend ? { glad: true, pupil: true } : {}); // he has joined the school
  const art = useMemo(() => ({ city: (LAIRS[demon.id] || cityScene)(), room: dojoScene({ lanterns: false }), boss: (ART[demon.id] || king)(), kid: hero(look) }), []);

  // Damage, Jin and answers are saved when a try ends, and if he leaves or the iPad goes to sleep in the middle.
  const unsaved = useRef({ answers: [], hits: 0 }), latest = useRef(null);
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
    if (right) unsaved.current.hits += 1;
    setFight((f) => ({ ...f, left }));
  }
  const finish = (next) => { bank(); setPhase(next); };
  const leave = () => { bank(); onExit(); };
  const home = <button className="btn jade" onClick={leave}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>;

  if (phase === "fight") return <Fight art={art.city} king={king} look={look} demon={demon} name={name} maxHp={maxHp} startHp={maxHp - lost} start={fight.left} total={fight.total} speak={speak} onAnswer={answered} onHurt={onHurt} onWin={() => { finish(demon.mode && !nian ? "book" : "win"); fanfare(); }} onLose={() => { finish("rest"); onTired({ max: maxHp }); }} onBack={leave} />;

  if (phase === "rest") return (
    <Stage art={art.room}>
      <Art svg={teacher()} style={{ left: 40, top: 268, width: 300 }} />
      <div className="talk" style={{ left: 62, top: 146 }}><Zh t="休 xiū|息 xi|一 yí|下 xià|！" /><b>Rest a little!</b></div>
      <Art svg={hero({ ...look, weapon: "none" })} style={{ left: 905, top: 460, width: 220 }} />
      <Scroll className="result" style={{ left: 400, top: 150, width: 450 }}>
        <Zh t="再 zài|来 lái|！" /><b>{fight.left.length < fight.total ? "You are getting closer!" : "Good try!"}</b>
        <div className="worn"><Art svg={art.boss} /><div><span className="bar"><i style={{ width: `${(fight.left.length / fight.total) * 100}%` }} /></span><b>Only {fight.left.length} left to beat</b><p>That stays. Rest, and you have all {maxHp} hearts again.</p></div></div>
        <div className="row"><RestButton onClick={onRest} />{home}</div>
        <p>The fight is open until Sunday night.</p>
      </Scroll>
    </Stage>
  );

  if (phase === "book") {
    const next = nextFromBook(visit.start), shadow = DEMON_ART[next.demon.id]().replace(/#[0-9a-f]{6}/gi, "#6A4A3A");
    return (
      <Stage art={art.room}>
        <Art svg={raysArt()} style={{ left: -360, top: -540, width: 1900 }} />
        <Art svg={book(demonAt(art.boss, -120, -175, 240), `<g opacity=".28">${demonAt(shadow, -105, -155, 210)}</g>`)} style={{ left: 180, top: 170, width: 820 }} />
        <div className="sign now" style={{ left: 0, right: 0, margin: "0 auto", top: 24, width: "max-content" }}><Zh t={`${name.zh}|回 huí|到 dào|书 shū|里 lǐ|了 le|！`} /><b>{name.en} is back in the book!</b></div>
        <div className="page-name" style={{ left: 262, top: 504, width: 280 }}><Zh t={name.zh} /><b>{name.en} ✓</b></div>
        <div className="page-name" style={{ left: 638, top: 504, width: 280 }}><Zh t={next.demon.zh} /><b>Comes on {new Date(next.day + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "long" })}</b></div>
        <div className="row" style={{ left: 0, right: 0, top: 696 }}><button className="btn" onClick={() => setPhase("win")}><Zh t="太 tài|棒 bàng|了 le|！" /><b>Great!</b></button></div>
      </Stage>
    );
  }

  if (phase === "win") {
    const medals = medalCount(progress), gift = TREASURES.find((t) => t.medals === medals), hat = FESTIVE.find((f) => f.won === "nian");
    if (nian) return (
      <Stage art={art.city}>
        {[["#FFD23F", 60, 30, 230], ["#F0705A", 300, 120, 150], ["#8CC4E8", 930, 20, 210]].map(([c, left, top, width]) => <Art key={c} svg={firework(c)} style={{ left, top, width }} />)}
        <Art svg={bigNian({ scared: true })} style={{ left: 60, top: 520, width: 150, transform: "rotate(-9deg)", opacity: 0.85 }} />
        <Art svg={hero({ ...look, headband: hat.id, pose: "salute" })} style={{ left: 210, top: 250, width: 320 }} />
        <Art svg={medal()} style={{ left: 40, top: 250, width: 120 }} />
        <Scroll className="result" style={{ left: 570, top: gift ? 40 : 120, width: 500 }}>
          <Zh t="年 nián|跑 pǎo|了 le|！" /><b>Nian ran away! Medal number {medals}.</b>
          <div className="earned"><Coin /> +{fight.total * HIT_CHI + WIN_CHI} Jin</div>
          <div className="gift nian-gift"><Art svg={hero({ ...look, headband: hat.id })} /><div><Zh t={hat.zh} /><b>{hat.en}</b><p>For the Year of the Goat. Jin can't buy it!</p></div></div>
          {gift && <div className="gift nian-gift"><Art svg={ITEM[gift.id]} /><div><Zh t={gift.zh} /><b>{gift.en}</b><p>For {medals} medals. It is in your wardrobe.</p></div></div>}
          <div className="row"><button className="btn" onClick={() => { onWear(hat.slot, hat.id); onExit(); }}><Zh t="戴 dài|上 shàng" /><b>Wear the hat</b></button>{home}</div>
        </Scroll>
      </Stage>
    );
    return (
      <Stage art={art.room}>
        <Art svg={raysArt()} style={{ left: -650, top: -610, width: 1900 }} />
        <Art svg={cloudArt()} style={{ left: 120, top: 520, width: 400 }} />
        <Art svg={hero({ ...look, ...(gift && { [gift.slot]: gift.id }), pose: "salute" })} style={{ left: 150, top: 200, width: 330 }} />
        <Art svg={medal()} style={{ left: 228, top: 40, width: 160 }} />
        <Scroll className="result" style={{ left: 530, top: gift ? 96 : 170, width: 580 }}>
          <Zh t="你 nǐ|赢 yíng|了 le|！" /><b>You beat {name.en.replace("The ", "the ")}! Medal number {medals}.</b>
          <div className="earned"><Coin /> +{fight.total * HIT_CHI + WIN_CHI} Jin</div>
          <p>{HIT_CHI} for each of {fight.total} characters, {WIN_CHI} for winning</p>
          {gift && <div className="gift"><Art svg={ITEM[gift.id]} /><div><Zh t={gift.zh} /><b>{gift.en}</b><p>For {medals} medals. Jin can't buy this one!</p></div></div>}
          <div className="row">{gift && <button className="btn" onClick={() => { onWear(gift.slot, gift.id); onExit(); }}><Zh t="穿 chuān|上 shàng" /><b>Wear it</b></button>}{home}</div>
        </Scroll>
      </Stage>
    );
  }

  const extra = lanternHearts(visit.lanterns);
  return (
    <Stage art={art.city}>
      <Back onClick={onExit} style={{ left: 20, top: 60 }} />
      <Art svg={art.boss} className={nian ? "" : "glow"} style={nian ? { left: 756, top: 220, width: 410 } : { left: 690, top: 150, width: 470 }} />
      <Art svg={art.kid} className="mirrored" style={nian ? { left: 0, top: 330, width: 300 } : { left: 30, top: 300, width: 330 }} />
      {friend && <div className="talk" style={{ left: 836, top: 52 }}><Zh t="我 wǒ|们 men|一 yì|起 qǐ|练 liàn|功 gōng|吧 ba|！" /><b>Let's practise kung fu together!</b></div>}
      <Scroll className="arrive" style={nian ? { left: 304, top: 128, width: 400 } : { left: 370, top: 128, width: 430 }}>
        <Zh t={`${name.zh}|来 lái|了 le|！`} /><b>{name.en} is here!</b>
        <p>{fight.left.length < fight.total ? `Only ${fight.left.length} left to beat!` : "Leaves on Sunday night"}</p>
        {nian ? <><p>Every New Year it comes out of the dark. But it is afraid of three things:</p>
          <div className="fears">{[["红 hóng", "red"], ["火 huǒ", "fire"], ["大 dà|声 shēng", "loud noise"]].map(([zh, en]) => <div key={en}><Zh t={zh} /><b>{en}</b></div>)}</div>
          <p>Each right answer sets off a firecracker!</p></> : <div className="sums">
          <span>Your hearts now</span><i role="img" aria-label={`${maxHearts(look) - lost} of ${maxHearts(look)} hearts`}><Hearts n={maxHearts(look) - lost} max={maxHearts(look)} /></i>
          <span>For this fight</span><i role="img" aria-label={`${EXTRA} hearts`}><Hearts n={EXTRA} /></i>
          <span className="lit"><Art svg={lantern(visit.lanterns > 0)} />{visit.lanterns} lantern{visit.lanterns === 1 ? "" : "s"} lit</span><i role="img" aria-label={`${extra} hearts`}>{extra ? <Hearts n={extra} /> : "5 give a heart"}</i>
        </div>}
        {lost > 0 && <p>Rest at home first to fill the empty ones.</p>}
        <div className="row">
          {lost > 0 && <button className="btn jade" onClick={() => { onTired({ max: maxHp, again: false }); onRest(); }}><Zh t="回 huí|家 jiā|休 xiū|息 xi" /><b>Rest first</b></button>}
          <button className="btn" onClick={() => setPhase("fight")}><Zh t="开 kāi|始 shǐ" /><b>Start the fight</b></button>
        </div>
        {!demon.mode && <button className="mute" onClick={onRename}>Change his name</button>}
      </Scroll>
    </Stage>
  );
}
