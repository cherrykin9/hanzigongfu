// Who is playing, and how their hero looks.
import { useMemo } from "react";
import { hero, STYLES, SKINS, EYES, OUTFITS } from "../art/chars.js";
import { wideSky, cloudArt } from "../art/scenes.js";
import { petOf } from "../art/pets.js";
import { lookOf } from "../players.js";
import { beltOf } from "./rules.js";
import { NEW_LOOK } from "./Loading.jsx";
import { play } from "./sound.js";
import { Zh, Art, Stage, Back, FullScreen } from "./ui.jsx";

const Sky = () => <Art className="scene" svg={useMemo(wideSky, [])} />;

function Player({ name, progress, onClick }) {
  const belt = progress && beltOf(progress), n = Object.keys(progress?.words || {}).length;
  const art = useMemo(() => ({ cloud: cloudArt(), kid: hero(progress ? { ...lookOf(progress), belt: belt.color, pose: "jump" } : { ...NEW_LOOK, pose: "jump" }), pet: progress?.pet && petOf(progress.pet).draw("happy") }), [progress]);
  return (
    <button className="player" onClick={() => { play("tap"); onClick(); }}>
      <div className="standing"><Art svg={art.cloud} style={{ left: "4%", top: "62%", width: "92%" }} /><Art svg={art.kid} style={{ left: "17%", top: 0, width: "66%" }} />{art.pet && <Art svg={art.pet} style={{ left: "70%", top: "46%", width: "29%" }} />}</div>
      <div className="tagged"><strong>{name || "Player 1"}</strong>{progress && <span><i style={{ background: belt.color }} />{belt.name} belt, {n} character{n === 1 ? "" : "s"}</span>}</div>
    </button>
  );
}

// players: [{ id, name, progress }], progress missing while it is still on its way
export function Who({ players, onPick, onParent }) {
  return (
    <Stage onParent={onParent}>
      <Sky />
      <div className="sign asks" style={{ left: 390, top: 28, width: 400 }}><Zh t="谁 shuí|来 lái|玩 wán|？" /><b>Who's playing?</b></div>
      <div className={"players n" + players.length} style={{ left: 20, right: 20, top: 246 }}>{players.map((p) => <Player key={p.id} {...p} onClick={() => onPick(p.id)} />)}</div>
      <button className="parents" style={{ left: 20, bottom: 12 }} onClick={onParent}>For parents</button>
      <FullScreen style={{ right: -240, bottom: 18 }} />
    </Stage>
  );
}

const ROBES = [["blue", "Blue"], ["red", "Red"], ["green", "Green"]];
const face = (look) => hero(look).replace('viewBox="0 0 240 300" overflow="visible"', 'viewBox="20 -16 200 196"');

// fresh: a new player, who also picks a first robe
export function MyLook({ name, progress, look, fresh, onChange, onRobe, onDone }) {
  const mine = { girl: false, hairstyle: "tousled", eyes: "brown", skin: "light", glasses: false, ...progress.hero };
  const set = (changes) => { play("tap"); onChange({ ...mine, ...changes }); };
  const key = JSON.stringify(look), kid = useMemo(() => hero({ ...look, pose: "jump" }), [key]), cloud = useMemo(cloudArt, []);
  const heads = useMemo(() => Object.keys(STYLES).map((hairstyle) => face({ ...look, hairstyle, headband: "red", weapon: "none", cape: "none", armour: "none", glasses: false })), [key]);
  const pick = (on, onClick, label, inner, named) => <button key={label} className={on ? "on" : ""} aria-pressed={on} aria-label={named ? undefined : label} onClick={onClick}>{inner}{named && <b>{label}</b>}</button>;
  const colours = (list, key) => Object.entries(list).map(([id, c]) => pick(mine[key] === id, () => set({ [key]: id }), id, <i style={{ background: c }} />));
  return (
    <Stage>
      <Sky />
      <Art svg={cloud} style={{ left: 24, top: 562, width: 400 }} /><Art svg={kid} style={{ left: 54, top: 190, width: 340 }} />
      {!fresh && <Back onClick={onDone} style={{ left: 20, top: 20 }} />}
      <div className="case my-look" style={{ left: 440, top: 36, width: 716 }}>
        <header><div><Zh t="我 wǒ|的 de|样 yàng|子 zi" /><b>{name ? `${name}'s hero` : "My look"}</b></div>
          <div className="picks">{pick(!mine.girl, () => set({ girl: false }), "Boy", <Zh t="男 nán|生 shēng" />, true)}{pick(mine.girl, () => set({ girl: true }), "Girl", <Zh t="女 nǚ|生 shēng" />, true)}</div></header>
        <div className="picks heads">{Object.entries(STYLES).map(([id, s], i) => pick(mine.hairstyle === id, () => set({ hairstyle: id }), s.en, <Art svg={heads[i]} />, true))}</div>
        <div className="picks">
          <span><Zh t="眼 yǎn|睛 jing" /><b>Eyes</b></span>{colours(EYES, "eyes")}
          <span><Zh t="皮 pí|肤 fū" /><b>Skin</b></span>{colours(SKINS, "skin")}
        </div>
        <div className="picks">
          <span><Zh t="眼 yǎn|镜 jìng" /><b>Glasses</b></span>{pick(!mine.glasses, () => set({ glasses: false }), "No", null, true)}{pick(mine.glasses, () => set({ glasses: true }), "Yes", null, true)}
          {fresh && <><span><Zh t="衣 yī|服 fu" /><b>Robe</b></span>{ROBES.map(([id, en]) => pick(look.outfit === id, () => { play("tap"); onRobe(id); }, `${en} robe`, <i style={{ background: OUTFITS[id][0] }} />))}</>}
          <button className="btn" onClick={onDone}><Zh t="好 hǎo|了 le" /><b>Done</b></button>
        </div>
      </div>
    </Stage>
  );
}
