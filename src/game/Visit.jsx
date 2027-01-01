// Visits: a friend's own home, the houses of the other players, and whoever comes to see him.
import { useEffect, useMemo, useState } from "react";
import { FRIENDS, hero } from "../art/chars.js";
import { foodArt } from "../art/food.js";
import { FURNITURE, PLACE, SPOTS, livingRoom } from "../art/furniture.js";
import { HOMES, fruit, hiding, peanut } from "../art/homes.js";
import { HITS, PET_THINGS, petRoom } from "../art/petroom.js";
import { WEAR, treatArt, wearArt } from "../art/petwear.js";
import { petOf } from "../art/pets.js";
import { groundTile, wideSky } from "../art/scenes.js";
import { atTime } from "../art/time.js";
import { family } from "../art/village.js";
import { lookOf } from "../players.js";
import { petOn } from "./petstall.js";
import { VILLAGERS } from "./quests.js";
import { isOut, outIn } from "./room.js";
import { beltOf } from "./rules.js";
import { fanfare, play } from "./sound.js";
import { toRead } from "./village.js";
import { atNight, uri } from "./Village.jsx";
import { FINDS, GIFTS, NOTES, SAY, SNACKS, hidings, leftToday, offer, yum } from "./visits.js";
import { Art, Back, Dots, Plus, Speaker, Stage, Zh, plainZh, useTime } from "./ui.jsx";

const giftArt = (id) => (id === "flower" ? wearArt(WEAR.find((w) => w.id === id)) : treatArt(id));
const OUTSIDE = ["cloud", "bridge", "pond"]; // their rooms follow the clock as the sky does
const snackArt = (k) => (k === "fruit" ? fruit() : k === "peanut" ? peanut() : ["bun", "cake", "bread", "sweet"].includes(k) ? treatArt(k) : foodArt(k));
const Sign = ({ zh, en }) => <div className="sign now" style={{ left: 96, top: 10 }}><Zh t={zh} /><b>{en}</b></div>;
const Hear = ({ onClick, label = "Listen" }) => <button className="round hv-hear" aria-label={label} onClick={onClick}><Speaker /></button>;
const Says = ({ line, x, y, progress }) => <div className="talk said" role="status" style={{ left: x, top: y }}><Zh t={toRead(line[0], progress)} /><b>{line[1]}</b></div>;
const Go = ({ zh, en, onClick, kind = "" }) => <button className={"btn " + kind} onClick={onClick}><Zh t={zh} /><b>{en}</b></button>;
const nameOf = (p) => p.name || "Player 1";
const figure = (progress) => hero({ ...lookOf(progress), belt: beltOf(progress).color, weapon: "none" });
// a button over each thing, and its name over the one he tapped. things: [{ key, zh, en, box: [x, y, w, h] }]
function Things({ things, named, onTap }) {
  const it = things.find((t) => t.key === named);
  return <>
    {things.map(({ key, en, box: [left, top, width, height] }) => <button key={key} className="hot" aria-label={en} style={{ left, top, width, height }} onClick={() => onTap(key)} />)}
    {it && <div className="talk said" role="status" style={{ left: Math.min(1050, Math.max(130, it.box[0] + it.box[2] / 2)), top: Math.max(104, it.box[1] - 104) }}><Zh t={it.zh} /><b>{it.en}</b></div>}
  </>;
}
const useNamed = (things, speak) => {
  const [named, setNamed] = useState(null);
  return [named, (key) => { const now = named === key ? null : key; setNamed(now); if (now) speak(plainZh(things.find((t) => t.key === now).zh)); }, setNamed];
};

