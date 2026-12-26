// 排句子, in every class and for the villagers: put the words of a sentence in order. Words right from the start stay after a miss.
import { useState } from "react";
import { READINGS } from "../sentences.js";
import { checkOrder, ordersOf, shuffle } from "./quiz.js";
import { play } from "./sound.js";
import { Zh, Dots, Listen } from "./ui.jsx";
import { GameRoom } from "./ClassRoom.jsx";
import { useNumberKeys } from "./Question.jsx";

const COUNT = ["", "first word is", "first two are", "first three are", "first four are", "first five are", "first six are"];
const SAY = { again: ["再 zài|想 xiǎng|想 xiang|！", "Think again!"], right: ["太 tài|棒 bàng|了 le|！", "Well done!"] };
const zh = (text) => { const read = READINGS[text].split(" "); return [...text].map((c, i) => `${c} ${read[i]}`).join("|"); };

function mixed(orders) {
  let tiles;
  do tiles = shuffle(orders[0]); while (checkOrder(orders, tiles).right === tiles.length); // never already in order
  return tiles;
}

const inClass = (look) => ({ done, tried, wide, children }) => <GameRoom look={look} wide={wide} pose={done ? "jump" : undefined} say={done ? SAY.right : tried ? SAY.again : undefined}>{children}</GameRoom>;

// frame draws the room around it; onRight is told of each sentence put right without a miss
export function Sentences({ words, look, speak, frame = inClass(look), onRight, onComplete }) {
  const [idx, setIdx] = useState(0);
  return <Sentence key={idx} word={words[idx]} index={idx} total={words.length} frame={frame} speak={speak} onRight={onRight} onDone={() => (idx + 1 === words.length ? onComplete(words.length * 15) : setIdx(idx + 1))} />;
}

function Sentence({ word, index, total, frame, speak, onRight, onDone }) {
  const [orders] = useState(() => ordersOf(word));
  const [tiles] = useState(() => mixed(orders));
  const [placed, setPlaced] = useState([]); // places in tiles
  const [kept, setKept] = useState(0); // how many from the start are known to be right
  const [misses, setMisses] = useState(0);
  const done = kept === tiles.length, tried = misses > 0 && placed.length === kept;
  const next = misses > 1 && tried && !done ? checkOrder(orders, placed.map((i) => tiles[i])).next : null;

  function put(i) {
    if (done || placed.includes(i)) return;
    const now = [...placed, i];
    if (now.length < tiles.length) { play("tap"); setPlaced(now); return; }
    const { right } = checkOrder(orders, now.map((k) => tiles[k]));
    setKept(right); setPlaced(now.slice(0, right));
    play(right === tiles.length ? "right" : "wrong");
    if (right === tiles.length) { if (!misses) onRight?.(word); setTimeout(() => speak(word.example), 450); } // after the chime
    else setMisses(misses + 1);
  }
  function back(i) { play("tap"); setPlaced(placed.filter((k) => k !== i)); }
  useNumberKeys(tiles.map((_, i) => String(i)), (i) => put(Number(i)));

  return frame({ done, tried, wide: true, children: (
      <div className={"gap order" + (tiles.length > 5 ? " many" : "")}>
        <Dots done={done ? index + 1 : index} total={total} />
        <Zh t="排 pái|句 jù|子 zi" /><b>Put the words in order</b>
        <b className="en">{word.exampleMeaning}</b>
        <div className="made">
          {tiles.map((_, i) => {
            const t = placed[i];
            const box = t === undefined ? <span className="word slot" /> : <button className={"word" + (i < kept ? " good" : "")} disabled={i < kept} onClick={() => back(t)}><Zh t={zh(tiles[t])} /></button>;
            return <span key={i}>{box}{i === tiles.length - 1 && <i>{word.example.slice(-1)}</i>}</span>;
          })}
        </div>
        {done ? <div className="after"><Listen onClick={() => speak(word.example)} /><button className="btn small" autoFocus onClick={onDone}><Zh t="下 xià|一 yí|个 gè" /><b>Next</b></button></div> : <>
          <div className="bank">{tiles.map((t, i) => <button key={i} aria-keyshortcuts={i + 1} className={"word" + (placed.includes(i) ? " gone" : t === next ? " glows" : "")} disabled={placed.includes(i)} onClick={() => put(i)}><Zh t={zh(t)} /></button>)}</div>
          <p role="status">{tried && (kept ? `The ${COUNT[kept]} right!` : "Which word comes first?")}</p>
        </>}
      </div>
  ) });
}
