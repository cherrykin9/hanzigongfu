// A story scene (cover, then one picture a line, read aloud) and the storybook where he can see them again.
import { useEffect, useMemo, useState } from "react";
import { storyPicture } from "../art/story.js";
import { dojoScene } from "../art/scenes.js";
import { PETS, petOf } from "../art/pets.js";
import { play } from "./sound.js";
import { BOOK_DAY, STORY, kingWords, placeOf, righted, sceneOpen, teaches } from "./story.js";
import { DEMONS, nameOf } from "./boss.js";
import Teach from "./Teach.jsx";
import Telling from "./Telling.jsx";
import { ORDER, heard } from "./telling.js";
import { STORIES } from "../told.js";
import { picture } from "../art/told.js";
import { VILLAGERS } from "./quests.js";
import { CHAPTERS } from "./areas.js";
import { useNumberKeys } from "./Question.jsx";
import { Zh, Art, Stage, Back, Dots, Grid, Listen, Lock, Speaker, plainZh } from "./ui.jsx";

// Tap one to hear its name, then "This one!", as he keeps it.
function PickPet({ speak, onPick }) {
  const [id, setId] = useState(null);
  const art = useMemo(() => PETS.map((p) => [p.draw("idle"), p.draw("happy")]), []);
  useEffect(() => speak("你喜欢哪一只？"), []);
  return (
    <div className="case pick-pet" style={{ left: 130, top: 24, width: 920 }}>
      <Zh t="你 nǐ|喜 xǐ|欢 huan|哪 nǎ|一 yì|只 zhī|？" /><b>Who do you want to be friends with?</b>
      <div>{PETS.map((p, i) => <button key={p.id} aria-pressed={p.id === id} onClick={() => { play("jump"); speak(plainZh(p.zh)); setId(p.id); }}><Art svg={art[i][+(p.id === id)]} /><Zh t={p.zh} /><b>{p.en}</b></button>)}</div>
      <button className="btn" disabled={!id} onClick={() => onPick(id)}><Zh t="选 xuǎn|它 tā|！" /><b>This one!</b></button>
    </div>
  );
}

const spell = (king) => kingWords(king).map((w) => w.hanzi).join("");

// The boss's letter: tap the wrong character, choose the right one, see it written in. Nothing is lost by a miss; after two, the answer glows.
function FixLetter({ fix, speak, onDone }) {
  const [step, setStep] = useState("find"), [missed, setMissed] = useState([]);
  const say = () => speak(righted(fix)), done = step === "done", glows = missed.length > 1 ? " glows" : "";
  useEffect(say, []);
  const tap = (what, right, next) => {
    if (missed.includes(what)) return;
    if (!right) { play("wrong"); return setMissed([...missed, what]); }
    play(next === "done" ? "right" : "tap"); setMissed([]); setStep(next);
    if (next === "done") say();
  };
  const choose = (c) => step === "pick" && tap(c, c === fix.right, "done");
  useNumberKeys(fix.from, choose);
  const [zh, en] = { find: ["哪 nǎ|个 ge|字 zì|不 bú|对 duì|？", "Tap the wrong character"], pick: ["应 yīng|该 gāi|是 shì|哪 nǎ|个 ge|字 zì|？", "Which one should it be?"], done: ["写 xiě|对 duì|了 le|！", "Now it is right!"] }[step];
  const parts = fix.text.split("|").map((p) => p.split(" "));
  return (
    <div className="case fix">
      <div role="status"><Zh t={zh} /><b>{en}</b></div>
      <div className={"letter" + (parts.length > 5 ? " long" : "")}>
        {parts.map(([c, sound], i) => (!sound ? <span key={i}>{c}</span> : (
          <button key={i} disabled={step !== "find"} onClick={() => tap(i, i === fix.wrong, "pick")}
            className={i !== fix.wrong ? (step === "find" && missed.includes(i) ? "fine" : "") : done ? "good" : step === "pick" ? "bad" : glows.trim()}>
            <i>{sound}</i><u>{done && i === fix.wrong ? fix.right : c}</u>
          </button>
        )))}
      </div>
      <b className="means">{fix.en}</b>
      <div className="tiles3">
        <Listen onClick={say} />
        {step === "pick" && fix.from.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"tile3" + (missed.includes(c) ? " bad" : c === fix.right ? glows : "")} onClick={() => choose(c)}><Grid hanzi={c} size={104} /></button>)}
        {done && <button className="btn" onClick={onDone}><Zh t="下 xià|一 yí|个 gè" /><b>Next</b></button>}
      </div>
    </div>
  );
}

