import { useState } from "react";
import { WORDS } from "../words.js";
import { Zh, Back, Stage } from "./ui.jsx";
import { WordScroll } from "./ClassRoom.jsx";
import Write from "./Write.jsx";
import { writeLevel } from "../write.js";

export default function Words({ progress, speak, onWritten, onBack }) {
  const [writing, setWriting] = useState(false);
  const [open, setOpen] = useState(null);
  const learned = WORDS.filter((w) => progress.words?.[w.id]);
  const mastered = (w) => progress.words[w.id].level >= 4;
  if (writing) return <Write word={open} speak={speak} doneLabel={["写 xiě|好 hǎo|了 le", "Done"]} onBack={() => setWriting(false)} onDone={(wrote) => { if (wrote) onWritten(open); setWriting(false); }} />;
  return (
    <div className="hz words">
      <header><Back onClick={onBack} /><div><Zh t="我 wǒ|的 de|生 shēng|字 zì" /><b>{learned.length} learned · {learned.filter(mastered).length} mastered</b></div></header>
      {learned.length ? (
        <div className="tiles">{learned.map((w) => <button key={w.id} className={mastered(w) ? "gold" : ""} onClick={() => setOpen(w)} aria-label={`${w.hanzi}, ${w.meaning}`}><span className="zh" lang="zh-CN">{w.hanzi}</span><small>{w.pinyin}</small></button>)}</div>
      ) : <p>No words yet. Go to class to learn your first ones!</p>}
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
