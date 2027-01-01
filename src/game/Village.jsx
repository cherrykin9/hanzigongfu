// Friends' village: he walks along the road, talks to whoever lives there, does two small errands a day and goes into the buildings.
// He, the road and the camera are moved by hand each frame; React draws the rest.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero, FRIENDS } from "../art/chars.js";
import { bush } from "../art/chest.js";
import { foodArt } from "../art/food.js";
import { fu } from "../art/newyear.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { thingIcon } from "../art/petroom.js";
import { groundTile, nearLayer, wideSky } from "../art/scenes.js";
import { atTime } from "../art/time.js";
import { LIT, basket, family, gate, home, market, parcel, school, shop, tree } from "../art/village.js";
import { todayStr } from "../dates.js";
import { isNewYear } from "./newyear.js";
import { Sky } from "./Sky.jsx";
import { play } from "./sound.js";
import { tellOn } from "./telling.js";
import Telling from "./Telling.jsx";
import { BUILDINGS, ERRANDS, ERRAND_JIN, GOODS, LOST, boughtAll, chatOn, doneOn, errandsOn, listZh, streetOf, toRead } from "./village.js";
import { VILLAGERS } from "./quests.js";
import { canVisit, hasHome } from "./visits.js";
import { weatherOn } from "./weather.js";
import { Zh, Art, Stage, Back, Coin, Dots, Listen, Plus, plainZh, useTime } from "./ui.jsx";

const ART = { gate, home, family, school, market, shop, tree }, DOOR = { home: "My house", family: "Family house", school: "School", market: "The market", shop: "The shop", tree: "Storybook", gate: "Back to the map" };
const FEET = 700, SPEED = 0.46, NEAR = 130, BESIDE = 112, JUMP_MS = 620, JUMP = 150, POSES = ["idle", "walkA", "walkB", "jump"];
const nameOf = (id) => VILLAGERS.find((v) => v.id === id);
export const atNight = (art, time) => art.split(LIT).map((part, i) => (i % 2 ? part : atTime(part, time))).join("");
export const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const THANKS = ["谢 xiè|谢 xie|你 nǐ|！|你 nǐ|真 zhēn|好 hǎo|！", "Thank you! You are so kind!"], NOT_MINE = ["这 zhè|不 bú|是 shì|我 wǒ|的 de|。", "This is not mine."];
const ASKS = {
  deliver: ["请 qǐng|你 nǐ|帮 bāng|我 wǒ|，|好 hǎo|吗 ma|？", "Will you help me, please?", "Read the name and take it there."],
  shop: ["请 qǐng|你 nǐ|帮 bāng|我 wǒ|买 mǎi|东 dōng|西 xi|，|好 hǎo|吗 ma|？", "Will you buy some things for me, please?", "Read the list, buy it at the market and bring it back."],
  find: ["我 wǒ|的 de|东 dōng|西 xi|不 bú|见 jiàn|了 le|！", "I lost something!", "Read where it is, and look in the bush there."],
};
const targetOf = (e) => (e.kind === "deliver" ? `给 gěi|：|${nameOf(e.to).zh}` : e.kind === "shop" ? listZh(e.list) : e.clue);

const TELLS = [["你 nǐ|想 xiǎng|听 tīng|故 gù|事 shi|吗 ma|？", "Do you want to hear a story?"], ["故 gù|事 shi|还 hái|没 méi|有 yǒu|说 shuō|完 wán|，|你 nǐ|想 xiǎng|听 tīng|吗 ma|？", "The story isn't finished. Do you want to hear more?"]];

