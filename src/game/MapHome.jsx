import { chest as chestArt } from "../art/chest.js";
import { prizeWaits, sealCount } from "./hunt.js";
import { useMemo, useState } from "react";
import { hero, FRIENDS } from "../art/chars.js";
import { mapScene, ISLANDS, BOSS_BOX } from "../art/scenes.js";
import { atTime, withSky } from "../art/time.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { lantern, medal } from "../art/boss.js";
import { LANTERNS } from "./boss.js";
import { giftOn, medalCount } from "./rules.js";
import { newBook } from "./books.js";
import { callerOn } from "./visits.js";
import { naughty, wantsOut } from "./naughty.js";
import { mealOf, mealsOn } from "./petplay.js";
import { todayStr } from "../dates.js";
import RedPacket from "./RedPacket.jsx";
import { bookOf } from "./quests.js";
import { goalsOn } from "./goals.js";
import { GoalsCard, GoalsDone, GoalsPill } from "./Today.jsx";
import Guide from "./Guide.jsx";
import { fu } from "../art/newyear.js";
import { MapDeco } from "./Festive.jsx";
import { gate } from "../art/village.js";
import { tellOn } from "./telling.js";
import { ERRANDS, doneOn } from "./village.js";
import { soundSettings, setSound } from "./sound.js";
import { Zh, Art, Stage, Flame, Coin, Life, Speaker, FullScreen, useTime } from "./ui.jsx";

const FU = fu();
const box = ([left, top, width, height]) => ({ left, top, width, height });

// ten lanterns wind up from class to the Dark City
const SPOTS = [[905, 636], [955, 628], [1005, 634], [1055, 626], [1105, 632], [1142, 588], [1108, 560], [1060, 566], [1012, 558], [964, 566]];

// where a villager stands on each island, clear of the hero
const CORNERS = [[62, 372], [510, 292], [620, 362], [826, 152]];
const BESIDE_HERO = 532; // the third one waits on the path when the hero is there too

// where the pet sits, from the hero's feet: on the island, clear of the signs on every page. On the third island there is only room under a sign, so it is drawn small there
const PET_BY = [[-66, 14], [-56, 6], [80, 28], [-62, 6]], UNDER_SIGN = 2;

const STARS = [[270, 270, 9], [588, 232, 7], [735, 66, 9], [880, 150, 7], [330, 235, 6], [540, 262, 6], [1160, 120, 8]];
const PENCIL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 6 52 50"><g stroke="#43262B" stroke-width="3" stroke-linejoin="round"><rect x="10" y="9" width="36" height="43" rx="4" fill="#fffdf4"/><path d="M28 9V52M10 30H46" stroke="#e08a78" stroke-width="2" stroke-dasharray="4 3"/><path d="M50 12L30 38L27 46L34 42L54 17Z" fill="#E8453C"/></g></svg>`;
const HOUSE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 56"><path d="M10 26V52H50V26Z" fill="#FFF0CF" stroke="#43262B" stroke-width="3.4"/><path d="M24 52V38Q30 32 36 38V52Z" fill="#9A4B34" stroke="#43262B" stroke-width="2.6"/><path d="M3 30Q16 24 20 6H40Q44 24 57 30Q30 34 3 30Z" fill="#D8432F" stroke="#43262B" stroke-width="3.4" stroke-linejoin="round"/></svg>`;

