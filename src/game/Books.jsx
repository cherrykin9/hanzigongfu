// Story corner: the books on the living room shelf. He reads with the pinyin hidden, then answers two questions.
import { useMemo, useState } from "react";
import { hero } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { cover, pagePicture } from "../art/tales.js";
import { dojoScene, raysArt } from "../art/scenes.js";
import { livingRoom } from "../art/furniture.js";
import { TALES } from "../tales.js";
import { WORDS, isP2, sayOf } from "../words.js";
import { hasRead, knows, toLearn, wordOf } from "./books.js";
import { useChoice } from "./NewYear.jsx";
import { play, fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Speaker, useTime, plainZh } from "./ui.jsx";

const ROOM = dojoScene({ lanterns: false });
const toneless = (p) => p.normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g, "");
const aloud = (zh) => plainZh(zh).replaceAll("/", "");

// one line in pieces: each character with the marks that belong to it, so no line starts with a comma
function pieces(line) {
  const out = []; let before = "";
  for (const x of line.split("|").filter(Boolean)) {
    const [c, py] = x.split(" ");
    if (py) { out.push({ c, py, before, after: "" }); before = ""; } else if ("“‘".includes(c)) before = c; else out.at(-1).after += c;
  }
  return out;
}
// shows: which characters have their pinyin showing. onTap makes the characters buttons.
export function Text({ zh, shows, onTap, tapped, size }) {
  return <div className="tale" lang="zh-CN" style={{ fontSize: size }}>{zh.split("|/|").map((l, i) => <p key={i}>{pieces(l).map((u, k) => {
    const at = `${i}-${k}`, inside = <><i style={shows(u.c) ? undefined : { visibility: "hidden" }}>{u.py}</i>{u.c}</>;
    return <span key={k} className="u">{u.before && <s>{u.before}</s>}{onTap ? <button className={"c" + (tapped?.at === at ? " tapped" : "")} onClick={(e) => onTap(u, at, e.currentTarget)}>{inside}</button> : <span className="c">{inside}</span>}{u.after && <s>{u.after}</s>}</span>;
  })}</p>)}</div>;
}
export const Pinyin = ({ on, onClick }) => <button className={"btn small " + (on ? "gold" : "jade")} aria-pressed={on} onClick={onClick}><Zh t="拼 pīn|音 yīn" /><b>{on ? "Hide" : "Show"}</b></button>;

function Shelf({ progress, onPick, onBack }) {
  const time = useTime(), art = useMemo(() => livingRoom(progress.room || {}, time, false), []), inP2 = WORDS.some((w) => isP2(w) && progress.words?.[w.id]), covers = useMemo(() => TALES.map((t) => cover(t.id)), []);
  return (
    <Stage art={art}>
      <div className="dim" onClick={onBack} />
      <Back onClick={onBack} style={{ left: 20, top: 14 }} />
      <div className="sign now" style={{ left: 96, top: 10 }}><Zh t="故 gù|事 shì|角 jiǎo" /><b>Story corner</b></div>
      <div className="case sc-books" style={{ left: 90, top: 120, width: 1000 }}>
        {TALES.map((t, i) => {
          const n = toLearn(progress, t), read = hasRead(progress, t);
          return <button key={t.id} className={n ? "shut" : read ? "read" : "new"} disabled={n > 0} aria-label={t.en} onClick={() => { play("tap"); onPick(t); }}><span className="cov"><Art svg={covers[i]} /><Zh t={t.zh} /></span><b>{read ? "Read ★" : !n ? "New!" : t.level === "P2" && !inP2 ? "Opens in P2" : `Learn ${n} more character${n === 1 ? "" : "s"}`}</b></button>;
        })}
      </div>
    </Stage>
  );
}

