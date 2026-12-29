import { useEffect, useMemo, useState } from "react";
import { hero, WEAPONS, canDye, hidesFeet, weaponArt } from "../art/chars.js";
import { dojoScene, cloudArt, itemSvg, woodenDummy } from "../art/scenes.js";
import { STRIKE_MS, landsAt } from "../art/strikes.js";
import { SHOP, BELTS, beltOf, owns } from "./rules.js";
import { Clash } from "./Question.jsx";
import { play } from "./sound.js";
import { Zh, Art, Stage, Back, Coin, Lock, Heart } from "./ui.jsx";

const POP_MS = 350; // the dummy comes up
const num = (n) => n.toLocaleString("en");

// a thing to wear, on him: up close for shoes, belts and hair
export const worn = (look, slot, id) => {
  const box = { shoes: "50 226 140 68", tie: "58 190 124 100", hair: "20 -16 200 196" }[slot];
  const art = hero({ ...look, weapon: "none", ...(slot === "shoes" && hidesFeet(look.outfit) && { outfit: "blue" }), [slot]: id });
  return box ? art.replace('viewBox="0 0 240 300" overflow="visible"', `viewBox="${box}"`) : art;
};

export default function Shop({ progress, look, onBuy, onWear, onBack }) {
  const [tab, setTab] = useState(0);
  const [trying, setTrying] = useState(null); // an item on the hero that is not his yet
  const [show, setShow] = useState(null), [go, setGo] = useState(false); // his weapon's move on the wooden dummy: a new {} each time; go = the dummy is up
  const { slot, items } = SHOP[tab];
  const chi = progress.totalStars || 0, belt = beltOf(progress);
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), dummy: woodenDummy() }), []), cloud = useMemo(cloudArt, []);
  const staff = slot === "colour" && !canDye(look.weapon), on = staff ? { ...look, weapon: "staff" } : look; // a prize weapon keeps its own colour
  const lookKey = JSON.stringify(look);
  const pictures = useMemo(() => items.map((i) => (slot === "colour" ? itemSvg(on.weapon, weaponArt(on.weapon, i.id)) : WEAPONS[i.id] && slot === "weapon" ? itemSvg(i.id, weaponArt(i.id, look.colour)) : worn(look, slot, i.id))), [tab, lookKey]);
  const shown = useMemo(() => (trying ? { ...on, [slot]: trying.id } : on), [lookKey, trying, slot]), preview = useMemo(() => hero(shown), [shown]);
  const fights = slot === "weapon" || slot === "colour";
  useEffect(() => {
    setGo(false);
    if (!show) return;
    const stop = () => setShow(null); // any tap skips it, and still does what it was for
    const timers = [setTimeout(() => { setGo(true); play("hit", landsAt(shown.weapon)); }, POP_MS), setTimeout(stop, POP_MS + STRIKE_MS + 250)];
    window.addEventListener("pointerdown", stop);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("pointerdown", stop); };
  }, [show]);

  function pick(i) {
    if (fights) setShow({});
    if (!owns(progress, slot, i.id)) return setTrying(i);
    setTrying(null);
    onWear(slot, i.id);
  }
  const locked = trying && belt.idx < trying.belt, short = trying ? trying.cost - chi : 0;

  return (
    <Stage art={art.room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="商 shāng|店 diàn" /><b>Shop</b></div>
      <div className="pill" style={{ left: 262, top: 62 }} aria-label={`${chi} Jin`}><Coin /><b>{num(chi)}</b></div>
      <div style={{ left: 455, top: 54, width: 700 }}>
        <div className="stabs ten">
          {SHOP.map((s, i) => <button key={s.en} className={"tab" + (i === tab ? " on" : "")} aria-pressed={i === tab} onClick={() => { setTab(i); setTrying(null); }}><Zh t={s.zh} /><b>{s.en}</b></button>)}
        </div>
        <div className={"shelf" + (slot === "shoes" || slot === "tie" ? " many three" : items.length > 12 ? " many five" : items.length > 9 ? " many" : items.length > 6 ? " small" : "")}>
          {items.map((i, k) => {
            const mine = owns(progress, slot, i.id), wearing = mine && look[slot] === i.id, shut = !mine && belt.idx < i.belt;
            return (
              <button key={i.id} className={"item" + (trying === i ? " pick" : wearing ? " wear" : shut ? " locked" : "")} aria-pressed={wearing || trying === i} onClick={() => pick(i)}>
                {slot === "armour" && i.cost > 0 && <span className="plus" aria-label="One extra heart"><Heart on />+1</span>}
                <Art svg={pictures[k]} className="pic" /><span className="name"><Zh t={i.zh} /><b>{i.en}</b></span>
                <span className="tag">{wearing ? "✓ Wearing" : mine ? "Yours" : shut ? <><Lock />{BELTS[i.belt].name} belt</> : <><Coin />{num(i.cost)}</>}</span>
              </button>
            );
          })}
        </div>
      </div>
      {show && <div className="dim lights" />}
      <Art svg={cloud} style={{ left: 20, top: 515, width: 400 }} />
      {show && <Art svg={cloud} style={{ left: 938, top: 520, width: 300 }} />}
      {show ? (
        <div className="tryout">
          <Clash look={shown} right={go || null}><Art svg={art.dummy} className="dummy" /></Clash>
        </div>
      ) : <Art svg={preview} className="mirrored" style={{ left: 66, top: 196, width: 320 }} />}
      {fights && <button className="spot" style={{ left: 20, top: 156 }} onClick={() => setShow({})}><Zh t="再 zài|看 kàn|一 yí|次 cì" /><b>Watch the move</b></button>}
      <div className="till" style={{ left: 30, top: 654, width: 380 }} aria-live="polite">
        {trying ? (
          <>
            <button className="btn big" disabled={locked || short > 0} onClick={() => { onBuy(slot, trying.id); setTrying(null); }}>
              <Zh t="买 mǎi" />
              <b>{locked ? `Needs the ${BELTS[trying.belt].name.toLowerCase()} belt` : short > 0 ? `Need ${num(short)} more Jin` : `Buy · ${num(trying.cost)} Jin`}</b>
            </button>
            <b className="note">{locked ? "Master more characters to earn it." : short > 0 ? "Go to school or chase demons to earn more." : `Trying it on. You will have ${num(-short)} left.`}</b>
          </>
        ) : <b className="note idle">{staff ? "Shown on a staff. Prize weapons keep their own colour." : "Tap something to try it on!"}</b>}
      </div>
    </Stage>
  );
}
