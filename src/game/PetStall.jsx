// The pet stall at the market: he taps something, the pet tries it on, and he buys it by choosing its name. wardrobe: only what it owns, from the pet's page.
import { useMemo, useState } from "react";
import { thingArt } from "../art/petroom.js";
import { petOf } from "../art/pets.js";
import { treatArt, wearArt } from "../art/petwear.js";
import { groundTile, wideSky } from "../art/scenes.js";
import { atTime } from "../art/time.js";
import { market } from "../art/village.js";
import { SHELVES, buyForPet, namesFor, ownsIt, petOn, putOn } from "./petstall.js";
import { useNumberKeys } from "./Question.jsx";
import { play } from "./sound.js";
import { toRead } from "./village.js";
import { atNight, uri } from "./Village.jsx";
import { Zh, Art, Stage, Back, Coin, Listen, plainZh, useTime } from "./ui.jsx";

const TABS = [["wear", "衣 yī|服 fu", "To wear"], ["treat", "点 diǎn|心 xin", "Treats"], ["room", "房 fáng|间 jiān", "For its room"]];
const ART = { wear: wearArt, treat: (t) => treatArt(t.id), room: thingArt };
const HELLO = ["你 nǐ|想 xiǎng|买 mǎi|什 shén|么 me|？", "What do you want to buy?"], WEAR_WHAT = ["我 wǒ|穿 chuān|什 shén|么 me|？", "What shall I wear?"], NICE = ["好 hǎo|看 kàn|吗 ma|？", "Does it look good?"];
const YUM = ["真 zhēn|好 hǎo|吃 chī|！", "Yummy!"], THANKS = ["谢 xiè|谢 xie|你 nǐ|！", "Thank you! It is in my room."], NOT_IT = ["不 bú|是 shì|这 zhè|个 gè|。", "Not this one."], POOR = ["金 jīn|太 tài|少 shǎo|了 le|。", "Not enough Jin yet."];
const num = (n) => n.toLocaleString("en");

export default function PetStall({ progress, wardrobe, speak, onSave, onBack }) {
  const time = useTime(), [tab, setTab] = useState("wear"), [ask, setAsk] = useState(null), [wrong, setWrong] = useState(false), [hops, setHops] = useState(0), [said, setSaid] = useState(wardrobe ? WEAR_WHAT : HELLO);
  const scene = useMemo(() => ({ sky: atTime(wideSky(), time), ground: uri(atTime(groundTile(), time)), earth: atTime("#7E4F3E", time), stall: atNight(market(), time) }), [time]);
  const list = SHELVES[tab].filter((t) => !wardrobe || ownsIt(progress, t)), art = useMemo(() => list.map(ART[tab]), [tab, list.length]);
  const on = petOn(progress), pet = useMemo(() => petOf(ask?.slot ? { ...on, worn: { ...on.worn, [ask.slot]: ask.id } } : on).draw(hops ? "happy" : "idle"), [ask, hops, JSON.stringify(on)]);
  const jin = progress.totalStars || 0, names = ask ? namesFor(ask) : [];
  const tell = (line) => { setSaid(line); speak(plainZh(line[0])); };
  const open = (id) => { play("tap"); setTab(id); setAsk(null); setHops(0); setSaid(HELLO); };
  function tap(t) {
    setHops(0); setWrong(false);
    if (ownsIt(progress, t)) {
      play("tap");
      if (!t.slot) return speak(plainZh(t.zh));
      const off = on.worn?.[t.slot] === t.id;
      onSave(putOn(progress, t, !off));
      if (!off) { setHops(hops + 1); tell(NICE); }
      return;
    }
    if (jin < t.cost) { play("wrong"); return tell(POOR); }
    play("tap"); setAsk(t); tell(t.slot ? NICE : HELLO);
  }
  function choose(t) {
    if (t !== ask) { play("wrong"); setWrong(true); return tell(NOT_IT); }
    play("coin"); onSave(buyForPet(progress, t)); setAsk(null); setWrong(false); setHops(hops + 1);
    const line = t.slot ? NICE : t.spot ? THANKS : YUM;
    setSaid(line); speak(`我要买${plainZh(t.zh)}。${plainZh(line[0])}`);
  }
  useNumberKeys(names, choose);
  const price = (t) => <b className="cost"><Coin />{num(t.cost)}</b>;
  return (
    <Stage art={scene.sky}>
      <i className="vl-earth" style={{ width: 3000, background: scene.earth }} /><i className="vl-ground" style={{ width: 3000, backgroundImage: scene.ground }} />
      {!wardrobe && <Art svg={scene.stall} style={{ left: -60, top: 392, width: 520 }} />}
      <Art key={hops} svg={pet} className={"ps-pet" + (hops ? " hop" : "")} />
      <Back onClick={onBack} style={{ left: 20, top: 18 }} />
      <div className="pill" style={{ left: 100, top: 20 }} aria-label={`${num(jin)} Jin`}><Coin /><b>{num(jin)}</b></div>
      <div className="talk ps-says" role="status"><Zh t={toRead(said[0], progress)} /><b>{said[1]}</b></div>
      <div className="ps-hear"><Listen onClick={() => speak(plainZh(said[0]))} /></div>
      {!wardrobe && <div className="ps-tabs" role="tablist">{TABS.map(([id, zh, en]) => <button key={id} role="tab" aria-selected={id === tab} className={"tab" + (id === tab ? " on" : "")} onClick={() => open(id)}><Zh t={zh} /><b>{en}</b></button>)}</div>}
      <div className="case ps-box">
        {!ask ? <div className={"ps-shelf " + tab}>{list.map((t, i) => {
          const mine = ownsIt(progress, t), worn = mine && t.slot && on.worn?.[t.slot] === t.id;
          return <button key={(t.spot || "") + t.id} className={worn ? "on" : ""} aria-pressed={t.slot && mine ? !!worn : undefined} aria-label={mine ? `${t.en}, yours` : `${t.en}, ${t.cost} Jin`} onClick={() => tap(t)}><Art svg={art[i]} />{mine ? <Zh t={t.zh} /> : price(t)}</button>;
        })}</div> : <div className="ps-ask">
          <div className="ps-this"><Art svg={ART[tab](ask)} />{price(ask)}</div>
          <div>
            <p>{wrong ? "Not that one. Look again!" : "Say what you want to buy."}</p>
            <Zh className="ps-want" t={toRead("我 wǒ|要 yào|买 mǎi|……", progress)} />
            {names.map((t) => <button key={(t.spot || "") + t.id} className="btn gold" onClick={() => choose(t)}><Zh t={wrong ? t.zh : toRead(t.zh, progress)} /></button>)}
            <button className="btn small" onClick={() => { play("tap"); setAsk(null); setWrong(false); setSaid(HELLO); }}><Zh t="不 bù|买 mǎi" /><b>Don't buy</b></button>
          </div>
        </div>}
      </div>
    </Stage>
  );
}
