import { useState } from "react";
import { WORDS } from "../words.js";
import { Zh, Back, Stage, Dots } from "./ui.jsx";
import { DOTS, dotsOf, isDue } from "./rules.js";
import { todayStr, daysBetween } from "../dates.js";
import { WordScroll } from "./ClassRoom.jsx";
import Write from "./Write.jsx";
import { writeLevel } from "../write.js";

export default function Words({ progress, speak, onWritten, onBack }) {
  const [writing, setWriting] = useState(false);
  const [open, setOpen] = useState(null);
  const learned = WORDS.filter((w) => progress.words?.[w.id]);
  const dots = (w) => dotsOf(progress.words[w.id]), mastered = (w) => dots(w) === DOTS;
  const today = todayStr(), ready = (w) => !mastered(w) && isDue(progress.words[w.id], today), readyCount = learned.filter(ready).length;
  const when = (w) => { const days = daysBetween(today, progress.words[w.id].dueDate); return mastered(w) ? "Mastered" : ready(w) ? "Ready!" : days === 1 ? "Tomorrow" : `In ${days} days`; };
  if (writing) return <Write word={open} speak={speak} doneLabel={["写 xiě|好 hǎo|了 le", "Done"]} onBack={() => setWriting(false)} onDone={(wrote) => { if (wrote) onWritten(open); setWriting(false); }} />;
  return (
    <div className="hz words">
      <header><Back onClick={onBack} /><div><Zh t="我 wǒ|的 de|生 shēng|字 zì" /><b>{learned.length} learned · {learned.filter(mastered).length} mastered</b></div><p><strong>{readyCount ? `${readyCount} ready today!` : "None ready today."}</strong> Get a ready one right at school or against a monster to fill a dot. {DOTS} dots turn it gold!</p></header>
      {learned.length ? (
        <div className="tiles">{learned.map((w) => <button key={w.id} className={mastered(w) ? "gold" : ready(w) ? "ready" : ""} onClick={() => setOpen(w)} aria-label={`${w.hanzi}, ${w.meaning}, ${dots(w)} of ${DOTS} dots, ${when(w)}`}><span className="zh" lang="zh-CN">{w.hanzi}</span><small>{w.pinyin}</small><Dots done={dots(w)} total={DOTS} /><i>{when(w)}</i></button>)}</div>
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
