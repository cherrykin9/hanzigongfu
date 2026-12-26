// His living room: tap a thing to hear its name, and buy more with Jin.
import { useMemo, useState } from "react";
import { hero } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { FURNITURE, SPOTS, PLACE, livingRoom, pieceArt } from "../art/furniture.js";
import { buyPiece, isOut, outIn, ownsPiece, setOut } from "./room.js";
import { goatLantern } from "../art/newyear.js";
import { won } from "./newyear.js";
import { shelf } from "../art/tales.js";
import { newBook } from "./books.js";
import { play } from "./sound.js";
import { Zh, Art, Stage, Back, Coin, useTime, plainZh } from "./ui.jsx";

const GOAT = goatLantern(), SHELF = shelf();
const num = (n) => n.toLocaleString("en");

// also the shop for the pet's room
export function Buy({ list = FURNITURE, draw = pieceArt, progress, picked, onPick, onSave, onBought }) {
  const art = useMemo(() => list.map(draw), []), short = picked && picked.cost - (progress.totalStars || 0);
  const tap = (f) => { if (!ownsPiece(progress, f)) { play("tap"); return onPick(f); } play("tap"); onPick(null); onSave(setOut(progress, f, !isOut(progress, f))); };
  return (
    <div className={"case furniture" + (list === FURNITURE ? "" : " few")} style={{ left: 40, top: 108, width: 1100 }}>
      {list.map((f, i) => {
        const mine = ownsPiece(progress, f), out = isOut(progress, f);
        return (
          <button key={f.spot + f.id} className={out ? "on" : picked === f ? "picked" : ""} aria-pressed={out || picked === f} onClick={() => tap(f)}>
            <Art svg={art[i]} /><Zh t={f.zh} /><b>{f.en}</b><b className="cost">{out ? list === FURNITURE ? "✓ In my room" : "✓ In the room" : mine ? "Yours" : <><Coin />{num(f.cost)}</>}</b>
          </button>
        );
      })}
      <div className="till" aria-live="polite">
        {!picked ? <b className="note idle">Tap something you like. Tap one of yours to put it out or away.</b> : <>
          <button className="btn" disabled={short > 0} onClick={() => { play("coin"); onSave(buyPiece(progress, picked)); onBought(picked); }}><Zh t="买 mǎi" /><b>{short > 0 ? `Need ${num(short)} more Jin` : `Buy · ${num(picked.cost)} Jin`}</b></button>
          <b className="note">{short > 0 ? "Go to school or chase demons." : `You will have ${num(-short)} left.`}</b>
        </>}
      </div>
    </div>
  );
}

export default function Room({ progress, look, speak, onSave, onPet, onBooks, onBack }) {
  const [buying, setBuying] = useState(false), [picked, setPicked] = useState(null), [said, setSaid] = useState(null);
  const time = useTime(), art = useMemo(() => livingRoom(progress.room || {}, time), [progress.room, time]);
  const kid = useMemo(() => hero({ ...look, weapon: "none" }), [JSON.stringify(look)]), pet = useMemo(() => look.pet && petOf(look.pet).draw("idle"), [look.pet?.id]);
  const things = outIn(progress), bed = progress.room?.pet;
  const open = () => { play("tap"); setSaid(null); setPicked(null); setBuying(true); };
  const say = (f) => { speak(plainZh(f.zh)); setSaid(f); };
  // where it stands on the stage
  const box = (spot) => { const [x, y] = SPOTS[spot], [dx, dy, width, height] = PLACE[spot]; return { left: x + dx, top: y + dy, width, height }; };
  const [px, feet] = bed === "basket" ? [SPOTS.pet[0], SPOTS.pet[1] + 6] : [896, 770];

  if (buying) return (
    <Stage art={art}>
      <div className="dim" onClick={() => setBuying(false)} />
      <Back onClick={() => setBuying(false)} style={{ left: 20, top: 14 }} />
      <div className="sign now" style={{ left: 96, top: 10 }}><Zh t="家 jiā|具 jù" /><b>Furniture</b></div>
      <div className="pill" style={{ right: 40, top: 24 }} aria-label={`${progress.totalStars || 0} Jin`}><Coin /><b>{num(progress.totalStars || 0)}</b></div>
      <Buy {...{ progress, picked, onSave }} onPick={setPicked} onBought={(f) => { setBuying(false); say(f); }} />
    </Stage>
  );
  return (
    <Stage art={art}>
      <button className="hot sc-shelf" aria-label="Story corner" style={{ left: 58, top: 128, width: 190 }} onClick={onBooks}><Art svg={SHELF} />{newBook(progress) && <i className="bang" aria-label="A new story">!</i>}</button>
      <div className="talk side-talk" style={{ left: 262, top: 226, pointerEvents: "none" }}><Zh t="故 gù|事 shì|角 jiǎo" /><b>{newBook(progress) ? "A new story!" : "Story corner"}</b></div>
      <Art svg={kid} style={{ left: 652, top: 554, width: 200 }} />
      {Object.keys(SPOTS).map((spot) => { const f = things.find((t) => t.spot === spot); return (f || spot !== "table") && <button key={spot} className="hot" aria-label={f ? f.en : "Empty place: buy furniture"} style={box(spot)} onClick={() => (f ? say(f) : open())} />; })}
      {won(progress).riddles && <button className="hot" aria-label="Goat lantern" style={{ left: 708, top: 32, width: 180 }} onClick={() => speak("羊灯")}><Art svg={GOAT} /></button>}
      {pet && <button className="hot" aria-label="My pet" style={{ left: px - 56, top: feet - 133, width: 112, height: 140 }} onClick={onPet}><Art svg={pet} /></button>}
      {said && <div className="talk said" role="status" style={{ left: SPOTS[said.spot][0], top: Math.max(100, SPOTS[said.spot][1] + PLACE[said.spot][1] - (said.id === "basket" && pet ? 162 : 112)) }}><Zh t={said.zh} /><b>{said.en}</b></div>}
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <div className="sign now" style={{ left: 96, top: 10 }}><Zh t="客 kè|厅 tīng" /><b>Living room</b></div>
      <button className="btn gold" style={{ right: 24, top: 710 }} onClick={open}><Zh t="家 jiā|具 jù" /><b>Buy furniture</b></button>
    </Stage>
  );
}
