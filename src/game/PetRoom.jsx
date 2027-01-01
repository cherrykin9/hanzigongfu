// The pet's room: buy things for it, tidy up by reading where each thing goes, and wash the pet.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero } from "../art/chars.js";
import { petOn } from "./petstall.js";
import { petOf } from "../art/pets.js";
import { HITS, PET_THINGS, PLACES, bath, brush, onStage, partsOf, petRoom, thingArt, thingIcon, tidyRoom } from "../art/petroom.js";
import { ASKS, PARTS, ROUND, askFor, bathRound, tidyRound } from "./petroom.js";
import { isOut } from "./room.js";
import { nameFrom } from "./boss.js";
import { Buy } from "./Room.jsx";
import { fanfare, play } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Dots, Listen, useTime, plainZh } from "./ui.jsx";

const num = (n) => n.toLocaleString("en"), AFTER = 1400;
const Title = ({ zh, en }) => <div className="sign now" style={{ left: 96, top: 10 }}><Zh t={zh} /><b>{en}</b></div>;
// how far something is from the finger, in stage units
export const stagePoint = (e, box) => { const r = box.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 1180, ((e.clientY - r.top) / r.height) * 820]; };
export function useLater() { const timer = useRef(null); useEffect(() => () => clearTimeout(timer.current), []); return (f, ms = AFTER) => { clearTimeout(timer.current); timer.current = setTimeout(f, ms); }; }

function Tidy({ progress, pet, speak, onTidied, onBack }) {
  const round = useMemo(() => tidyRound(progress), []), [step, setStep] = useState(0), [lies, setLies] = useState({}), [tried, setTried] = useState(null), [missed, setMissed] = useState(false), [paid, setPaid] = useState(null), [drag, setDrag] = useState(null);
  const later = useLater(), pad = useRef(null), now = round[step], right = tried === now.place, goal = ASKS[now.place];
  const art = useMemo(() => tidyRoom(tried ? { ...lies, [tried]: now.thing } : lies), [lies, tried]), icon = useMemo(() => thingIcon(now.thing), [now.thing]), animal = useMemo(() => ({ idle: pet.draw("idle"), happy: pet.draw("happy") }), []);
  function choose(place) {
    if (tried) return;
    setTried(place); play(place === now.place ? "right" : "wrong");
    if (place !== now.place) { setMissed(true); return later(() => setTried(null)); }
    later(() => {
      setLies({ ...lies, [place]: now.thing }); setTried(null); setMissed(false);
      if (step + 1 < round.length) return setStep(step + 1);
      setPaid(onTidied()); fanfare();
    });
  }
  // dropped near a ring counts as that place; anywhere else it goes back
  function drop(e) {
    if (!drag) return;
    const [x, y] = stagePoint(e, pad.current), near = now.from.map((p) => [Math.hypot(PLACES[p][0] - x, PLACES[p][1] - 30 - y), p]).sort((a, b) => a[0] - b[0])[0];
    setDrag(null);
    if (near[0] < 90) choose(near[1]);
  }
  if (paid !== null) return (
    <Stage art={art}>
      <Art svg={animal.happy} style={{ left: 40, top: 640, width: 132 }} />
      <Scroll className="result" style={{ left: 690, top: 40, width: 370 }}>
        <Zh t="房 fáng|间 jiān|真 zhēn|干 gān|净 jìng|！" /><b>What a tidy room!</b>
        {paid > 0 && <div className="earned"><Coin /> +{paid} bonus Jin</div>}
        <p>Tidy again any time, just for fun.</p>
        <button className="btn" autoFocus onClick={onBack}><Zh t="太 tài|好 hǎo|了 le|！" /><b>Hooray!</b></button>
      </Scroll>
    </Stage>
  );
  return (
    <Stage art={art}>
      <div ref={pad} style={{ inset: 0, pointerEvents: "none" }} />
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <Title zh="收 shōu|拾 shi|房 fáng|间 jiān" en="Tidy up" />
      <div className="case pr-n"><Dots done={step} total={ROUND} /></div>
      {(tried ? [tried] : now.from).map((p) => <button key={p} className={"pr-ring" + (tried ? (right ? " good" : " bad") : "")} aria-label={plainZh(ASKS[p].zh)} style={{ left: PLACES[p][0], top: PLACES[p][1] - 30 }} onClick={() => choose(p)} />)}
      <Art svg={right ? animal.happy : animal.idle} style={{ left: 40, top: 640, width: 132 }} />
      <div className="talk side-talk pr-ask" role="status" style={{ left: 196, top: 668 }}>{right ? <Zh t="真 zhēn|好 hǎo|！|谢 xiè|谢 xie|你 nǐ|！" /> : missed ? <span className="zh" lang="zh-CN">{`再 zài|看 kàn|看 kan|，|${goal.zh}|！`.split("|").map((x, i) => { const [c, py] = x.split(" "); return py ? <ruby key={i} className={c === goal.word ? "mark" : ""}>{c}<rt>{py}</rt></ruby> : c; })}</span> : <Zh t={askFor(now)} />}</div>
      <div style={{ right: 24, top: 96 }}><Listen onClick={() => speak(plainZh(askFor(now)))} /></div>
      {!tried && <button className="pr-hand" aria-label="Drag it, or tap a place" style={drag ? { left: drag[0] - 68, top: drag[1] - 62, zIndex: 3, opacity: 0.9 } : { left: 1010, top: 672 }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(stagePoint(e, pad.current)); }} onPointerMove={(e) => drag && setDrag(stagePoint(e, pad.current))} onPointerUp={drop} onPointerCancel={() => setDrag(null)}><Art svg={icon} /></button>}
    </Stage>
  );
}