// start: { x, job } from when he went into a building, so he comes back out with what he was carrying. onEnter: which building, and that
export default function Village({ progress, look, quest, start, demonHere, hasFamily, speak, onQuest, onErrand, onTold, onEnter, onVisit, onBack }) {
  const today = todayStr(), time = useTime(), festive = isNewYear(today), weather = weatherOn(today, { id: "village", type: "home" });
  const { places, people, width } = useMemo(() => streetOf(progress, hasFamily), [progress.words, progress.admin, hasFamily]);
  const errands = useMemo(() => errandsOn(today, progress), [today, people]), done = doneOn(progress, today), tale = tellOn(progress, today);
  const [job, setJob] = useState(start?.job || null); // the errand he has taken: { i, has: he is carrying it }
  const [open, setOpen] = useState(null); // what is on the card
  const [near, setNear] = useState(null), [note, setNote] = useState(null), [bag, setBag] = useState({}), [help, setHelp] = useState(false), [won, setWon] = useState(0);
  const talks = useRef({}), tap = useRef(), road = useRef(), hills = useRef(), kid = useRef(), pet = useRef(), carry = useRef();
  const me = useRef({ x: start?.x ?? places[0].x + 150, dir: 1, goal: null, then: null, keys: 0, jump: 0 }).current;
  const errand = job && errands[job.i];

  const art = useMemo(() => ({
    sky: atTime(wideSky(), time), near: atTime(nearLayer("home"), time), ground: uri(atTime(groundTile(), time)), earth: atTime("#7E4F3E", time), bush: atTime(bush(), time),
    places: Object.fromEntries(Object.entries(ART).map(([id, draw]) => [id, atNight(draw(), time)])),
  }), [time]);
  const poses = useMemo(() => POSES.map((pose) => hero({ ...look, pose })), [JSON.stringify(look)]);
  const faces = useMemo(() => Object.fromEntries(people.map((p) => [p.id, FRIENDS[p.id]()])), [people]);
  const petW = look.pet && 117 * PET_SCALE[look.pet.size], petArt = useMemo(() => look.pet && petOf(look.pet).draw("idle"), [look.pet?.id]);
  const load = useMemo(() => errand && (errand.kind === "deliver" ? parcel() : errand.kind === "shop" ? basket() : thingIcon(errand.thing)), [errand]);

  // ---- talking
  const say = (zh) => speak(plainZh(zh));
  const show = (card) => { me.goal = me.then = null; me.keys = 0; setNote(null); setOpen(card); };
  const tell = (zh, en) => { setNote([zh, en]); say(zh); };
  const errandFrom = (id) => (job ? -1 : errands.findIndex((e, i) => e.from === id && !done.includes(i)));
  function talkTo(id) {
    if (job?.has) {
      if (id !== errand.to) { setHelp(true); show({ id, line: NOT_MINE, hint: "Read it again. The pinyin is there to help you now." }); return say(NOT_MINE[0]); }
      const paid = onErrand(job.i);
      setJob(null); setWon(paid); show({ id, line: THANKS, paid }); play("coin");
      return say(THANKS[0]);
    }
    if (errand && errand.from === id) return show({ id, ask: job.i });
    if (!job && quest?.villager.id === id) return onQuest();
    const i = errandFrom(id);
    if (i >= 0) { show({ id, ask: i }); return say(ASKS[errands[i].kind][0]); }
    if (tale?.id === id) { show({ id, tale }); return say(TELLS[+(tale.part > 0)][0]); }
    const n = talks.current[id] ?? 0, chat = chatOn(today, progress, id, n, { time, demonHere });
    talks.current[id] = n + 1;
    show({ id, chat, order: Math.random() < 0.5 ? [2, 6] : [6, 2] });
    say(chat[0]);
  }
  const take = (i) => { setHelp(false); setBag({}); setJob({ i, has: errands[i].kind === "deliver" }); setOpen(null); };
  function enter(id) {
    if (id === "gate") return onBack();
    if (id !== "market") return onEnter(id, { x: me.x, job });
    if (errand?.kind === "shop" && !job.has) return show({ stall: true });
    if (look.pet) return onEnter(id, { x: me.x, job });
    tell("这 zhè|是 shì|市 shì|场 chǎng|。", "This is the market. Once you have a pet, you can buy things for it here.");
  }
  function look_in(place, side) {
    if (errand?.kind !== "find" || job.has) return;
    if (errand.place === place && errand.side === side) { setJob({ ...job, has: true }); play("right"); return tell("找 zhǎo|到 dào|了 le|！", `You found it! Take it back to ${nameOf(errand.to).en}.`); }
    play("wrong"); setHelp(true); tell("这 zhè|里 lǐ|没 méi|有 yǒu|。", "Not here. Read where it is again.");
  }
  function pay() {
    if (!boughtAll(errand.list, bag)) { play("wrong"); return setOpen({ stall: true, wrong: true }); }
    play("right"); setJob({ ...job, has: true }); setOpen(null);
    tell("买 mǎi|好 hǎo|了 le|！", `Now take it back to ${nameOf(errand.to).en}.`);
  }

  // ---- walking
  const go = (x, then = null) => { me.goal = Math.min(width - 80, Math.max(80, x)); me.then = then; };
  const jump = () => { if (!me.jump) { me.jump = performance.now(); play("jump"); } };
  const goTalk = (p) => { const side = me.x < p.x ? -1 : 1; go(p.x + side * BESIDE, () => { me.dir = -side; now.current.talkTo(p.id); }); };
  const now = useRef({}); // what the loop and the keys use: always this render's
  now.current = { open, near, people, width, talkTo, onBack, close: () => setOpen(null), nearSet: setNear };
  useEffect(() => {
    let last = performance.now(), frame, shown = "", close = null, petX = me.x - 100;
    const draw = (t) => {
      if (!tap.current) return; // the village has just closed
      const ms = Math.min(40, t - last), { open, people, width } = now.current; last = t;
      let step = 0;
      if (!open) { if (me.keys) { me.goal = me.then = null; step = me.keys; } else if (me.goal !== null) step = Math.sign(me.goal - me.x); }
      const by = step * ms * SPEED;
      if (me.goal !== null && !me.keys && Math.abs(me.goal - me.x) <= Math.abs(by) + 1) { me.x = me.goal; const { then } = me; me.goal = me.then = null; step = 0; then?.(); }
      else me.x = Math.min(width - 80, Math.max(80, me.x + by));
      if (step) me.dir = step;
      const up = me.jump ? (t - me.jump) / JUMP_MS : 1, y = up < 1 ? 4 * JUMP * Math.max(0, up) * (1 - Math.max(0, up)) : 0;
      if (up >= 1) me.jump = 0;
      const pose = y ? "jump" : step ? ["walkA", "idle", "walkB", "idle"][Math.floor(t / 110) % 4] : "idle";
      if (pose !== shown) { shown = pose; [...kid.current.children].forEach((el, i) => { el.style.visibility = POSES[i] === pose ? "visible" : "hidden"; }); }
      // a phone is wider than the stage, so the road goes on past both of its edges
      const box = tap.current.getBoundingClientRect(), side = Math.max(0, (window.innerWidth / (box.width / 2980) - 1180) / 2), cam = Math.min(Math.max(me.x - 590, side), Math.max(side, width - 1180 - side));
      me.cam = cam; road.current.style.transform = `translate3d(${-cam}px,0,0)`; hills.current.style.transform = `translate3d(${-cam * 0.25 - 400}px,0,0)`;
      kid.current.style.transform = `translate3d(${me.x - 88}px,${-y}px,0) scaleX(${me.dir > 0 ? -1 : 1})`;
      carry.current.style.transform = `translate3d(${me.x - 34}px,${-y}px,0)`;
      const want = me.x - me.dir * 100, far = want - petX; petX += far * (1 - Math.exp(-ms / 130));
      if (pet.current) pet.current.style.transform = `translate3d(${petX}px,${Math.abs(far) > 12 ? -Math.abs(Math.sin(t / 95)) * 12 : 0}px,0)`;
      const by_ = people.reduce((a, b) => (Math.abs(b.x - me.x) < Math.abs(a.x - me.x) ? b : a)), id = Math.abs(by_.x - me.x) < NEAR ? by_.id : null;
      if (id !== close) now.current.nearSet(close = id);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const down = (e) => {
      const k = e.key.toLowerCase(), { open, near, talkTo, close: shut, onBack } = now.current;
      if (k === "escape") return open ? shut() : onBack();
      if (open || e.repeat && k === " ") return;
      if (k === "arrowright" || k === "d") me.keys = 1;
      else if (k === "arrowleft" || k === "a") me.keys = -1;
      else if (k === "arrowup" || k === "w") jump();
      else if ((k === " " || k === "enter") && !document.activeElement?.closest("button")) { if (near) talkTo(near); else jump(); }
      else return;
      e.preventDefault();
    };
    const up = (e) => { if (({ arrowright: 1, d: 1, arrowleft: -1, a: -1 })[e.key.toLowerCase()] === me.keys) me.keys = 0; }, stop = () => { me.keys = 0; };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", stop);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", stop); };
  }, []);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(null), 4500); return () => clearTimeout(t); }, [note]);
  useEffect(() => { if (!won) return; const t = setTimeout(() => setWon(0), 1600); return () => clearTimeout(t); }, [won]);

  function onTap(e) {
    const box = tap.current.getBoundingClientRect(), k = 2980 / box.width, x = (e.clientX - box.left) * k - 900, y = (e.clientY - box.top) * k - 900;
    if (y < 400) jump();
    go(x + me.cam);
  }
  // a tapped button must not keep the keyboard, or Space would press it again
  const tapped = (f) => (e) => { if (e.detail) e.currentTarget.blur(); f(); };
  const target = errand && (help ? targetOf(errand) : toRead(targetOf(errand), progress));
  const mark = (id) => (!job && (quest?.villager.id === id || errandFrom(id) >= 0)), hasTale = (id) => tale?.id === id && !mark(id) && !job?.has && errand?.from !== id;

  return (
    <Stage art={art.sky}>
      <div className="vl-hills" ref={hills} aria-hidden="true"><Art svg={art.near} /><Art svg={art.near} /></div>
      <div className="vl-tap" ref={tap} onClick={onTap} />
      <div className="vl-road" ref={road}>
        <i className="vl-earth" style={{ width: width + 1800, background: art.earth }} /><i className="vl-ground" style={{ width: width + 1800, backgroundImage: art.ground }} />
        {places.map(({ id, x, left, right }) => { const { w, door: [dw, dh] } = BUILDINGS[id]; return [
          <button key={id} className="vl-place" style={{ left: x - dw / 2, top: FEET - dh, width: dw, height: dh }} aria-label={DOOR[id]} onClick={tapped(() => go(x, () => enter(id)))}><span className="vl-front" style={{ left: (dw - w) / 2, width: w }}><Art svg={art.places[id]} />
            {festive && id !== "tree" && id !== "market" && <Art svg={fu()} className="vl-fu" style={{ left: id === "gate" ? w / 2 - 26 : w / 2 - 88, bottom: id === "gate" ? 120 : 66 }} />}</span></button>,
          ...(id === "gate" ? [] : [["left", left], ["right", right]]).map(([side, at]) => <button key={id + side} className="vl-bush" style={{ left: at - 62 }} tabIndex={errand?.kind === "find" && !job.has ? 0 : -1} aria-label={`Bush on the ${side} of ${DOOR[id]}`} onClick={tapped(() => go(at, () => look_in(id, side)))}><Art svg={art.bush} /></button>),
        ]; })}
        {people.map((p) => <button key={p.id} className="vl-who" style={{ left: p.x - 88 }} aria-label={`Talk to ${nameOf(p.id).en}`} onClick={tapped(() => goTalk(p))}>{mark(p.id) && <i className="bang">!</i>}{hasTale(p.id) && <svg className="tale-mark" width="76" height="62" viewBox="0 0 76 62" role="img" aria-label="has a story"><path d="M38 4C58 4 72 13 72 26S58 48 42 48L32 59L30 47C14 45 4 37 4 26S18 4 38 4Z" fill="#fff" stroke="#43262B" strokeWidth="4" strokeLinejoin="round" />{[22, 38, 54].map((x) => <circle key={x} cx={x} cy="26" r="4.5" fill="#43262B" />)}</svg>}<Art svg={faces[p.id]} /><span className="vl-name"><Zh t={nameOf(p.id).zh} /></span></button>)}
        {petArt && <div className="vl-pet" ref={pet}><Art svg={petArt} style={{ position: "absolute", width: petW, left: -petW / 2, top: -petW * 1.25 * 0.876 }} /></div>}
        <div className="vl-kid" ref={kid} aria-hidden="true">{poses.map((svg, i) => <Art key={i} svg={svg} />)}</div>
        <div className="vl-carry" ref={carry} aria-hidden="true">{job?.has && <Art svg={load} />}</div>
      </div>
      {weather && <div className="vl-weather"><Sky kind={weather.id} ground /></div>}

      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      <button className="pill vl-book" style={{ left: 100, top: 18 }} onClick={() => onEnter("friends", { x: me.x, job })}><Zh t="朋 péng|友 you" /><b>Stickers</b></button>
      <div className="pill" style={{ right: 22, top: 18 }}><Coin /><b>{(progress.totalStars || 0).toLocaleString("en")}</b></div>
      {!errand && <div className="pill vl-today" style={{ right: 22, top: 88 }}><Zh t="帮 bāng|朋 péng|友 you" /><Dots done={done.length} total={ERRANDS} /></div>}
      {errand && !open && <button className="pill vl-job" style={{ right: 22, top: 88 }} aria-label="Read it again, with pinyin" onClick={tapped(() => setHelp(true))}><Art svg={errand.kind === "shop" ? basket() : load} style={{ width: 48 }} /><div>{errand.kind !== "deliver" && job.has ? <><Zh t={`给 gěi|：|${nameOf(errand.to).zh}`} /><b>Take it back</b></> : <Zh t={target} />}</div></button>}
      {note && <div className="talk vl-note" role="status"><Zh t={note[0]} /><b>{note[1]}</b></div>}
      {near && !open && <button className="act red vl-act" onClick={tapped(() => talkTo(near))}><Zh t="说 shuō" /><b>Talk</b></button>}
      {won > 0 && <Plus n={won} className="float vl-won" />}
      {open && <><div className="dim" onClick={() => setOpen(null)} />{open.telling ? <Telling id={open.telling.id} parts={[open.telling.part]} before={open.telling.before} progress={progress} speak={speak} onPart={(part, pick) => onTold(open.telling.id, part, pick)} onClose={() => setOpen(null)} /> : <Card key={JSON.stringify([open.id, open.ask, !!open.stall])} {...{ open, errands, job, bag, setBag, say, take, pay, progress, faces, help }} target={target} onVisit={() => onVisit(open.id, { x: me.x, job })} onReply={(at) => { setOpen({ ...open, reply: at }); say(open.chat[at + 2]); }} onTell={() => setOpen({ telling: open.tale })} onClose={() => setOpen(null)} />}</>}
    </Stage>
  );
}

