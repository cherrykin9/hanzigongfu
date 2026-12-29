// Who is playing, and how their hero looks.
import { useMemo, useState } from "react";
import { hero, STYLES, SKINS, EYES, EYE_SHAPES, BROW_IDS, MARKS, GLASS_SHAPES, FRAMES, CLIPS, OUTFITS } from "../art/chars.js";
import { wideSky, cloudArt } from "../art/scenes.js";
import { petOf } from "../art/pets.js";
import { lookOf, PLAIN } from "../players.js";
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
const HEAD = "20 -16 200 196", CLOSE = "48 62 144 104";
const face = (look, box) => hero(look).replace('viewBox="0 0 240 300" overflow="visible"', `viewBox="${box}"`);

const HERS = ["bob", "plaits", "buns", "ponytail", "long", "loops", "pigtails", "halfup", "braid"]; // shown first to a girl; everyone can have them all
const TABS = [["face", "脸 liǎn", "Face"], ["extras", "小 xiǎo|东 dōng|西 xi", "Extras"], ["hair", "头 tóu|发 fa", "Hair"]];
const named = (ids, names) => ids.map((id, i) => [id, names[i]]);

// fresh: a new player, who also picks a first robe
export function MyLook({ name, progress, look, fresh, onChange, onRobe, onDone }) {
  const [tab, setTab] = useState("face"), mine = { ...PLAIN, ...progress.hero };
  if (mine.glasses === true) mine.glasses = "round"; // from before there were shapes
  const set = (changes) => { play("tap"); onChange({ ...mine, ...changes }); };
  const key = JSON.stringify(look), kid = useMemo(() => hero({ ...look, pose: "jump" }), [key]), cloud = useMemo(cloudArt, []);
  const styles = useMemo(() => Object.keys(STYLES).sort((a, b) => (HERS.includes(a) - HERS.includes(b)) * (mine.girl ? -1 : 1)), [mine.girl]);
  const bare = { ...look, weapon: "none", cape: "none", armour: "none", headband: "red", outfit: "blue" }; // a hat, a mask or ears would hide what he picks
  const pick = (on, onClick, label, inner, named) => <button key={label} className={on ? "on" : ""} aria-pressed={on} aria-label={named ? undefined : label} onClick={onClick}>{inner}{named && <b>{label}</b>}</button>;
  const colours = (list, key) => Object.entries(list).map(([id, c]) => pick(mine[key] === id, () => set({ [key]: id }), id, <i style={{ background: c }} />));
  const heads = useMemo(() => {
    const row = (key, list, of = (id) => id) => list.map(([id, en]) => ({ key, id, en, art: face({ ...bare, [key]: of(id) }, tab === "hair" ? HEAD : CLOSE) }));
    return {
      face: [row("eyeShape", named(EYE_SHAPES, ["Round", "Sparkly", "Hero", "Sleepy"])), row("brows", named(BROW_IDS, ["Brave", "Soft", "Thick", "Calm"]))],
      extras: [row("marks", named(Object.keys(MARKS), ["Freckles", "Dimples", "Lost tooth", "Plaster", "Star"]), (id) => [id]), row("glasses", [[false, "None"], ...named(GLASS_SHAPES, ["Round", "Square", "Star"])])],
      hair: [row("hairstyle", styles.map((id) => [id, STYLES[id].en])), row("clip", [["", "None"], ...named(Object.keys(CLIPS), ["Flowers", "Butterfly", "Ribbon"])])],
    }[tab];
  }, [key, tab, styles]);
  const has = ({ key, id }) => (key === "marks" ? mine.marks.includes(id) : mine[key] === id);
  const change = ({ key, id }) => set({ [key]: key !== "marks" ? id : mine.marks.includes(id) ? mine.marks.filter((m) => m !== id) : [...mine.marks, id] });
  const row = (at) => <div className={"picks heads" + (tab === "hair" ? " eight" : "")}>{heads[at].map((h) => pick(has(h), () => change(h), h.en, <Art svg={h.art} />, true))}</div>;
  const title = (zh, en) => <span><Zh t={zh} /><b>{en}</b></span>;
  return (
    <Stage>
      <Sky />
      <Art svg={cloud} style={{ left: 24, top: 562, width: 400 }} /><Art svg={kid} style={{ left: 54, top: 190, width: 340 }} />
      {!fresh && <Back onClick={onDone} style={{ left: 20, top: 20 }} />}
      <div className="case my-look" style={{ left: 440, top: 20, width: 716 }}>
        <header><div><Zh t="我 wǒ|的 de|样 yàng|子 zi" /><b>{name ? `${name}'s hero` : "My look"}</b></div>
          <div className="picks">{pick(!mine.girl, () => set({ girl: false }), "Boy", <Zh t="男 nán|生 shēng" />, true)}{pick(mine.girl, () => set({ girl: true }), "Girl", <Zh t="女 nǚ|生 shēng" />, true)}</div></header>
        <div className="stabs">{TABS.map(([id, zh, en]) => <button key={id} className={"tab" + (tab === id ? " on" : "")} aria-pressed={tab === id} onClick={() => { play("tap"); setTab(id); }}><Zh t={zh} /><b>{en}</b></button>)}</div>
        {row(0)}
        {tab === "face" && <div className="picks">{title("眼 yǎn|睛 jing", "Eyes")}{colours(EYES, "eyes")}{title("皮 pí|肤 fū", "Skin")}{colours(SKINS, "skin")}</div>}
        {row(1)}
        <div className="picks">
          {tab === "extras" && mine.glasses && <>{title("眼 yǎn|镜 jìng", "Glasses")}{colours(FRAMES, "frame")}</>}
          {fresh && tab === "face" && <>{title("衣 yī|服 fu", "Robe")}{ROBES.map(([id, en]) => pick(look.outfit === id, () => { play("tap"); onRobe(id); }, `${en} robe`, <i style={{ background: OUTFITS[id][0] }} />))}</>}
          <button className="btn" onClick={onDone}><Zh t="好 hǎo|了 le" /><b>Done</b></button>
        </div>
      </div>
    </Stage>
  );
}
