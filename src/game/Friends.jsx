// The sticker book: who he has helped, and the present each gives after enough help.
import { useMemo } from "react";
import { hero, FRIENDS, WEAPONS } from "../art/chars.js";
import { dojoScene, itemSvg } from "../art/scenes.js";
import { VILLAGERS, areaOf } from "./quests.js";
import { GIFT_AT, PRESENTS, helpedCount, owns } from "./rules.js";
import { Zh, Art, Stage, Back, Dots, Sticker } from "./ui.jsx";

export const presentArt = ({ slot, id }, look) => (slot === "weapon" ? itemSvg(id, WEAPONS[id]()) : hero({ ...look, weapon: "none", [slot]: id }));

export default function Friends({ progress, look, quest, onHelp, onStories, onWear, onBack }) {
  const room = useMemo(() => dojoScene({ lanterns: false }), []);
  const art = useMemo(() => VILLAGERS.map((v) => FRIENDS[v.id]()), []);
  const gifts = useMemo(() => VILLAGERS.map((v) => presentArt(PRESENTS.find((p) => p.friend === v.id), look)), [JSON.stringify(look)]);
  return (
    <Stage art={room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="朋 péng|友 you" /><b>My friends</b></div>
      <button className="btn jade" style={{ left: 890, top: 48, width: 230 }} onClick={onStories}><Zh t="故 gù|事 shi|书 shū" /><b>Storybook</b>{Object.values(progress.story || {}).includes("") && <i className="bang">!</i>}</button>
      <div className="case" style={{ left: 60, top: 168, width: 1060 }}>
        <div className="friends">
          {VILLAGERS.map((v, i) => {
            const times = helpedCount(progress, v.id), more = GIFT_AT - times, present = PRESENTS.find((p) => p.friend === v.id);
            const mine = owns(progress, present.slot, present.id), on = mine && look[present.slot] === present.id, asks = quest?.villager.id === v.id;
            return (
              <div key={v.id} className={"friend" + (times ? "" : " none")}>
                <Sticker svg={art[i]} size={150} />
                {times ? <Zh t={v.zh} /> : <Zh t="？" />}<b>{times ? v.en : areaOf(v.id).en}</b>
                <Dots done={Math.min(times, GIFT_AT)} total={GIFT_AT} />
                <div className={"present" + (mine ? "" : " wait")}><Art svg={gifts[i]} /><div><b>{present.en}</b><small>{mine ? "From " + v.en : `Help ${more} more time${more === 1 ? "" : "s"}`}</small></div></div>
                {asks ? <button className="btn" onClick={onHelp}><b>Help now!</b></button>
                  : mine ? <button className="btn jade" disabled={on} onClick={() => onWear(present.slot, present.id)}><b>{on ? "✓ Wearing" : "Put it on"}</b></button> : null}
              </div>
            );
          })}
        </div>
        <p className="tip">{quest ? <>Someone needs help today. Look for the <i>!</i></> : "One friend needs help each day. Come back tomorrow!"}</p>
      </div>
    </Stage>
  );
}
