// His house: what he has earned, somewhere to change clothes, and a bed. After a lost fight, sleep brings his hearts back.
import { newBook } from "./books.js";
import { callerOn } from "./visits.js";
import { useEffect, useMemo, useState } from "react";
import { hero, FRIENDS, WEAPONS, canDye, weaponArt } from "../art/chars.js";
import { itemSvg } from "../art/scenes.js";
import { houseScene } from "../art/house.js";
import { petOf } from "../art/pets.js";
import { WORDS, sayOf } from "../words.js";
import { lookOf } from "../players.js";
import { todayStr } from "../dates.js";
import { VILLAGERS } from "./quests.js";
import { FESTIVE, SHOP, TREASURES, PRESENTS, HANGERS, helpedCount, medalCount, owns } from "./rules.js";
import { worn } from "./Shop.jsx";
import { sealCount } from "./hunt.js";
import { hurtOn, heartsLeft, heartsAfter, maxHearts } from "./rest.js";
import { plain } from "./quiz.js";
import { play } from "./sound.js";
import { isNewYear } from "./newyear.js";
import { HouseDeco } from "./Festive.jsx";
import { hanger } from "../art/house.js";
import { Zh, Art, Stage, Back, Life, useTime } from "./ui.jsx";

// what a tab of the shop holds, and the prizes of that kind (with the costumes, not the plain clothes)
const thingsIn = (tab) => [...tab.items, ...(SHOP.findLast((s) => s.slot === tab.slot) === tab ? prizesFor(tab.slot) : [])];
const thingsFor = (slot) => SHOP.filter((s) => s.slot === slot).flatMap(thingsIn);
const prizesFor = (slot) => [...TREASURES.filter((t) => t.slot === slot), ...PRESENTS.filter((p) => p.slot === slot), ...FESTIVE.filter((f) => f.slot === slot)];
export const had = (progress) => {
  const mine = (slot, most) => thingsFor(slot).filter((i) => i.id !== "none" && owns(progress, slot, i.id)).map((i) => i.id).slice(-most);
  return { outfits: mine("outfit", 4), bands: mine("headband", 4), weapons: mine("weapon", 7), colour: progress.equipped.colour, armour: mine("armour", 3), medals: medalCount(progress), seals: sealCount(progress), friends: VILLAGERS.map((v) => (helpedCount(progress, v.id) ? FRIENDS[v.id]() : null)) };
};

// Three hangers: a whole look on each
function Hangers({ progress, look, onKeep, onWearLook }) {
  const mine = progress.looks || {}, key = JSON.stringify([mine, look.belt]);
  const pictures = useMemo(() => HANGERS.map((at) => mine[at] && hero({ ...lookOf(mine[at]), belt: look.belt, weapon: "none" })), [key]), wood = useMemo(hanger, []);
  return (
    <div className="hangers">
      {HANGERS.map((at) => (
        <div key={at}><Art svg={wood} />{pictures[at] ? <Art svg={pictures[at]} className="hung" /> : <p className="hung">Empty</p>}
          <button className="btn jade" disabled={!mine[at]} onClick={() => { play("tap"); onWearLook(at); }}><Zh t="穿 chuān|上 shang" /><b>Wear it</b></button>
          <button className="btn gold" onClick={() => { play("tap"); onKeep(at); }}><Zh t="放 fàng|这 zhè|里 lǐ" /><b>{mine[at] ? "Swap for my look" : "Hang my look here"}</b></button></div>
      ))}
    </div>
  );
}