const RUB = 420, WRONG = 260; // how far to rub until a part is clean, or until it says that is not the one
function Bath({ pet, speak, onBack }) {
  const round = useMemo(() => bathRound(pet), []), [mud, setMud] = useState(() => [...round].sort()), [step, setStep] = useState(0), [foam, setFoam] = useState(null), [clean, setClean] = useState(false), [missed, setMissed] = useState(false), [at, setAt] = useState([560, 420]);
  const later = useLater(), tub = useRef(null), rub = useRef({ part: null, far: 0 }), done = step === round.length, part = round[step], where = partsOf(pet.id);
  const animal = useMemo(() => ({ idle: pet.draw("idle"), happy: pet.draw("happy") }), []), art = useMemo(() => bath(clean || done ? animal.happy : animal.idle, { mud, foam, kind: pet.id }), [mud, foam, clean, done]);
  const say = () => speak(`请帮我洗${plainZh(PARTS[part])}！`);
  function wash(p, far) {
    if (clean || done || !mud.includes(p)) return;
    const r = rub.current; if (r.part !== p) { r.part = p; r.far = 0; }
    r.far += far;
    if (p !== part) { if (r.far > WRONG) { r.far = 0; if (!missed) play("wrong"); setMissed(true); } return; }
    if (foam !== p) setFoam(p);
    if (r.far < RUB) return;
    r.far = 0; play("right"); setClean(true); setMissed(false); setMud(mud.filter((m) => m !== p));
    later(() => { setFoam(null); setClean(false); setStep(step + 1); if (step + 1 === round.length) fanfare(); });
  }
  function move(e) {
    if (e.pointerType === "mouse" && !e.buttons) return setAt(stagePoint(e, tub.current));
    const p = stagePoint(e, tub.current), far = Math.min(60, Math.hypot(p[0] - at[0], p[1] - at[1])); setAt(p);
    const near = Object.keys(where).map((k) => { const [x, y] = onStage(where[k]); return [Math.hypot(x - p[0], y - p[1]), k]; }).sort((a, b) => a[0] - b[0])[0];
    if (near[0] < 62) wash(near[1], far);
  }
  return (
    <Stage art={art}>
      <div className="pr-tub" ref={tub} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setAt(stagePoint(e, tub.current)); }} onPointerMove={move} />
      {/* for a keyboard: Enter washes a part */}
      {!done && round.map((p) => <button key={p} className="pr-part" aria-label={plainZh(PARTS[p])} style={{ left: onStage(where[p])[0], top: onStage(where[p])[1], pointerEvents: "none" }} onClick={() => wash(p, RUB)} />)}
      {!done && <Art svg={brush} className="pr-brush" style={{ left: at[0], top: at[1] }} />}
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <Title zh="洗 xǐ|澡 zǎo" en="Bath time" />
      <div className="case pet-card" role="status" style={{ left: 690, top: 170, width: 440 }}>
        {done ? <><Zh t="真 zhēn|干 gān|净 jìng|！" /><b>All clean! Thank you!</b><Dots done={ROUND} total={ROUND} /><button className="btn" autoFocus onClick={onBack}><Zh t="太 tài|好 hǎo|了 le|！" /><b>Hooray!</b></button></> : <>
          <Zh t={clean ? "好 hǎo|香 xiāng|！" : missed ? "再 zài|看 kàn|看 kan|！" : "请 qǐng|帮 bāng|我 wǒ|洗 xǐ"} /><Zh className="pr-what" t={PARTS[part]} />
          <Dots done={step + clean} total={ROUND} /><Listen onClick={say} /><p>Read what it says, then rub that part clean.</p>
        </>}
      </div>
    </Stage>
  );
}

