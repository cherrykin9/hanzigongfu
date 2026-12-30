// A friend tells a story: a picture and a line at a time, and he picks what happens next. In the village one part (`parts`), in the storybook all three.
import { useEffect, useMemo, useState } from "react";
import { STORIES } from "../told.js";
import { picture } from "../art/told.js";
import { knows } from "./books.js";
import { Pinyin, Text } from "./Books.jsx";
import { play, fanfare } from "./sound.js";
import { toRead } from "./village.js";
import { Zh, Art, Coin, Listen, plainZh } from "./ui.jsx";

// before: what he picked the day before. onPart(part, pick) keeps it and gives back the Jin; the storybook has none.
export default function Telling({ id, parts = [0, 1, 2], before: from = 0, progress, speak, onPart, onClose }) {
  const [part, setPart] = useState(parts[0]), [before, setBefore] = useState(from), [at, setAt] = useState(0), [picked, setPicked] = useState(null);
  const [paid, setPaid] = useState(0), [all, setAll] = useState(false), [tapped, setTapped] = useState([]), [now, setNow] = useState(false);
  const story = STORIES[id], { open, lines: rest, choices } = story.days[part], lines = open.length ? [open[before], ...rest] : rest, last = at === lines.length - 1;
  const [zh, en, pic] = picked === null ? lines[at] : choices[picked].slice(2), asks = last && picked === null && choices.length > 0, end = last && !choices.length;
  const art = useMemo(() => picture(pic, before), [pic, before]), order = useMemo(() => (Math.random() < 0.5 ? [0, 1] : [1, 0]), [part]);
  const say = () => speak(plainZh(zh));
  useEffect(() => { say(); setTapped([]); setNow(false); const t = setTimeout(() => setNow(true), 350); return () => clearTimeout(t); }, [part, at, picked]); // a second tap on Next must not pick an answer
  const next = () => {
    if (at + 1 === lines.length - 1 && !choices.length) { setPaid(onPart?.(part) || 0); fanfare(); }
    setAt(at + 1);
  };
  const pick = (i) => { play("tap"); setPicked(i); onPart?.(part, i); };
  const more = () => { setBefore(picked); setPicked(null); setAt(0); setPart(part + 1); };
  return (
    <div className={"case vl-card tg" + (now ? "" : " wait")} role="dialog" aria-modal="true" aria-label={story.en}>
      <Art svg={art} className="tg-pic" />
      <div className="tg-side">
        <div className="vl-tag"><Zh t={story.zh} /> <b>{part + 1} / 3</b></div>
        {picked !== null && <div className="vl-mine"><Zh t={choices[picked][0]} /></div>}
        <div role="status"><Text zh={zh} size={38} shows={(c) => all || tapped.includes(c) || !knows(progress, c)} onTap={(u) => setTapped([...tapped, u.c])} /><b>{en}</b></div>
        <div className="tg-tools"><Listen onClick={say} /><Pinyin on={all} onClick={() => setAll(!all)} /></div>
        {end && paid > 0 && <div className="earned"><Coin /> +{paid} Jin</div>}
        <div className="tg-go">
          {asks ? order.map((i) => <button key={i} className="btn gold" onClick={() => pick(i)}><Zh t={all ? choices[i][0] : toRead(choices[i][0], progress)} /></button>)
            : end ? <button className="btn" autoFocus onClick={onClose}><Zh t="说 shuō|完 wán|了 le|！" /><b>The end!</b></button>
            : picked === null ? <button key={at} className="btn" autoFocus onClick={next}><Zh t="下 xià|一 yí|页 yè" /><b>Next</b></button>
            : parts.includes(part + 1) ? <button className="btn" autoFocus onClick={more}><Zh t="下 xià|一 yí|页 yè" /><b>Next</b></button>
            : <button className="btn" autoFocus onClick={onClose}><Zh t="明 míng|天 tiān|再 zài|来 lái|！" /><b>More tomorrow!</b></button>}
        </div>
      </div>
      <button className="round vl-x" aria-label="Close" onClick={onClose}>×</button>
    </div>
  );
}
