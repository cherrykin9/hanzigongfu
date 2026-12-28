import { useMemo, useState } from "react";
import { WORDS } from "../words.js";
import { Zh, Back, Stage, Dots } from "./ui.jsx";
import { DOTS, dotsOf } from "./rules.js";
import { WordScroll } from "./ClassRoom.jsx";
import { NaughtyBand } from "./Naughty.jsx";
import { WorkshopBand } from "./Workshop.jsx";
import { AloudBand } from "./Aloud.jsx";
import { GateBand } from "./Gates.jsx";
import { todayStr } from "../dates.js";
import { naughty } from "./naughty.js";
import Write from "./Write.jsx";
import { writeLevel } from "../write.js";

export default function Words({ progress, speak, onWritten, onNaughty, onWorkshop, onAloud, onGates, onBack }) {
  const [writing, setWriting] = useState(false);
  const away = useMemo(() => naughty(progress), [progress]);
  const [open, setOpen] = useState(null);
  const learned = WORDS.filter((w) => progress.words?.[w.id]);
  const dots = (w) => dotsOf(progress.words[w.id]), mastered = (w) => dots(w) === DOTS;
  if (writing) return <Write word={open} speak={speak} doneLabel={["写 xiě|好 hǎo|了 le", "Done"]} onBack={() => setWriting(false)} onDone={(wrote) => { if (wrote) onWritten(open); setWriting(false); }} />;
  return (
    <div className="hz words">
      <header><Back onClick={onBack} /><div><Zh t="我 wǒ|的 de|生 shēng|字 zì" /><b>{learned.length} learned · {learned.filter(mastered).length} mastered</b></div><p>Every right answer at school or against a monster fills a dot. {DOTS} dots turn it gold!</p></header>
      <div className="wk-two"><NaughtyBand progress={progress} onHunt={() => onNaughty("hunt")} onJar={() => onNaughty("jar")} /><WorkshopBand progress={progress} onBuild={() => onWorkshop("build")} onFamilies={() => onWorkshop("families")} /><AloudBand progress={progress} today={todayStr()} onStart={onAloud} /><GateBand progress={progress} today={todayStr()} onStart={onGates} /></div>
      {learned.length ? (
        <div className="tiles">{learned.map((w) => <button key={w.id} className={away.includes(w) ? "away" : mastered(w) ? "gold" : ""} onClick={() => setOpen(w)} aria-label={`${w.hanzi}, ${w.meaning}, ${dots(w)} of ${DOTS} dots`}><span className="zh" lang="zh-CN">{w.hanzi}</span><small>{w.pinyin}</small><Dots done={dots(w)} total={DOTS} />{away.includes(w) ? <i>Got away!</i> : mastered(w) && <i>Mastered</i>}</button>)}</div>
      ) : <p>No words yet. Go to school to learn your first ones!</p>}
      {open && (
        <Stage tint>
          <WordScroll word={open} speak={speak} style={{ left: 345, top: 130, width: 490 }} />
          {writeLevel(open) && <button className="btn big" style={{ left: 900, top: 340 }} onClick={() => setWriting(true)}><Zh t="写 xiě|一 yì|写 xiě" /><b>Write it</b></button>}
          <Back onClick={() => setOpen(null)} style={{ left: 20, top: 20 }} />
        </Stage>
      )}
    </div>
  );
}
