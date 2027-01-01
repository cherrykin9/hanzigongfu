// The sticker book: who he has helped, and the present each gives after enough help.
import { useMemo, useState } from "react";
import { hero, FRIENDS, WEAPONS } from "../art/chars.js";
import { dojoScene, itemSvg } from "../art/scenes.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { todayStr } from "../dates.js";
import { VILLAGERS, areaOf, askersOn, bookOf } from "./quests.js";
import { GIFT_AT, PRESENTS, helpedCount, owns } from "./rules.js";
import { Zh, Art, Stage, Back, Dots, Sticker } from "./ui.jsx";

export const presentArt = ({ slot, id }, look) => (slot === "weapon" ? itemSvg(id, WEAPONS[id]()) : hero({ ...look, weapon: "none", [slot]: id }));

export default function Friends({ progress, look, quest, onHelp, onStories, onWear, onBack }) {
  const room = useMemo(() => dojoScene({ lanterns: false }), []);
  // start on the book of whoever asks today, or else the furthest one with an open place
  const [page, setPage] = useState(() => (quest ? bookOf(quest.villager.id) : Math.max(...VILLAGERS.filter((v) => areaState(WORDS, progress, areaOf(v.id)).open).map((v) => bookOf(v.id)))));
  const villagers = VILLAGERS.filter((v) => bookOf(v.id) === page);
  const askers = askersOn(todayStr(), progress);
  const art = useMemo(() => villagers.map((v) => FRIENDS[v.id]()), [page]);
  const gifts = useMemo(() => villagers.map((v) => presentArt(PRESENTS.find((p) => p.friend === v.id), look)), [page, JSON.stringify(look)]);
  return (
    <Stage art={room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="朋 péng|友 you" /><b>My friends</b></div>
      <div className="pages" style={{ left: 330, top: 62 }}>
        {CHAPTERS.map((c, i) => <button key={c.en} className={"tab" + (i === page ? " on" : "")} aria-pressed={i === page} onClick={() => setPage(i)}><Zh t={c.zh} /><b>{c.en}</b>{quest && i !== page && bookOf(quest.villager.id) === i && <i className="bang" aria-label="Someone needs help">!</i>}</button>)}
      </div>
      <button className="btn jade" style={{ left: 890, top: 48, width: 230 }} onClick={onStories}><Zh t="故 gù|事 shi|书 shū" /><b>Storybook</b>{Object.values(progress.story || {}).includes("") && <i className="bang">!</i>}</button>
      <div className="case" style={{ left: 60, top: 168, width: 1060 }}>
        <div className="friends">
          {villagers.map((v, i) => {
            const times = helpedCount(progress, v.id), more = GIFT_AT - times, present = PRESENTS.find((p) => p.friend === v.id);
            const mine = owns(progress, present.slot, present.id), on = mine && look[present.slot] === present.id, asks = askers.includes(v) && (more > 0 || quest?.villager.id === v.id); // whoever is done keeps "Put it on"
            return (
              <div key={v.id} className={"friend" + (times ? "" : " none")}>
                <Sticker svg={art[i]} size={150} />
                {times ? <Zh t={v.zh} /> : <Zh t="？" />}<b>{times ? v.en : areaOf(v.id).en}</b>
                <Dots done={Math.min(times, GIFT_AT)} total={GIFT_AT} />
                <div className={"present" + (mine ? "" : " wait")}><Art svg={gifts[i]} /><div><b>{present.en}</b><small>{mine ? "From " + v.en : `Help ${more} more time${more === 1 ? "" : "s"}`}</small></div></div>
                {asks ? <button className="btn" onClick={() => onHelp(v.id)}><b>Help today</b></button>
                  : mine ? <button className="btn jade" disabled={on} onClick={() => onWear(present.slot, present.id)}><b>{on ? "✓ Wearing" : "Put it on"}</b></button> : null}
              </div>
            );
          })}
        </div>
        <p className="tip">{quest ? "Choose one friend to help today. Help the same friend again tomorrow!" : "You can help one friend each day. Come back tomorrow!"}</p>
      </div>
    </Stage>
  );
}