function Page({ tale, at, look, speak, shows, pinyin, onPinyin, onTurn, onBack }) {
  const [tapped, setTapped] = useState(null), page = tale.pages[at], last = at === tale.pages.length - 1;
  const art = useMemo(() => pagePicture(tale.id, at, look), []);
  function tap({ c, py }, id, el) {
    const word = wordOf(c), same = toneless(word.pinyin) === toneless(py); // 地 and 得 are read another way here: show, don't say
    if (same) speak(sayOf(word));
    setTapped(tapped?.at === id ? null : { at: id, py, meaning: same ? word.meaning : "", left: Math.min(el.offsetLeft + el.offsetWidth / 2, 370), top: el.offsetTop + el.offsetHeight + 8 });
  }
  return (
    <Stage art={ROOM}>
      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      <div className="sc-open">
        <Art svg={art} className="pic" />
        <div className="side-page">
          <Text zh={page.zh} shows={shows} onTap={tap} tapped={tapped} size={44} />
          {tapped && <div className="sc-tip" role="status" style={{ left: tapped.left, top: tapped.top }}><em>{tapped.py}</em>{tapped.meaning && <b>{tapped.meaning}</b>}</div>}
          <div className="tools"><Pinyin on={pinyin} onClick={onPinyin} /><button className="btn small jade" onClick={() => speak(aloud(page.zh))}><Speaker /><Zh t="读 dú|给 gěi|我 wǒ|听 tīng" /><b>Read to me</b></button></div>
        </div>
      </div>
      <div className="pill" role="status" style={{ left: 534, top: 22 }}><b>{at + 1} of {tale.pages.length}</b></div>
      {at > 0 && <button className="btn jade" style={{ left: 36, top: 706 }} onClick={() => onTurn(at - 1)}><Zh t="上 shàng|一 yí|页 yè" /><b>Page before</b></button>}
      <button className="btn" style={{ right: 36, top: 706 }} onClick={() => onTurn(at + 1)}>{last ? <><Zh t="读 dú|完 wán|了 le" /><b>I've read it</b></> : <><Zh t="下 xià|一 yí|页 yè" /><b>Next page</b></>}</button>
    </Stage>
  );
}

function Ask({ tale, at, look, shows, pinyin, onPinyin, onRight, onLook, onBack }) {
  const ask = tale.asks[at], choice = useChoice(ask.choices, ask.choices[0], () => setTimeout(onRight, 1300)), wrong = choice.missed && !choice.done;
  const kid = useMemo(() => hero({ ...look, weapon: "none", pose: choice.done ? "jump" : "idle" }), [choice.done]), pet = useMemo(() => look.pet && petOf(look.pet).draw(choice.done ? "happy" : "idle"), [choice.done]);
  return (
    <Stage art={ROOM}>
      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      <Art svg={kid} className="mirrored" style={{ left: 100, top: 300, width: 330 }} />
      {pet && <Art svg={pet} style={{ left: 390, top: 560, width: 130 }} />}
      <div className="talk" role="status" style={{ left: 265, top: 180, transform: "translateX(-50%)", width: "max-content" }}>{choice.done ? <><Zh t="对 duì|了 le|！" /><b>That's right!</b></> : wrong ? <><Zh t="再 zài|看 kàn|一 yí|下 xià" /><b>Not that one. Look again!</b></> : <><Zh t="我 wǒ|来 lái|回 huí|答 dá" /><b>What was the story?</b></>}</div>
      <Scroll className="ask" style={{ left: 560, top: 70, width: 500 }}>
        <b>{at + 1} of {tale.asks.length}</b><Text zh={ask.zh} shows={shows} size={40} />
        <div className="opts sc-opts">{choice.list.map(({ c, props, mark }) => <button key={c} className={"opt" + mark} {...props}><Text zh={c} shows={shows} size={36} /></button>)}</div>
        <div className="sc-row"><button className="btn small jade" disabled={choice.done} onClick={onLook}><Zh t="看 kàn|书 shū" /><b>Look in the book</b></button><Pinyin on={pinyin} onClick={onPinyin} /></div>
      </Scroll>
    </Stage>
  );
}

function Done({ tale, paid, look, onAgain, onShelf }) {
  const art = useMemo(() => ({ rays: raysArt(), cover: cover(tale.id), kid: hero({ ...look, pose: "jump" }), pet: look.pet && petOf(look.pet).draw("happy") }), []);
  return (
    <Stage art={ROOM}>
      <Art svg={art.rays} style={{ left: -330, top: -420, width: 1500, opacity: 0.6 }} />
      <div className="sc-cover"><Art svg={art.cover} /><Zh t={tale.zh} /><i aria-hidden="true">★</i></div>
      <Art svg={art.kid} className="mirrored" style={{ left: 20, top: 420, width: 250 }} />
      {art.pet && <Art svg={art.pet} style={{ left: 520, top: 640, width: 130 }} />}
      <Scroll className="result" style={{ left: 650, top: 150, width: 420, boxSizing: "border-box" }}>
        <Zh t="你 nǐ|会 huì|读 dú|书 shū|了 le|！" /><b>You read a whole book!</b>
        {paid > 0 && <div className="earned"><Coin /> +{paid} bonus Jin</div>}
        <p>It is yours to read again any time.</p>
        <div className="row"><button className="btn jade" onClick={onAgain}><Zh t="再 zài|读 dú" /><b>Read again</b></button><button className="btn" onClick={onShelf}><Zh t="书 shū" /><b>My books</b></button></div>
      </Scroll>
    </Stage>
  );
}

// onFinish saves a finished book and gives back the Jin it paid
export default function Books({ progress, look, speak, onFinish, onBack }) {
  const [tale, setTale] = useState(null), [page, setPage] = useState(0), [ask, setAsk] = useState(0), [paid, setPaid] = useState(null), [pinyin, setPinyin] = useState(false);
  const pick = (t) => { setTale(t); setPage(0); setAsk(0); setPaid(null); setPinyin(false); }, shut = () => setTale(null);
  if (!tale) return <Shelf progress={progress} onPick={pick} onBack={onBack} />;
  if (paid !== null) return <Done {...{ tale, paid, look }} onAgain={() => pick(tale)} onShelf={shut} />;
  // a character he has not learned yet always shows its pinyin
  const help = { look, tale, pinyin, onPinyin: () => setPinyin(!pinyin), shows: (c) => pinyin || !knows(progress, c), onBack: shut };
  if (page < tale.pages.length) return <Page key={page} at={page} speak={speak} onTurn={(n) => { play("tap"); setPage(n); }} {...help} />;
  const right = () => { if (ask + 1 < tale.asks.length) return setAsk(ask + 1); setPaid(onFinish(tale.id)); fanfare(); };
  return <Ask key={"ask" + ask} at={ask} onRight={right} onLook={() => setPage(0)} {...help} />;
}