// newYear: { task } while it is on, task = what today still has for him
// boss: { ready, who, note, lanterns, nameless }
export default function MapHome({ progress, belt, look, speak, streak, boss, quest, chest, newYear, hearts, maxHearts, onHouse, onNewYear, onGift, onQuest, onTreasure, onVillage, onClass, onArea, onBoss, onWords, onShop, onSwitch, onSpelling, onMedals, onBelts, onPet, onGo, onGoalsSeen, onParent }) {
  const states = CHAPTERS.map((c) => c.areas.map((a) => areaState(WORDS, progress, a)));
  // start on the furthest page that has something open
  const furthest = Math.max(0, states.findLastIndex((s) => s.some((a) => a.open)));
  const [page, setPage] = useState(furthest);
  const { areas } = CHAPTERS[page], state = states[page];
  const heroAt = Math.max(0, state.findLastIndex((a) => a.open));
  const newest = page === furthest ? heroAt : -1;
  const openKey = state.map((a) => a.open).join();
  const kid = useMemo(() => hero(look), [JSON.stringify(look)]);
  const face = useMemo(() => kid.replace('viewBox="0 0 240 300"', 'viewBox="44 6 152 152"').replace('overflow="visible"', ""), [kid]);
  const time = useTime(), today = todayStr();
  // he is drawn on top, so he stays bright at night
  const art = useMemo(() => withSky(atTime(mapScene(state.map((a) => a.open), "", heroAt), time), time, 664, 262, 32, STARS), [page, openKey, heroAt, time]);

  const lights = useMemo(() => SPOTS.map((_, i) => lantern(i < boss.lanterns, i % 5 === 4)), [boss.lanterns]);
  const asker = useMemo(() => quest && FRIENDS[quest.villager.id](), [quest?.villager.id]);
  const asksOn = quest ? bookOf(quest.villager.id) : -1, asks = asksOn === page ? areas.findIndex((a) => a.id === quest.villager.id) : -1, together = asks === 2 && heroAt === 2;
  const goals = goalsOn(progress, today), gift = giftOn(progress, today), [over, setOver] = useState(null); // over: "goals" or "guide", on top of the map
  const who = { look, friend: quest?.villager.id }, go = (where) => (where === "goals" ? setOver("goals") : onGo(where));
  const [muted, setMuted] = useState(soundSettings().muted);
  const mute = () => { setSound({ muted: !muted }); setMuted(!muted); };
  const petArt = useMemo(() => look.pet && petOf(look.pet).draw("idle"), [look.pet?.id]), petW = look.pet && 66 * (heroAt === UNDER_SIGN ? 1 : PET_SCALE[look.pet.size]), [heroX, heroY] = ISLANDS[heroAt].hero, [petX, petY] = PET_BY[heroAt], hungry = petArt && !mealsOn(progress, today);
  const medalArt = useMemo(medal, []), gateArt = useMemo(gate, []), boxArt = useMemo(chestArt, []);

  return (
    <Stage art={art} onParent={onParent}>
      {newYear && <MapDeco page={page} />}
      <Art svg={kid} style={{ left: heroX, top: heroY, width: 128 }} />
      <button className="pill who" style={{ left: 20, top: 18 }} onClick={onBelts}>
        <Art svg={face} className="face" style={{ borderColor: belt.color }} />
        <div><Zh t={`${belt.zh}|带 dài`} /><b>{belt.name} belt</b>{belt.next && <small><span className="bar"><i style={{ width: `${(belt.mastered / belt.next.at) * 100}%`, background: belt.color }} /></span>{belt.mastered} / {belt.next.at}</small>}</div>
        <i className="ask-me" aria-hidden="true">?</i>
      </button>
      <div className="dock tops" style={{ right: 22, top: 22 }}>
        <button className="round help-me" aria-label="How to play" onClick={() => setOver("guide")}><b>?</b></button>
        <button className="pill" aria-label={`${medalCount(progress)} medals`} onClick={onMedals}><Art svg={medalArt} style={{ width: 27 }} /><b>{medalCount(progress)}</b></button>
        <div className="pill" aria-label={`${streak} day streak`}><Flame /><b>{streak}</b></div>
        <div className="pill" aria-label={`${progress.totalStars || 0} Jin`}><Coin /><b>{(progress.totalStars || 0).toLocaleString("en")}</b></div>
      </div>

      {/* pictures only: the words are inside */}
      <div className="side" style={{ left: 20, top: 146 }}>
        <button className="round" aria-label="Friends' village" onClick={onVillage}><Art svg={gateArt} />{(quest || doneOn(progress, today).length < ERRANDS || tellOn(progress, today)) && <i className="bang">!</i>}</button>
        {newYear && <button className="round fu" aria-label="Chinese New Year" onClick={onNewYear}><Art svg={FU} />{newYear.task && <i className="bang">!</i>}</button>}
        <button className="round" aria-label="My house" onClick={onHouse}><Art svg={HOUSE} />{(!hearts || newBook(progress) || callerOn(progress, today)) && <i className="bang" aria-label={!hearts ? "Time to rest" : newBook(progress) ? "A new story" : "A visitor"}>!</i>}</button>
        {(chest || sealCount(progress) > 0) && <button className="round" aria-label="Treasure" onClick={onTreasure}><Art svg={boxArt} />{prizeWaits(progress) ? <i className="bang" aria-label="A prize to open">!</i> : chest?.isNew && <i className="bang" aria-label="A new clue">!</i>}</button>}
        {onSpelling && <button className="round" aria-label="Spelling practice" onClick={onSpelling}><Art svg={PENCIL} />{progress.spellDay?.day !== today && <i className="bang" aria-label="Practise today">!</i>}</button>}
        <button className="round" aria-label="Sound" aria-pressed={!muted} onClick={mute}><Speaker off={muted} /></button>
      </div>
      <Life hp={hearts} max={maxHearts} style={{ left: 102, top: 152 }} />
      <GoalsPill goals={goals} onOpen={() => setOver("goals")} />
      {hearts < 2 && <div className="callout" style={{ left: 102, top: 288 }}>{hearts ? "One heart left. Rest to fill them." : "No hearts left. Rest at home!"}</div>}

      <div className="pages" style={{ left: 300, top: 24 }}>
        {CHAPTERS.map((c, i) => <button key={c.en} className={"tab" + (i === page ? " on" : "")} aria-pressed={i === page} onClick={() => setPage(i)}><Zh t={c.zh} /><b>{c.en}</b>{i === asksOn && i !== page && <i className="bang" aria-label="Someone needs help">!</i>}</button>)}
      </div>

      {areas.map((a, i) => (
        <button key={a.id} className="place" style={box(ISLANDS[i].box)} disabled={!state[i].open} onClick={() => onArea(a)}>
          <span className={"sign" + (!state[i].open ? " locked" : i === newest ? " now" : "")}>
            {i === newest && <i className="newest">Newest place</i>}
            <Zh t={a.zh} /><b>{a.en}</b><small>{!state[i].open ? "Opens at school" : state[i].learned === state[i].total ? `All ${state[i].total} learned ✓` : `${state[i].learned} of ${state[i].total} learned`}</small>
          </span>
        </button>
      ))}
      {asks >= 0 && (
        <button className="asker" style={{ left: together ? BESIDE_HERO : CORNERS[asks][0], top: CORNERS[asks][1] }} aria-label={`${quest.villager.en} needs help`} onClick={onQuest}><i className="bang">!</i><Art svg={asker} /></button>
      )}
      {petArt && <button className="pet" style={{ left: heroX + 64 + petX - petW / 2, top: heroY + 152 + petY - petW * 1.19, width: petW }} aria-label="My pet" onClick={onPet}>{hungry && heroAt === UNDER_SIGN && <i className="bang" aria-label="Hungry">!</i>}<Art svg={petArt} /></button>}
      {hungry && heroAt !== UNDER_SIGN && <div className="talk wish" style={{ left: heroX + 64 + petX, top: heroY - 62 }}><Zh t={`我 wǒ|想 xiǎng|${mealOf(look.pet, today, 0).want.zh}|！`} /></div>}
      <button className="place" style={box(BOSS_BOX)} onClick={onBoss}>
        <span className="sign dark">{boss.nameless && <i className="newest">Give him a name!</i>}<Zh t="黑 hēi|城 chéng" /><b>Dark City</b><small><Zh t={boss.who.zh} /></small><small>{boss.note}</small></span>
      </button>

      <div role="img" aria-label={`${boss.lanterns} of ${LANTERNS} lanterns lit`} style={{ left: 0, top: 0, pointerEvents: "none" }}>
        {SPOTS.map(([x, y], i) => <Art key={i} svg={lights[i]} style={{ position: "absolute", left: x - 20, top: y - 24, width: 40 }} />)}
      </div>

      <div className="dock" style={{ left: 315, bottom: 20 }}>
        <button className="btn jade" onClick={onWords}>{(naughty(progress).length > 0 || wantsOut(progress, today).length > 0) && <i className="bang" aria-label="Naughty words">!</i>}<Zh t="生 shēng|字 zì" /><b>My words</b></button>
        <button className="btn gold" onClick={onShop}><Zh t="商 shāng|店 diàn" /><b>Shop</b></button>
      </div>
      <button className="btn big school" style={{ right: 24, bottom: 24 }} onClick={onClass}><Zh t="学 xué|校 xiào" /><b>School</b></button>
      {!Object.keys(progress.words).length && <div className="talk start-here"><Zh t="先 xiān|去 qù|上 shàng|学 xué|！" /><b>Start here!</b></div>}
      {onSwitch && <button className="round swap" aria-label="Change player" style={{ left: 20, top: 680, position: "absolute" }} onClick={onSwitch}><Art svg={face} className="face" />
        <svg width="36" height="36" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#FFD23F" stroke="#43262B" strokeWidth="3" /><path d="M9 14H24L20 10M25 21H10L14 25" fill="none" stroke="#43262B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></button>}
      <button className="parents" style={{ left: 20, bottom: 12 }} onClick={onParent}>For parents</button>
      <FullScreen style={{ right: -240, bottom: 18 }} />
      {over === "goals" && <GoalsCard goals={goals} who={who} onGo={go} onClose={() => setOver(null)} />}
      {over === "guide" && <Guide progress={progress} today={today} who={who} boss={boss} speak={speak} now={{ quest, chest, newYear, hearts, spelling: !!onSpelling, cityOpen: boss.ready }} onGo={go} onClose={() => setOver(null)} />}
      {goals.open && gift === null && <GoalsDone onDone={onGoalsSeen} />}
      <RedPacket at={gift} onOpen={onGift} />
    </Stage>
  );
}