const LOOKS = -1; // the tab with the hangers
function Closet({ progress, look, tab, onTab, onWear, onKeep, onWearLook, onClose }) {
  const { slot } = SHOP[tab] || {}, items = slot ? thingsIn(SHOP[tab]) : [], key = JSON.stringify(look), sample = canDye(look.weapon) ? look.weapon : "staff";
  const pictures = useMemo(() => items.map((i) => (slot === "colour" ? itemSvg(sample, weaponArt(sample, i.id)) : slot === "weapon" && WEAPONS[i.id] ? itemSvg(i.id, weaponArt(i.id, look.colour)) : worn(look, slot, i.id))), [tab, key]);
  return (
    <>
      <div className="dim" onClick={onClose} />
      <Art svg={useMemo(() => hero(look), [key])} style={{ left: 20, top: 330, width: 270 }} />
      <Back onClick={onClose} style={{ left: 20, top: 14 }} />
      <div className="case closet" style={{ left: 300, top: 24, width: 850 }}>
        <div className="stabs ten">{[...SHOP.map((s, i) => [i, s.zh, s.en]), [LOOKS, "衣 yī|架 jià", "My looks"]].map(([i, zh, en]) => <button key={en} className={"tab" + (i === tab ? " on" : "")} aria-pressed={i === tab} onClick={() => onTab(i)}><Zh t={zh} /><b>{en}</b></button>)}</div>
        {tab === LOOKS ? <Hangers {...{ progress, look, onKeep, onWearLook }} /> : <div className={"things" + (slot === "shoes" || slot === "tie" ? " wide" : items.length > 18 ? " more seven" : items.length > 15 ? " more" : "")}>
          {items.map((i, k) => {
            const mine = owns(progress, slot, i.id), on = mine && look[slot] === i.id;
            return (
              <button key={i.id} className={on ? "on" : mine ? "" : "none"} disabled={!mine} aria-pressed={on} onClick={() => onWear(slot, i.id)}>
                <Art svg={pictures[k]} /><Zh t={mine ? i.zh : "？"} /><b>{on ? "✓ Wearing" : mine ? i.en : i.friend ? "A friend has it" : i.won ? "At New Year" : i.medals ? "In the Dark City" : "In the shop"}</b>
              </button>
            );
          })}
        </div>}
      </div>
    </>
  );
}

export function House({ progress, look, tired, onRest, onWear, onKeep, onWearLook, onFriends, onMedals, onSeals, onPet, onRoom, onLook, onBack }) {
  const [tab, setTab] = useState(null), open = (slot) => setTab(SHOP.findIndex((s) => s.slot === slot)), time = useTime();
  const art = useMemo(() => houseScene(had(progress), time), [progress, time]);
  const kid = useMemo(() => hero({ ...look, weapon: "none" }), [JSON.stringify(look)]);
  const spot = (box, label, onClick) => <button className="hot" aria-label={label} style={box} onClick={onClick} />;
  const sign = (left, top, zh, en, onClick, extra = "") => <button className={"spot" + extra} style={{ left, top }} onClick={onClick}><Zh t={zh} /><b>{en}</b></button>;
  return (
    <Stage art={art}>
      {tab === null && <>
        {isNewYear(todayStr()) && <HouseDeco progress={progress} />}
        {spot({ left: 40, top: 108, width: 288, height: 214 }, "Pictures of my friends", onFriends)}
        {spot({ left: 50, top: 335, width: 280, height: 330 }, "My bed", onRest)}
        {spot({ left: 604, top: 96, width: 262, height: 80 }, "My medals", onMedals)}
        {spot({ left: 604, top: 180, width: 262, height: 160 }, "My zodiac seals", onSeals)}
        {spot({ left: 596, top: 372, width: 278, height: 200 }, "My weapons", () => open("weapon"))}
        {spot({ left: 880, top: 118, width: 296, height: 510 }, "My wardrobe", () => open("outfit"))}
        <Art svg={kid} style={{ left: 395, top: 506, width: 210 }} />
        {look.pet && <button className="hot" aria-label="My pet" style={{ left: 682, top: 595, width: 120, height: 150 }} onClick={onPet}><Art svg={petOf(look.pet).draw("idle")} /></button>}
        <Back onClick={onBack} style={{ left: 20, top: 14 }} />
        <div className="sign now" style={{ left: 96, top: 10 }}><Zh t="我 wǒ|的 de|家 jiā" /><b>My house</b></div>
        {sign(136, 676, "休 xiū|息 xi", tired ? "Rest, get hearts" : "Rest", onRest, " go")}
        {sign(436, 424, "我 wǒ|的 de|样 yàng|子 zi", "My look", onLook)}
        {sign(690, 30, "奖 jiǎng|牌 pái", "Medals", onMedals)}
        {sign(806, 600, "武 wǔ|器 qì", "Weapons", () => open("weapon"))}
        {sign(966, 636, "衣 yī|服 fu", "Clothes", () => open("outfit"))}
        <button className="btn gold" style={{ right: 24, top: 716 }} onClick={onRoom}>{(newBook(progress) || callerOn(progress, todayStr())) && <i className="bang" aria-label={newBook(progress) ? "A new story" : "A visitor"}>!</i>}<Zh t="客 kè|厅 tīng" /><b>Living room</b></button>
      </>}
      {tab !== null && <Closet {...{ progress, look, tab, onWear, onKeep, onWearLook }} onTab={setTab} onClose={() => setTab(null)} />}
    </Stage>
  );
}