// king: progress.king, the name he gave the Demon King
export default function Story({ scene, look, king, speak, onPick, onDone, onParent }) {
  const [step, setStep] = useState(-1); // the cover: iPad only lets the voice start after a tap
  const art = useMemo(() => storyPicture(scene.at, Math.max(step, 0), look, spell(king)), [scene, step, look.pet?.id]);
  const [picking, setPicking] = useState(false), [fixing, setFixing] = useState(false); // or teaching
  const mustPick = scene.pick !== undefined && !look.pet, name = look.pet && petOf(look.pet);
  const [who, text, english] = scene.lines[step] || [], fill = (t, key) => t && t.replace("{pet}", name?.[key]);
  const line = fill(text, "zh"), en = fill(english, "en")?.replace(name?.en, (n) => n.toLowerCase());
  const last = step === scene.lines.length - 1, boss = nameOf(DEMONS[0], { king });
  useEffect(() => { if (line) speak(plainZh(line)); }, [line]);
  if (picking) return <Stage art={art} onParent={onParent}><PickPet speak={speak} onPick={(id) => { play("belt"); onPick(id); setPicking(false); setStep(scene.pick + 1); }} /></Stage>;
  if (fixing) return (
    <Stage art={art} onParent={onParent}>
      <div className="dim" />
      <button className="tab leave-story" onClick={onDone}><b>Skip</b></button>
      {scene.fix ? <FixLetter fix={scene.fix} speak={speak} onDone={() => { setFixing(false); setStep(1); }} /> : <Teach words={teaches(scene, king)} speak={speak} onDone={() => { setFixing(false); setStep(1); }} />}
    </Stage>
  );
  return (
    <Stage art={art} onParent={onParent}>
      <button className="tab leave-story" onClick={() => (mustPick ? setPicking(true) : onDone())}><b>Skip</b></button>
      {step < 0 ? (
        <div className="tell cover"><div className="line"><Zh t={scene.zh} /><b>{scene.en}</b></div><button className="btn big" onClick={() => setStep(0)}><Zh t="看 kàn|故 gù|事 shi" /><b>Start</b></button></div>
      ) : (
        <>
          <Dots done={step} total={scene.lines.length} />
          <div className="tell">
            {who && <div className="who-says"><Zh t={who[0].replace("{king}", boss.zh)} /><b>{who[1].replace("{king}", boss.en)}</b></div>}
            <button className="btn small jade" aria-label="Listen" onClick={() => speak(plainZh(line))}><Speaker /></button>
            <div className="line" role="status"><Zh t={line} /><b>{en}</b></div>
            <button className="btn" onClick={() => (last ? onDone() : mustPick && step === scene.pick ? setPicking(true) : (scene.fix || scene.teach) && !step ? setFixing(true) : setStep(step + 1))}><Zh t={last ? "好 hǎo|！" : "下 xià|一 yí|个 gè"} /><b>{last ? "Let's go!" : "Next"}</b></button>
          </div>
        </>
      )}
    </Stage>
  );
}

const BOOKS = [{ zh: "一 yī|年 nián|级 jí", en: "Primary 1", scenes: STORY.filter((s) => !s.fix && !s.teach) }, { ...CHAPTERS[2], scenes: STORY.filter((s) => s.fix) }, { ...CHAPTERS[3], scenes: STORY.filter((s) => s.teach) },
  { zh: "朋 péng|友 you", en: "Friends", scenes: ORDER.map((at) => ({ at, zh: STORIES[at].zh, en: STORIES[at].en, told: true })) }]; // told: by a friend in the village, one part a day; here once it is finished
export function Storybook({ progress, look, speak, onPick, onSeen, onBack }) {
  const [scene, setScene] = useState(null);
  const isNew = (s) => !s.told && !progress.story?.[s.at] && sceneOpen(s, progress), isOpen = (s) => s.told ? progress.admin || heard(progress, s.at) : sceneOpen(s, progress) || progress.story?.[s.at];
  // start on the book with one he has not seen, or else the furthest he has opened
  const [page, setPage] = useState(() => { const fresh = BOOKS.findIndex((b) => b.scenes.some(isNew)); return fresh >= 0 ? fresh : Math.max(0, BOOKS.findLastIndex((b) => b.scenes.some(isOpen))); });
  const room = useMemo(() => dojoScene({ lanterns: false }), []);
  const covers = useMemo(() => BOOKS[page].scenes.map((s) => s.told ? picture(STORIES[s.at].days[0].lines[1][2]) : storyPicture(s.at, 1, look, spell(progress.king)).replace('overflow="visible"', "")), [page]);
  if (scene?.told) return <Stage art={room}><div className="dim" /><Telling id={scene.at} progress={progress} speak={speak} onClose={() => setScene(null)} /></Stage>;
  if (scene) return <Story scene={scene} look={look} king={progress.king} speak={speak} onPick={onPick} onDone={() => { onSeen(scene.at); setScene(null); }} />;
  return (
    <Stage art={room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="故 gù|事 shi|书 shū" /><b>Storybook</b></div>
      <div className="pages" style={{ left: 330, top: 62 }}>
        {BOOKS.map((b, i) => <button key={b.en} className={"tab" + (i === page ? " on" : "")} aria-pressed={i === page} onClick={() => setPage(i)}><Zh t={b.zh} /><b>{b.en}</b>{i !== page && b.scenes.some(isNew) && <i className="bang" aria-label="A new story">!</i>}</button>)}
      </div>
      <div className={"case books" + (BOOKS[page].scenes.length > 6 ? " many" : "")} style={{ left: 60, top: 168, width: 1060 }}>
        {BOOKS[page].scenes.map((s, i) => (isOpen(s) ? (
          <button key={s.at} onClick={() => setScene(s)}><Art svg={covers[i]} />{isNew(s) && <i>New!</i>}<Zh t={s.zh} /><b>{s.en}</b></button>
        ) : (
          <div key={s.at}><span><Lock /></span><Zh t="？" /><b>{s.told ? `${VILLAGERS.find((v) => v.id === s.at).en} tells it in the village` : s.at === "win" ? "Beat the Demon King" : s.at === "book" ? `Comes on ${new Date(BOOK_DAY + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "long" })}` : `Open ${placeOf(s).en}`}</b></div>
        )))}
      </div>
    </Stage>
  );
}
