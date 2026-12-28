// For the admin player only: fight any demon on any day. These fights are for trying out and are not saved.
import { useMemo } from "react";
import { DEMONS, NIAN, tryOut } from "./boss.js";
import { demonPicture } from "./Boss.jsx";
import { cityScene } from "../art/boss.js";
import { Zh, Art, Stage, Back } from "./ui.jsx";

export default function AnyDemon({ visit, onPick, onBack }) {
  const art = useMemo(() => ({ city: cityScene(), all: [...DEMONS, NIAN].map((d) => demonPicture(d.id)) }), []);
  return (
    <Stage art={art.city}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="妖 yāo|怪 guài" /><b>Admin: fight any demon</b></div>
      <div className="case any-demon" style={{ left: 60, top: 168, width: 1060 }}>
        {[...DEMONS, NIAN].map((d, i) => <button key={d.id} onClick={() => onPick(tryOut(visit, d))}><Art svg={art.all[i]} /><Zh t={d.zh} /><b>{d.en}</b></button>)}
      </div>
    </Stage>
  );
}