const NOD_OFF = 1200, DREAM = 3000;

// Sleep fills his hearts; with none lost it is a nap he ends with a tap. going: { screen, again, max } when a fight waits for him. onRested as soon as they are full.
export function Rest({ progress, look, going, speak, onRested, onGo, onHouse }) {
  // as he fell asleep: the app forgets it once he is rested
  const [{ max, from, words, lost }] = useState(() => { const now = hurtOn(progress, todayStr()), max = going?.max || maxHearts(look); return { max, from: heartsLeft(progress, max, todayStr()), words: now.words, lost: going || now.lost > 0 }; });
  const dreams = useMemo(() => words.map((id) => WORDS.find((w) => w.id === id)), []);
  const [step, setStep] = useState(0); // dreams so far
  const [awake, setAwake] = useState(false);
  const has = useMemo(() => had(progress), []), time = useTime();
  const art = useMemo(() => (awake ? houseScene(has, time) : houseScene(has, "night", { dark: true, sleeper: hero({ ...look, weapon: "none", asleep: true }) })), [awake, time]);
  const word = !awake && dreams[step - 1];

  useEffect(() => {
    if (!lost || awake) return;
    if (word) { speak(sayOf(word)); play("dot"); }
    const t = setTimeout(() => { if (step < dreams.length) return setStep(step + 1); setAwake(true); play("master"); onRested(); }, step ? DREAM : NOD_OFF);
    return () => clearTimeout(t);
  }, [step, awake]);

  const wake = () => { play("tap"); setAwake(true); };
  return (
    <Stage art={art}>
      {awake && <Art svg={hero({ ...look, pose: "jump" })} style={{ left: 430, top: 366, width: 260 }} />}
      {look.pet && <Art svg={petOf(look.pet).draw(awake ? "happy" : "asleep")} style={awake ? { left: 740, top: 512, width: 140 } : { left: 682, top: 595, width: 120 }} />}
      {word && <><div className="puffs" aria-hidden="true"><i style={{ left: 318, top: 392, width: 26 }} /><i style={{ left: 362, top: 342, width: 42 }} /><i style={{ left: 424, top: 286, width: 60 }} /></div>
        <div key={step} className="dream" role="status"><Zh t={`${word.hanzi} ${word.pinyin}`} /><b>{plain(word.meaning)}</b></div></>}
      {lost && <Life hp={awake ? max : dreams.length ? heartsAfter(from, max, step, dreams.length) : from} max={max} style={awake ? { left: 476, top: 286 } : { left: 440, top: 560 }} />}
      {(awake || !lost) && (
        <div className="row wake" style={{ left: 0, right: 0, top: 672 }}>
          {!awake ? <button className="btn big" onClick={wake}><Zh t="起 qǐ|床 chuáng" /><b>Wake up</b></button> : <>
            {going && <button className="btn big" onClick={() => onGo(going)}><Zh t={going.again ? "再 zài|去 qù|打 dǎ" : "出 chū|发 fā|！"} /><b>{going.again ? "Back to the fight" : "Let's go!"}</b></button>}
            <button className="btn big jade" onClick={onHouse}><Zh t="我 wǒ|的 de|家 jiā" /><b>My house</b></button></>}
        </div>
      )}
    </Stage>
  );
}

// for the end of a lost fight
export const RestButton = ({ onClick }) => <button className="btn" onClick={onClick}><Zh t="回 huí|家 jiā|休 xiū|息 xi" /><b>Go home and rest</b></button>;
