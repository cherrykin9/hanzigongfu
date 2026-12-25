import { chest as chestArt } from "../art/chest.js";
import { sealCount } from "./hunt.js";
import { useMemo, useState } from "react";
import { hero, FRIENDS } from "../art/chars.js";
import { mapScene, ISLANDS, BOSS_BOX } from "../art/scenes.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { lantern, medal } from "../art/boss.js";
import { LANTERNS } from "./boss.js";
import { medalCount } from "./rules.js";
import { bookOf } from "./quests.js";
import { soundSettings, setSound } from "./sound.js";
import { Zh, Art, Stage, Flame, Coin, Sticker, Speaker } from "./ui.jsx";

const box = ([left, top, width, height]) => ({ left, top, width, height });

// ten lanterns wind up from class to the Dark City
const SPOTS = [[905, 636], [955, 628], [1005, 634], [1055, 626], [1105, 632], [1142, 588], [1108, 560], [1060, 566], [1012, 558], [964, 566]];

// where a villager stands on each island, clear of the hero
const CORNERS = [[62, 372], [510, 292], [620, 362], [826, 152]];
const BESIDE_HERO = 532; // the third one waits on the path when the hero is there too, and the pet sits small on the other side, under a sign

// where the pet sits, from the hero's feet: clear of the signs on every page
const PET_BY = [[84, 6], [-56, 6], [-62, 8], [-62, 6]], PET_ACROSS = [80, 28];

// boss: { ready, note, lanterns }
export default function MapHome({ progress, belt, look, streak, boss, quest, chest, onQuest, onTreasure, onFriends, onClass, onArea, onBoss, onWords, onShop, onMedals, onBelts, onPet, onParent }) {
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
  const art = useMemo(() => mapScene(state.map((a) => a.open), kid, heroAt), [page, openKey, kid]);

  const lights = useMemo(() => SPOTS.map((_, i) => lantern(i < boss.lanterns, i % 5 === 4)), [boss.lanterns]);
  const friends = useMemo(() => [FRIENDS.home(), quest && FRIENDS[quest.villager.id]()], [quest?.villager.id]);
  const asksOn = quest ? bookOf(quest.villager.id) : -1, asks = asksOn === page ? areas.findIndex((a) => a.id === quest.villager.id) : -1, together = asks === 2 && heroAt === 2;
  const [muted, setMuted] = useState(soundSettings().muted);
  const mute = () => { setSound({ muted: !muted }); setMuted(!muted); };
  const petArt = useMemo(() => look.pet && petOf(look.pet).draw("idle"), [look.pet?.id]), petW = look.pet && 66 * (together ? 1 : PET_SCALE[look.pet.size]), [heroX, heroY] = ISLANDS[heroAt].hero, [petX, petY] = together ? PET_ACROSS : PET_BY[heroAt];
  const medalArt = useMemo(medal, []), boxArt = useMemo(chestArt, []);

  return (
    <Stage art={art} onParent={onParent}>
      <button className="pill who" style={{ left: 20, top: 18 }} onClick={onBelts}>
        <Art svg={face} className="face" style={{ borderColor: belt.color }} />
        <div><Zh t={`${belt.zh}|带 dài`} /><b>{belt.name} belt</b>{belt.next && <small><span className="bar"><i style={{ width: `${(belt.mastered / belt.next.at) * 100}%`, background: belt.color }} /></span>{belt.mastered} / {belt.next.at}</small>}</div>
        <i className="ask-me" aria-hidden="true">?</i>
      </button>
      <div className="dock" style={{ right: 22, top: 22 }}>
        <button className="pill" aria-label={`${medalCount(progress)} medals`} onClick={onMedals}><Art svg={medalArt} style={{ width: 27 }} /><b>{medalCount(progress)}</b></button>
        <div className="pill" aria-label={`${streak} day streak`}><Flame /><b>{streak}</b></div>
        <div className="pill" aria-label={`${progress.totalStars || 0} Chi`}><Coin /><b>{(progress.totalStars || 0).toLocaleString("en")}</b></div>
      </div>

      <button className="pill pals" style={{ left: 20, top: 152 }} onClick={onFriends}><Sticker svg={friends[0]} size={46} /><div><Zh t="朋 péng|友 you" /><b>My friends</b></div>{quest && <i className="bang">!</i>}</button>

      {(chest || sealCount(progress) > 0) && <button className="pill pals" style={{ left: 20, top: 246 }} onClick={onTreasure}><Art svg={boxArt} style={{ width: 52 }} /><div><Zh t="寻 xún|宝 bǎo" /><b>Treasure</b></div>{chest?.isNew && <i className="newest">New clue!</i>}</button>}

      <button className="round" style={{ left: 208, top: 164 }} aria-label="Sound" aria-pressed={!muted} onClick={mute}><Speaker off={muted} /></button>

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
        <button className="asker" style={{ left: together ? BESIDE_HERO : CORNERS[asks][0], top: CORNERS[asks][1] }} aria-label={`${quest.villager.en} needs help`} onClick={onQuest}><i className="bang">!</i><Art svg={friends[1]} /></button>
      )}
      {petArt && <button className="pet" style={{ left: heroX + 64 + petX - petW / 2, top: heroY + 152 + petY - petW * 1.19, width: petW }} aria-label="My pet" onClick={onPet}><Art svg={petArt} /></button>}
      <button className="place" style={box(BOSS_BOX)} disabled={!boss.ready} onClick={onBoss}>
        <span className="sign dark"><Zh t="黑 hēi|城 chéng" /><b>Dark City</b><small>{boss.note}</small></span>
      </button>

      <div role="img" aria-label={`${boss.lanterns} of ${LANTERNS} lanterns lit`} style={{ left: 0, top: 0, pointerEvents: "none" }}>
        {SPOTS.map(([x, y], i) => <Art key={i} svg={lights[i]} style={{ position: "absolute", left: x - 20, top: y - 24, width: 40 }} />)}
      </div>

      <div className="dock" style={{ left: 315, bottom: 20 }}>
        <button className="btn jade" onClick={onWords}><Zh t="生 shēng|字 zì" /><b>My words</b></button>
        <button className="btn gold" onClick={onShop}><Zh t="商 shāng|店 diàn" /><b>Shop</b></button>
      </div>
      <button className="btn big school" style={{ right: 24, bottom: 24 }} onClick={onClass}><Zh t="学 xué|校 xiào" /><b>School</b></button>
      <button className="parents" style={{ left: 20, bottom: 12 }} onClick={onParent}>For parents</button>
    </Stage>
  );
}