export default function PetRoom({ progress, look, speak, onSave, onTidied, onBack }) {
  const pet = petOf(petOn(progress)), time = useTime(), [doing, setDoing] = useState("room"), [picked, setPicked] = useState(null), [said, setSaid] = useState(null);
  const out = progress.room || {}, [spot, setSpot] = useState(() => (time !== "night" && out["pet-climb"] && Math.random() < 0.5 ? "climb" : "bed")), slept = useRef(time === "night");
  const pic = useMemo(() => ({ idle: pet.draw("idle"), happy: pet.draw("happy"), asleep: pet.draw("asleep") }), []), kid = useMemo(() => hero({ ...look, weapon: "none" }), []);
  const on = spot !== "bed" && !out["pet-" + spot] ? "bed" : spot; // what it was on may have been put away
  const art = useMemo(() => petRoom(out, { time, inside: { [on]: on === "bed" ? (slept.current ? pic.asleep : pic.idle) : pic.happy } }), [progress.room, time, on, said]);
  const name = nameFrom(progress.petName) || pet, back = () => { setSaid(null); setDoing("room"); };
  const open = () => { play("tap"); setSaid(null); setPicked(null); setDoing("buy"); };
  function tap(s) {
    const f = PET_THINGS.find((t) => t.spot === s && isOut(progress, t)), place = s.slice(4);
    if (!f && place !== "bed") return open();
    play("tap");
    if (["bed", "climb", "toy"].includes(place)) { slept.current = place === "bed" && !!f; setSpot(place); }
    if (f) speak(plainZh(f.zh));
    setSaid(f || {});
  }
  if (doing === "tidy") return <Tidy {...{ progress, pet, speak, onTidied }} onBack={back} />;
  if (doing === "bath") return <Bath pet={petOf({ id: pet.id })} speak={speak} onBack={back} />;
  if (doing === "buy") return (
    <Stage art={art}>
      <div className="dim" onClick={back} />
      <Back onClick={back} style={{ left: 20, top: 14 }} />
      <Title zh="买 mǎi|东 dōng|西 xi" en="Buy things" />
      <div className="pill" style={{ right: 40, top: 24 }} aria-label={`${progress.totalStars || 0} Jin`}><Coin /><b>{num(progress.totalStars || 0)}</b></div>
      <Buy list={PET_THINGS} draw={thingArt} {...{ progress, picked, onSave }} onPick={setPicked} onBought={(f) => { back(); speak(plainZh(f.zh)); setSaid(f); if (["pet-bed", "pet-climb", "pet-toy"].includes(f.spot)) { slept.current = f.spot === "pet-bed"; setSpot(f.spot.slice(4)); } }} />
    </Stage>
  );
  const [sx, sy, sw] = HITS[said?.spot] || [];
  return (
    <Stage art={art}>
      {Object.entries(HITS).map(([s, [left, top, width, height]]) => { const f = PET_THINGS.find((t) => t.spot === s && isOut(progress, t)); return <button key={s} className="hot" aria-label={f ? f.en : s === "pet-bed" ? "Its mat" : "Empty place: buy something"} style={{ left, top, width, height }} onClick={() => tap(s)} />; })}
      <Art svg={kid} style={{ left: 520, top: 540, width: 190, pointerEvents: "none" }} />
      {on === "toy" && <Art svg={pic.happy} style={{ left: 880, top: 646, width: 120, pointerEvents: "none" }} />}
      {said?.zh && <div className="talk said" role="status" style={{ left: sx + sw / 2, top: Math.max(104, sy - (said.spot === "pet-bed" ? 128 : said.spot === "pet-climb" ? 176 : 92)) }}><Zh t={said.zh} /><b>{said.en}</b></div>}
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <Title zh={`${name.zh}|的 de|房 fáng|间 jiān`} en={`${name.en}'s room`} />
      <div className="pr-row">
        <button className="btn" onClick={() => { play("tap"); setDoing("tidy"); }}><Zh t="收 shōu|拾 shi|房 fáng|间 jiān" /><b>Tidy up</b></button>
        <button className="btn jade" onClick={() => { play("tap"); setDoing("bath"); }}><Zh t="洗 xǐ|澡 zǎo" /><b>Bath time</b></button>
        <button className="btn gold" onClick={open}><Zh t="买 mǎi|东 dōng|西 xi" /><b>Buy things</b></button>
      </div>
    </Stage>
  );
}