const Line = ({ zh, en, say }) => <div className="vl-line"><div><Zh t={zh} /><b>{en}</b></div><Listen onClick={() => say(zh)} /></div>;
const Bye = ({ onClose }) => <div className="row"><button className="btn" autoFocus onClick={onClose}><Zh t="再 zài|见 jiàn|！" /><b>Bye!</b></button></div>;

function Card({ open, errands, job, bag, setBag, say, take, pay, progress, faces, help, target, onReply, onVisit, onTell, onClose }) {
  const { id, chat, reply, order, ask, line, hint, paid, stall, wrong, tale } = open, who = id && nameOf(id), errand = errands[ask];
  const [now, setNow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setNow(true), 350); return () => clearTimeout(t); }, []); // the tap that brought him here must not press a button
  let body;
  if (stall) body = <>
    <div className="vl-label"><Zh t={wrong || help ? listZh(errands[job.i].list) : target} /></div>
    <p>{wrong ? "Not quite. Read the numbers again!" : "Read the list and tap what to buy. Tap again for more."}</p>
    <div className="vl-stall">{Object.keys(GOODS).map((g) => <button key={g} aria-label={`${g}, ${bag[g] || 0}`} onClick={() => setBag({ ...bag, [g]: (bag[g] || 0) + 1 })}><Art svg={foodArt(g)} />{bag[g] > 0 && <em>{bag[g]}</em>}</button>)}</div>
    <div className="row"><button className="btn" onClick={pay}><Zh t="买 mǎi|好 hǎo|了 le" /><b>Done</b></button><button className="btn gold" onClick={() => setBag({})}><Zh t="再 zài|来 lái" /><b>Start again</b></button></div></>;
  else if (errand) body = <>
    <Line zh={ASKS[errand.kind][0]} en={ASKS[errand.kind][1]} say={say} />
    <div className="vl-label"><Art svg={errand.kind === "deliver" ? parcel() : errand.kind === "shop" ? basket() : thingIcon(errand.thing)} style={{ width: 70 }} /><Zh t={job && help ? targetOf(errand) : toRead(targetOf(errand), progress)} /></div>
    <p>{ASKS[errand.kind][2]} You get {ERRAND_JIN} Jin.</p>
    <div className="row">{job ? <button className="btn" onClick={onClose}><Zh t="好 hǎo|！" /><b>OK!</b></button> : <><button className="btn" onClick={() => take(ask)}><Zh t="好 hǎo|！" /><b>I will help!</b></button><button className="btn gold" onClick={onClose}><Zh t="等 děng|一 yí|下 xià" /><b>Later</b></button></>}</div></>;
  else if (tale) body = <><Line zh={TELLS[+(tale.part > 0)][0]} en={TELLS[+(tale.part > 0)][1]} say={say} /><div className="row"><button className="btn" onClick={onTell}><Zh t="想 xiǎng|！" /><b>Yes!</b></button><button className="btn gold" onClick={onClose}><Zh t="等 děng|一 yí|下 xià" /><b>Later</b></button></div></>;
  else if (line) body = <><Line zh={line[0]} en={line[1]} say={say} />{hint && <p>{hint}</p>}{paid > 0 && <div className="earned"><Coin /> +{paid} Jin</div>}<Bye onClose={onClose} /></>;
  else if (reply) body = <><div className="vl-mine"><Zh t={chat[reply]} /><b>{chat[reply + 1]}</b></div><Line zh={chat[reply + 2]} en={chat[reply + 3]} say={say} /><Bye onClose={onClose} /></>;
  else body = <><Line zh={chat[0]} en={chat[1]} say={say} /><p>What do you say?{hasHome(id) && !canVisit(progress, id) && ` Help ${who.en} for a day to be asked home.`}</p><div className="row">{order.map((at) => <button key={at} className="btn gold" onClick={() => onReply(at)}><Zh t={chat[at]} /></button>)}</div></>;
  return (
    <div className={"case vl-card" + (now ? "" : " wait")} role="dialog" aria-modal="true" aria-label={who ? who.en : "The market"}>
      {who && <Art svg={faces[id]} className="vl-face" />}
      <div className="vl-say"><div className="vl-tag"><Zh t={who ? who.zh : "市 shì|场 chǎng"} /> <b>{who ? who.en : "Market"}</b>{who && canVisit(progress, id) && <button className="btn small jade vl-visit" onClick={onVisit}><Zh t="去 qù|你 nǐ|家 jiā" /><b>Visit</b></button>}</div>{body}</div>
      <button className="round vl-x" aria-label="Close" onClick={onClose}>×</button>
    </div>
  );
}