// A friend's home: look round, hide and seek, a snack. onDone: the visit is over, gives back the Jin paid.
export function FriendVisit({ id, progress, look, speak, onDone, onBack }) {
  const who = VILLAGERS.find((v) => v.id === id), time = useTime(), [step, setStep] = useState("hello"); // hello, hide, eat, bye
  const [round, setRound] = useState([]), [n, setN] = useState(0), [found, setFound] = useState(false), [missed, setMissed] = useState(0), [ate, setAte] = useState(false), [paid, setPaid] = useState(0);
  const things = useMemo(() => HOMES[id].things.map((t) => ({ key: t.id, zh: t.zh, en: t.en, box: [t.x + t.hit[0], t.y + t.hit[1], t.hit[2], t.hit[3]] })), [id]), [named, name, setNamed] = useNamed(things, speak);
  const say = (line) => speak(plainZh(line)), now = round[n], hider = step === "hide" && found && now;
  const art = useMemo(() => ({ friend: FRIENDS[id](), kid: hero({ ...look, weapon: "none" }), food: snackArt(SNACKS[id][0]) }), [id, JSON.stringify(look)]);
  const pet = useMemo(() => look.pet && petOf(look.pet).draw(found || step === "eat" || step === "bye" ? "happy" : "idle"), [look.pet?.id, found, step]);
  const room = useMemo(() => (OUTSIDE.includes(id) ? atTime(HOMES[id].room(), time) : HOMES[id].room(time)), [id, time]);
  const inside = useMemo(() => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" width="1180" height="820" overflow="visible">${HOMES[id].things.map((t) => `<g transform="translate(${t.x} ${t.y})">${t.back}${t === hider ? hiding(art.friend, t) : ""}${t.front}</g>`).join("")}</svg>`, [id, hider, art]);
  useEffect(() => { say(SAY.welcome[0]); }, []);
  const seek = () => { const next = hidings(id); play("tap"); setNamed(null); setRound(next); setN(0); setFound(false); setMissed(0); setStep("hide"); say(next[0].clue); };
  function tap(key) {
    if (step !== "hide") return name(key);
    if (found) return;
    if (key === now.id) { play("right"); setFound(true); return say(SAY.found[0]); }
    play("wrong"); setMissed(missed + 1); say(SAY.not[0]);
  }
  function on() {
    setFound(false); setMissed(0);
    if (n + 1 < FINDS) { setN(n + 1); return say(round[n + 1].clue); }
    setStep("eat"); say(offer(id)[0]);
  }
  const bye = () => { setNamed(null); setPaid(onDone()); setStep("bye"); fanfare(); say(SAY.again[0]); };
  return (
    <Stage art={room}>
      <Art svg={inside} style={{ left: 0, top: 0, pointerEvents: "none" }} />
      <Things {...{ things, named }} onTap={tap} />
      <Art svg={art.kid} className="hv-still" style={{ left: 232, top: 586, width: 176 }} />
      {pet && <Art svg={pet} className="hv-still" style={{ left: 392, top: 706, width: 90 }} />}
      {step !== "hide" && <Art svg={art.friend} className="hv-still" style={{ left: 620, top: 566, width: 190 }} />}
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      {step === "hide" ? <div className={"case hv-clue" + (found ? " yes" : "")} role="status">
        <Zh t={found ? SAY.found[0] : missed ? SAY.not[0] : toRead(now.clue, progress)} /><b>{found ? SAY.found[1] : missed ? SAY.not[1] : "Read where I am, then tap it."}</b>
        {missed > 0 && !found && <div><Zh t={now.clue} />{missed > 1 && <b>{now.where}</b>}</div>}
        <Dots done={n + found} total={FINDS} /><Hear onClick={() => say(found ? SAY.found[0] : now.clue)} />
      </div> : <Sign zh={`${who.zh}|的 de|家 jiā`} en={`${who.en}'s home`} />}
      {step === "hello" && !named && <Says line={SAY.welcome} x={715} y={440} progress={progress} />}
      {step === "eat" && !named && <Says line={ate ? yum(id) : offer(id)} x={ate ? 322 : 715} y={ate ? 462 : 440} progress={progress} />}
      {step === "eat" && !ate && <button className="case hv-food" aria-label={`Have ${SNACKS[id][2]}`} onClick={() => { play("right"); setNamed(null); setAte(true); say(yum(id)[0]); }}><Art svg={art.food} /></button>}
      {step === "bye" && !named && <Says line={SAY.again} x={715} y={440} progress={progress} />}
      {step === "bye" && paid > 0 && <Plus n={paid} className="float hv-paid" />}
      <div className="hv-go">
        {step === "hello" && <Go zh="来 lái|找 zhǎo|我 wǒ|吧 ba|！" en="Hide and seek" onClick={seek} />}
        {hider && <Go key={n} zh={n + 1 < FINDS ? "再 zài|来 lái|！" : "好 hǎo|！"} en={n + 1 < FINDS ? "One more!" : "Next"} onClick={on} />}
        {step === "eat" && ate && <Go zh="谢 xiè|谢 xie|！|再 zài|见 jiàn|！" en="Thank you! Goodbye!" onClick={bye} />}
        {step === "bye" && <><Go kind="gold" zh="再 zài|玩 wán|！" en="Play again" onClick={seek} /><Go zh="回 huí|去 qù" en="Back to the village" onClick={onBack} /></>}
      </div>
    </Stage>
  );
}

const roomThings = (p) => outIn(p).map((f) => { const [x, y] = SPOTS[f.spot], [dx, dy, w, h] = PLACE[f.spot]; return { key: f.spot, zh: f.zh, en: f.en, box: [x + dx, y + dy, w, h] }; });
const petThings = (p) => PET_THINGS.filter((t) => isOut(p, t)).map((t) => ({ key: t.spot, zh: t.zh, en: t.en, box: HITS[t.spot] }));
const putOut = (things, p) => Object.fromEntries(things.map((t) => [t.key, p.room[t.key]]));

// The family house: pick a player, or straight in when there is only one. others: [{ id, name, progress }]
export function FamilyVisit({ others, start, progress, look, today, speak, onLeave, onBack }) {
  const only = others.length === 1 && others[0].progress && others[0].id, [to, setTo] = useState(start || null), id = to || only, host = others.find((p) => p.id === id && p.progress);
  const time = useTime(), sky = useMemo(() => ({ sky: atTime(wideSky(), time), ground: uri(atTime(groundTile(), time)), house: atNight(family(), time) }), [time]);
  if (host) return <Hosted key={host.id} host={host} {...{ progress, look, today, speak }} onLeave={(gift, note) => onLeave(host.id, gift, note)} onBack={() => (only ? onBack() : setTo(null))} />;
  return (
    <Stage art={sky.sky}>
      <i className="hv-ground" style={{ backgroundImage: sky.ground }} />
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <div className="sign asks" style={{ left: 390, top: 28, width: 400 }}><Zh t="去 qù|谁 shuí|的 de|家 jiā|？" /><b>Whose house shall we visit?</b></div>
      <div className={"hv-houses n" + others.length}>{others.map((p) => <House key={p.id} player={p} art={sky.house} onClick={() => { play("tap"); setTo(p.id); }} />)}</div>
    </Stage>
  );
}
function House({ player, art, onClick }) {
  const p = player.progress, kid = useMemo(() => p && figure(p), [p]), pet = useMemo(() => p?.pet && petOf(petOn(p)).draw("idle"), [p]);
  return <button disabled={!p} onClick={onClick}><Art svg={art} />{kid && <Art svg={kid} className="hv-kid" />}{pet && <Art svg={pet} className="hv-pet" />}<strong>{nameOf(player)}{!p && <small>Not online yet</small>}</strong></button>;
}

function Hosted({ host, progress, look, today, speak, onLeave, onBack }) {
  const p = host.progress, time = useTime(), [step, setStep] = useState("room"), [gift, setGift] = useState(null), [given, setGiven] = useState(null); // step: room, pet, gift
  const has = p.pet && petOn(p), things = useMemo(() => roomThings(p), [p]), toys = useMemo(() => petThings(p), [p]), list = step === "pet" ? toys : things, [named, name, setNamed] = useNamed(list, speak);
  const art = useMemo(() => ({ host: figure(p), kid: hero({ ...look, weapon: "none" }), pet: has && petOf(has).draw("idle"), glad: has && petOf(has).draw("happy"), mine: look.pet && petOf(look.pet).draw("idle") }), [p, JSON.stringify(look)]);
  const room = useMemo(() => livingRoom(putOut(things, p), time, false), [things, time]), den = useMemo(() => step === "pet" && petRoom(putOut(toys, p), { time, hint: false, inside: { bed: art.glad } }), [toys, time, step, art]);
  const done = leftToday(progress, host.id, today), say = (line) => speak(plainZh(line));
  useEffect(() => { say(SAY.welcome[0]); }, []);
  const to = (where) => { play("tap"); setNamed(null); setGift(null); setStep(where); };
  if (step === "pet") return (
    <Stage art={den}>
      <Things {...{ things: toys, named }} onTap={name} />
      <Art svg={art.kid} className="hv-still" style={{ left: 520, top: 540, width: 190 }} />{art.mine && <Art svg={art.mine} className="hv-still" style={{ left: 395, top: 650, width: 116 }} />}
      <Back onClick={() => to("room")} style={{ left: 20, top: 14 }} /><Sign zh="小 xiǎo|动 dòng|物 wù|的 de|房 fáng|间 jiān" en={`${nameOf(host)}'s pet`} />
    </Stage>
  );
  return (
    <Stage art={room}>
      <Things {...{ things, named }} onTap={name} />
      {given && <Art svg={giftArt(given)} className="hv-still" style={{ left: 868, top: 676, width: 90 }} />}
      <Art svg={art.host} className="hv-still" style={{ left: 610, top: 500, width: 200 }} />
      {has && <Art svg={given ? art.glad : art.pet} className="hv-still" style={{ left: 968, top: 566, width: 112 }} />}
      <Art svg={art.kid} className="hv-still" style={{ left: 190, top: 520, width: 210 }} />{art.mine && <Art svg={art.mine} className="hv-still" style={{ left: 375, top: 652, width: 112 }} />}
      {!named && step === "room" && <Says line={given ? SAY.thanks : SAY.welcome} x={710} y={372} progress={progress} />}
      {step === "room" ? <>
        <Back onClick={onBack} style={{ left: 20, top: 14 }} /><Sign zh="家 jiā" en={`${nameOf(host)}'s house`} />
        <div className="hv-go">{has && <Go kind="jade" zh="看 kàn|小 xiǎo|动 dòng|物 wù" en="See the pet" onClick={() => to("pet")} />}
          {done ? <Go zh="再 zài|见 jiàn|！" en="Goodbye" onClick={onBack} /> : <Go kind="gold" zh="送 sòng|礼 lǐ|物 wù" en="Leave a present" onClick={() => to("gift")} />}</div>
      </> : <>
        <div className="dim" onClick={() => to("room")} /><Back onClick={() => (gift ? setGift(null) : to("room"))} style={{ left: 20, top: 14 }} />
        <div className="case hv-card" role="dialog" aria-modal="true" aria-label="Leave a present">
          {!gift ? <><Zh t="送 sòng|什 shén|么 me|？" /><p>One present a day. It costs nothing.</p>
            <div className="hv-gifts">{GIFTS.map((g) => <button key={g.id} aria-label={g.en} onClick={() => { play("tap"); setGift(g.id); say(g.zh); }}><Art svg={giftArt(g.id)} /><Zh t={toRead(g.zh, progress)} /></button>)}</div></>
          : <><div className="hv-head"><Art svg={giftArt(gift)} /><div><Zh t="你 nǐ|想 xiǎng|说 shuō|什 shén|么 me|？" /><p>What do you want to say?</p></div></div>
            <div className="hv-notes">{NOTES.map(([zh, en], i) => (i !== 2 || has) && <div key={i}><button aria-label={en} onClick={() => { onLeave(gift, i); play("coin"); setGiven(gift); setStep("room"); say(SAY.thanks[0]); }}><Zh t={toRead(zh, progress)} /></button><Hear label={`Listen: ${en}`} onClick={() => say(zh)} /></div>)}</div></>}
        </div>
      </>}
    </Stage>
  );
}

// Somebody came to see him: a player while he was away ({ from, gift, note }), or a friend who is there now ({ friend, gift, note }).
export function Guest({ call, progress, look, speak, onThanks, onVisit }) {
  const { from, friend, gift, note } = call, time = useTime(), line = NOTES[note], [ready, setReady] = useState(false);
  const art = useMemo(() => ({ room: livingRoom(putOut(roomThings(progress), progress), time, false), kid: hero({ ...look, weapon: "none" }), pet: look.pet && petOf(look.pet).draw("happy"), who: friend ? FRIENDS[friend.id]() : figure(from.progress), gift: giftArt(gift) }), [time]);
  useEffect(() => { play("master"); speak(plainZh(line[0])); const t = setTimeout(() => setReady(true), 400); return () => clearTimeout(t); }, []); // it can come up under his finger
  const title = <Zh t="有 yǒu|客 kè|人 rén|来 lái|了 le|！" />, buttons = <div className={friend ? "hv-go" : "row"}><Go zh="谢 xiè|谢 xie|！" en="Thank you!" onClick={() => ready && onThanks()} />{from && <Go kind="gold" zh="我 wǒ|也 yě|去 qù|！" en={`Visit ${nameOf(from)}`} onClick={() => ready && onVisit()} />}</div>;
  return (
    <Stage art={art.room}>
      <Art svg={art.kid} className="hv-still" style={{ left: 660, top: 520, width: 200 }} />{art.pet && <Art svg={art.pet} className="hv-still" style={{ left: 968, top: 566, width: 112 }} />}
      {friend ? <>
        <Art svg={art.who} className="hv-still" style={{ left: 250, top: 520, width: 210 }} /><Art svg={art.gift} className="hv-still" style={{ left: 868, top: 676, width: 90 }} />
        <Says line={line} x={356} y={392} progress={progress} /><div className="sign now" style={{ left: 24, top: 10 }}>{title}<b>{friend.en} came to see you!</b></div>{buttons}
      </> : <>
        <div className="dim" />
        <div className="case hv-card got" role="dialog" aria-modal="true" aria-label="You had a visitor">
          <div className="hv-head"><div className="hv-face"><Art svg={art.who} /></div><div>{title}<p>{nameOf(from)} came to visit while you were away.</p></div></div>
          <div className="hv-letter"><Art svg={art.gift} /><div><Zh t={toRead(line[0], progress)} /><b>{line[1]}</b></div><Hear onClick={() => speak(plainZh(line[0]))} /></div>
          {buttons}
        </div></>}
    </Stage>
  );
}
