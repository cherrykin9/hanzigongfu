import { useMemo, useRef, useState } from "react";
import "@fontsource/andika/400.css";
import { WORDS, sayOf } from "../words.js";
import { todayStr, addDays } from "../dates.js";
import { beltArt } from "../art/scenes.js";
import { SHOP, MASTERED, beltOf, masteredCount, trickyWords, medalCount } from "./rules.js";
import { hero } from "../art/chars.js";
import { FIRST, MOST, cleanName, lookOf, wordsFor } from "../players.js";
import { WRITE } from "../write.js";
import { LANTERNS, demonOn, nameOf, visitOn } from "./boss.js";
import SpellingSetup from "./SpellingSetup.jsx";
import { summaryOf, tipsOf } from "./parentnotes.js";
import { Art } from "./ui.jsx";
import { Certificate } from "./Gates.jsx";
import { LESSONS, allGates, checkUp } from "./gates.js";
import { soundSettings, setSound } from "./sound.js";

const UNITS = [...new Set(WORDS.map((w) => w.unit))];
const P2_UNITS = UNITS.filter((u) => u.startsWith("P2 ")), P1_UNITS = UNITS.filter((u) => !P2_UNITS.includes(u));
const BOOKS = [["Book 1A", P1_UNITS.slice(0, 10)], ["Book 1B", P1_UNITS.slice(10)], ["Book 2A", P2_UNITS.slice(0, 10)], ["Book 2B", P2_UNITS.slice(10)]];
const shortDay = (date) => new Date(date + "T00:00:00").toLocaleDateString("en-SG", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
const TABS = [["week", "This week"], ["spelling", "Spelling"], ["lessons", "Lessons"], ["settings", "Settings"]];
const Track = ({ parts, says }) => <span className="track" role="img" title={says} aria-label={says}>{parts.map(([c, n]) => n > 0 && <i key={c} className={c} style={{ flex: n }} />)}</span>;

function Calendar({ days, today, streak, he }) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const first = new Date(month + "-01T00:00:00");
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const earliest = [...days].sort()[0]?.slice(0, 7) || month;
  const move = (n) => setMonth(addDays(month + (n < 0 ? "-01" : `-${count}`), n).slice(0, 7));
  return (
    <section>
      <h2>{first.toLocaleDateString("en-SG", { month: "long", year: "numeric" })}
        <span className="nav"><button aria-label="Previous month" disabled={month <= earliest} onClick={() => move(-1)}>‹</button><button aria-label="Next month" disabled={month >= today.slice(0, 7)} onClick={() => move(1)}>›</button></span>
      </h2>
      <p>{streak}-day streak. Filled days are days {he} went to class.</p>
      <div className="cal">
        {[..."MTWTFSS"].map((d, i) => <small key={i}>{d}</small>)}
        {Array.from({ length: (first.getDay() + 6) % 7 }, (_, i) => <i key={i} />)}
        {Array.from({ length: count }, (_, i) => {
          const date = `${month}-${String(i + 1).padStart(2, "0")}`, did = days.has(date);
          return <span key={date} aria-label={did ? `${i + 1}, class done` : undefined} className={(did ? "did" : date > today ? "future" : "") + (date === today ? " today" : "")}>{i + 1}</span>;
        })}
      </div>
    </section>
  );
}

// After a reset that cannot be undone: the parent fills in what he had.
function PutBack({ onPutBack, he }) {
  const [learned, setLearned] = useState(""), [chi, setChi] = useState(""), [items, setItems] = useState([]);
  const n = Number(learned), c = Number(chi), ok = (learned || chi || items.length) && Number.isInteger(n) && n >= 0 && n <= WORDS.length && Number.isInteger(c) && c >= 0 && c <= 50000;
  return (
    <section className="putback">
      <h2>Put back lost progress</h2>
      <p>Fill in what {he} had before the reset. It is added to what {he} has done since, and can be used once.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (ok) onPutBack({ learned: n, chi: c, items }); }}>
        <label>Characters {he} had learned<input inputMode="numeric" value={learned} placeholder="e.g. 80" onChange={(e) => setLearned(e.target.value.trim())} /></label>
        <label>Jin to add<input inputMode="numeric" value={chi} placeholder="e.g. 1000" onChange={(e) => setChi(e.target.value.trim())} /></label>
        <fieldset><legend>Things {he} had from the shop</legend>
          {SHOP.flatMap((s) => s.items.filter((i) => i.cost).map((i) => [`${s.slot}:${i.id}`, i.en])).map(([key, name]) => (
            <label key={key} className="had"><input type="checkbox" checked={items.includes(key)} onChange={() => setItems(items.includes(key) ? items.filter((k) => k !== key) : [...items, key])} />{name}</label>
          ))}
        </fieldset>
        <p>Characters come back in lesson order with one dot each, and their reviews are spread over the coming days.</p>
        <button disabled={!ok}>Put it back</button>
      </form>
    </section>
  );
}

// Everyone under this Family Code: whose progress shows, and adding, renaming or removing a player.
function Kids({ players, gone, player, onShow, onAddPlayer, onPlayer }) {
  const [doing, setDoing] = useState(null); // "add", "rename" or "remove"
  const [name, setName] = useState(""), [firstName, setFirstName] = useState(""), [newFrom, setNewFrom] = useState("P1");
  const now = players.find((p) => p.id === player), others = players.filter((p) => p.id !== FIRST), unnamed = !players[0].name;
  const art = useMemo(() => players.map((p) => hero({ ...(p.progress && { ...lookOf(p.progress), belt: beltOf(p.progress).color }) })), [players.map((p) => p.progress?.saveId).join()]);
  const start = (what) => { setName(what === "rename" ? now.name || "" : ""); setDoing(what); };
  const field = (label, value, set) => <label>{label}<input autoComplete="off" maxLength={12} value={value} onChange={(e) => set(e.target.value)} /></label>;
  const cancel = <button type="button" onClick={() => setDoing(null)}>Cancel</button>;
  const last = (p) => p.progress?.lastActiveDate;
  return (
    <section><h2>Players</h2>
      <p>{players.length > 1 ? "One Family Code for everyone. Each player has their own characters, Jin, belt, pet and story." : "Add a brother, sister or friend. Everyone uses the same Family Code, and each has their own game."}</p>
      {players.length > 1 && <div className="kids">{players.map((p, i) => (
        <div key={p.id} className={"kid" + (p.id === player ? " on" : "")}><Art svg={art[i]} /><div><strong>{p.name || "Player 1"}</strong><p>{p.progress ? `${masteredCount(p.progress)} mastered. ${last(p) ? `Last class ${last(p) === todayStr() ? "today" : shortDay(last(p))}` : "No class yet"}` : "Getting their progress…"}</p></div>
          {p.id === player ? <em>Showing now</em> : <button onClick={() => onShow(p.id)}>Show</button>}</div>
      ))}</div>}
      {doing === "add" ? (
        <form className="naming" onSubmit={(e) => { e.preventDefault(); if (cleanName(name) && (!unnamed || cleanName(firstName))) onAddPlayer({ name, firstName, newFrom }); }}>
          {unnamed && field("Name of the player who is already here", firstName, setFirstName)}{field("Name of the new player", name, setName)}
          <div><strong>New characters from</strong><div className="pair" style={{ justifyContent: "flex-start", marginTop: 4 }} role="group" aria-label="New characters from">{["P1", "P2"].map((l) => <button key={l} type="button" className="pick" aria-pressed={newFrom === l} onClick={() => setNewFrom(l)}>{l}</button>)}</div></div>
          <p>Next, the new player makes their own hero.</p>
          <div className="kid-acts">{cancel}<button className="pick" aria-pressed="true" disabled={!cleanName(name) || (unnamed && !cleanName(firstName))}>Add player</button></div>
        </form>
      ) : doing === "rename" ? (
        <form className="naming" onSubmit={(e) => { e.preventDefault(); if (cleanName(name)) { onPlayer(player, { name: cleanName(name) }); setDoing(null); } }}>{field("New name", name, setName)}<div className="kid-acts">{cancel}<button disabled={!cleanName(name)}>Save</button></div></form>
      ) : doing === "remove" ? (
        <div className="naming"><p>Hides {now.name} from the game. Nothing is erased, and you can bring {now.name} back here.</p><div className="kid-acts">{cancel}<button className="red" onClick={() => { setDoing(null); onPlayer(player, { gone: true }); }}>Yes, remove {now.name}</button></div></div>
      ) : (
        <div className="kid-acts">
          {gone.map((p) => <button key={p.id} disabled={players.length >= MOST} onClick={() => onPlayer(p.id, { gone: false })}>Bring back {p.name}</button>)}
          {others.length > 0 && <button onClick={() => start("rename")}>Rename {now.name}</button>}
          {player !== FIRST && <button className="red" onClick={() => start("remove")}>Remove {now.name}</button>}
          {players.length < MOST && <button className="pick" aria-pressed="true" onClick={() => start("add")}>Add a player</button>}
        </div>
      )}
    </section>
  );
}

// One player can be the admin, who has everything in order to check the game. A sum too hard for a child guards it.
const newSum = () => [0, 0].map(() => 12 + Math.floor(Math.random() * 8));
function Admin({ progress, players, player, onAdmin }) {
  const [sum, setSum] = useState(null), [typed, setTyped] = useState(""), [wrong, setWrong] = useState(false);
  const nameOf = (p) => p?.name || "Player 1", me = nameOf(players?.find((p) => p.id === player)), other = players?.find((p) => p.id !== player && p.progress?.admin);
  const ask = () => { setSum(newSum()); setTyped(""); };
  function check(e) {
    e.preventDefault();
    if (Number(typed) === sum[0] * sum[1]) { setSum(null); setWrong(false); return onAdmin(true); }
    setWrong(true);
    ask();
  }
  return (
    <section><h2>Admin player</h2>
      <div className="set"><div><strong>{progress.admin ? `${me} is the admin` : other ? `${nameOf(other)} is the admin` : "No admin"}</strong>
        <p>For checking the game: owns everything in the shops, can go to every place and can fight any demon on any day. Only one player can be the admin. Turned off, {progress.admin || !other ? me : nameOf(other)} has only what was really earned.</p></div>
        {progress.admin ? <button onClick={() => onAdmin(false)}>Turn off</button> : !sum && <button style={{ flexShrink: 0 }} onClick={ask}>Make {me} the admin</button>}</div>
      {sum && !progress.admin && (
        <form className="naming" onSubmit={check}>
          <label>{sum[0]} × {sum[1]} = ?<input key={sum.join()} autoFocus autoComplete="off" inputMode="numeric" maxLength={4} value={typed} onChange={(e) => { setTyped(e.target.value); setWrong(false); }} /></label>
          <p role="alert">{wrong ? "Not quite. Here is a new one." : other ? `${nameOf(other)} will stop being the admin.` : "Work this out first."}</p>
          <div className="kid-acts"><button type="button" onClick={() => { setSum(null); setWrong(false); }}>Cancel</button><button className="pick" aria-pressed="true" disabled={!typed.trim()}>Make {me} the admin</button></div>
        </form>
      )}
    </section>
  );
}

// The characters missed most; one opens to be heard and read in a sentence.
function Tricky({ progress, name, speak, open, setOpen, box }) {
  const tricky = trickyWords(progress).slice(0, 6);
  return (
    <section ref={box} tabIndex={-1}>
      <h2>Tricky characters{name && ` for ${name}`}</h2>
      <p>{tricky.length ? "Missed most often lately. Tap one to practise it together." : "None yet. Characters missed twice or more, in class or in fights, will show here."}</p>
      <ul>{tricky.map(({ word, asked, missed }) => (
        <li key={word.id}>
          <button className="tricky" aria-expanded={open === word.id} onClick={() => setOpen(open === word.id ? null : word.id)}>
            <span className="zh" lang="zh-CN">{word.hanzi}</span><span><strong>{word.pinyin}</strong>{word.meaning}</span><span className="miss">{progress.jar?.[word.id]?.due ? "Caught, in the jar" : `Missed ${missed} of ${asked}`}</span>
          </button>
          {open === word.id && <div className="in-use"><b lang="zh-CN">{word.example}</b><p>{word.exampleMeaning}</p><div className="pair"><button onClick={() => speak(sayOf(word))}>Hear the character</button><button onClick={() => speak(word.example)}>Hear the sentence</button></div></div>}
        </li>
      ))}</ul>
    </section>
  );
}

// what the gates of the P1 check-up found (gates.js)
function CheckUp({ progress, he, onCertificate }) {
  const { rows, shaky } = checkUp(progress), half = Math.ceil(rows.length / 2);
  const row = ({ lesson, asked, knows }) => <div key={lesson} className="gate-row"><span>{lesson}</span><Track parts={[["m", knows], ["x", asked - knows]]} says={`Knew ${knows} of ${asked}`} /><span className="num">{knows} of {asked}</span></div>;
  return (
    <section>
      <h2>P1 check-up</h2>
      <p>{rows.length ? `${rows.length} of ${LESSONS.length} gates done.` : "Not started yet."} One gate a day, from My words. Each asks every character {he} has met in that lesson, once.</p>
      {rows.length > 0 && <div className="cols"><div>{rows.slice(0, half).map(row)}</div><div>{rows.slice(half).map(row)}</div></div>}
      {shaky.length > 0 && <><h3>Shaky: {shaky.length} {shaky.length === 1 ? "character" : "characters"}</h3><div className="shaky" lang="zh-CN">{shaky.map((w) => <span key={w.id}>{w.hanzi}</span>)}</div><p>These come back in class. Each leaves this list once {he} gets it right.</p></>}
      {allGates(progress) && <button className="go" onClick={onCertificate}>See and print the certificate</button>}
    </section>
  );
}

export default function Parents({ progress, look, speak, familyCode, saveStatus, streak, players, gone, player, onShow, onAddPlayer, onPlayer, onAdmin, onBack, onAbout, onChangeFamilyCode, onUpdate, onReset, onUndoReset, onPutBack }) {
  const [cert, setCert] = useState(false), [tab, setTab] = useState("week"), [open, setOpen] = useState(null), trickyBox = useRef(null); // open: the tricky character being practised
  const [code, setCode] = useState(null), [shown, setShown] = useState(false); // code: text while editing
  const [music, setMusic] = useState(soundSettings().music);
  const [resetting, setResetting] = useState(false);
  const { he, He, his, His } = wordsFor(progress), several = players?.length > 1, name = players?.find((p) => p.id === player)?.name;
  const today = todayStr(), history = progress.history || [], words = progress.words || {};
  const days = useMemo(() => new Set(history.filter((h) => h.reviewed + h.learned > 0).map((h) => h.date)), [history]);
  const learned = Object.keys(words).length, mastered = masteredCount(progress), belt = beltOf(progress);
  const boss = visitOn(today, progress), fight = progress.boss;
  const units = progress.enabledUnits ?? UNITS;

  function toggle(unit) {
    const next = UNITS.filter((u) => (u === unit) !== units.includes(u));
    onUpdate({ enabledUnits: next.length === UNITS.length ? null : next });
  }
  // a level with nothing ticked gets all its lessons, or the switch would do nothing
  function takeNewFrom(level) {
    const its = level === "P2" ? P2_UNITS : P1_UNITS, add = units.length > 0 && !units.some((u) => its.includes(u));
    const next = UNITS.filter((u) => units.includes(u) || (add && its.includes(u)));
    onUpdate({ newFrom: level, ...(add && { enabledUnits: next.length === UNITS.length ? null : next }) });
  }
  const newFrom = progress.newFrom || "P1";
  const count = (units) => { const list = WORDS.filter((w) => units.includes(w.unit)); return { all: list.length, l: list.filter((w) => words[w.id]).length, m: list.filter((w) => words[w.id]?.level >= MASTERED).length }; };
  const trackOf = ({ all, l, m }) => <Track parts={[["m", m], ["l", l - m], ["n", all - l]]} says={`${m} mastered, ${l - m} learning, ${all - l} not started`} />;
  const books = BOOKS.map(([name, list]) => ({ name, list, n: count(list) })), order = newFrom === "P2" ? [...books.slice(2), ...books.slice(0, 2)] : books, onNow = order.find((b) => b.n.l < b.n.all) || order[0];
  const lesson = (unit) => {
    const n = count([unit]);
    return (
      <label key={unit} className="les">
        <input type="checkbox" aria-label={unit} checked={units.includes(unit)} onChange={() => toggle(unit)} /><span>{unit.replace("P2 ", "")}</span>
        {trackOf(n)}
        <span className="num">{n.l} of {n.all}</span>
      </label>
    );
  };

  const tips = tipsOf(progress, today, saveStatus?.state === "device");
  const help = (id) => {
    if (id === "p2") return takeNewFrom("P2");
    if (id !== "tricky") return setTab(id);
    setOpen(trickyWords(progress)[0].word.id);
    trickyBox.current.focus({ preventScroll: true });
    trickyBox.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  if (cert) return <Certificate {...{ progress, today, name, look }} onBack={() => setCert(false)} />;
  return (
    <div className="pd-page"><main className="pd">
      <header><button onClick={onBack}>‹ Back</button><h1>For parents</h1>
        {several && <div className="pair" role="group" aria-label="Whose progress">{players.map((p) => <button key={p.id} className="pick" aria-pressed={p.id === player} onClick={() => p.id !== player && onShow(p.id)}>{p.name || "Player 1"}</button>)}</div>}
      </header>
      <nav className="pd-tabs" aria-label="Pages for parents">{TABS.map(([id, label]) => <button key={id} aria-current={id === tab ? "page" : undefined} onClick={() => setTab(id)}>{label}</button>)}</nav>

      {tab === "week" && <>
        <section className="pd-sum"><p>{summaryOf(progress, today, several && name)}</p></section>
        <section><h2>How you can help</h2>
          {tips.length ? tips.map((t) => <div key={t.id} className="set"><div><strong>{t.title}</strong><p>{t.text}</p></div>{t.button && <button className="go" onClick={() => help(t.id)}>{t.button}</button>}</div>) : <p>Nothing needs you right now.</p>}
        </section>
        <div className="two">
          <Tricky {...{ progress, speak, open, setOpen }} name={several && name} box={trickyBox} />
          <Calendar he={he} days={days} today={today} streak={streak} />
        </div>
        <div className="two">
          <section className="belt"><Art svg={beltArt(belt.color)} /><div><h2>{belt.name} belt</h2><p>{mastered} mastered. {belt.next ? `${belt.next.name} belt at ${belt.next.at}.` : "That is the top belt!"}</p></div></section>
          <section><h2>Dark City</h2><p>{nameOf(demonOn(boss.start), progress).en} {boss.here ? `is here until ${shortDay(boss.end)}` : `comes ${shortDay(boss.start)} to ${shortDay(boss.end)}`}. {boss.lanterns} of {LANTERNS} lanterns lit by days in class. Medals won: {medalCount(progress)}.
            {fight && ` Last fight: ${fight.won ? (fight.tries === 1 ? "won on the first try" : `won after ${fight.tries} tries`) : `${fight.left.length} of ${fight.total} characters left to beat`}.`}</p></section>
        </div>
      </>}

      {tab === "spelling" && <SpellingSetup key={player} {...{ progress, he, He, his }} onSave={(spelling) => onUpdate({ spelling })} />}

      {tab === "lessons" && <>
        <section className="plain">
        <div className="set">
          <div><strong>New characters from</strong><p>{newFrom === "P2" ? "New characters in class come from P2. Reviews of the P1 characters already met carry on." : "New characters in class come from P1. P2 starts once they have all been met, if P2 lessons are ticked."}</p></div>
          <div className="pair" role="group" aria-label="New characters from">{["P1", "P2"].map((l) => <button key={l} className="pick" aria-pressed={newFrom === l} onClick={() => takeNewFrom(l)}>{l}</button>)}</div>
        </div>
        </section>
        <section>
          <h2>Progress by lesson</h2>
          <p>Untick a lesson to leave it out of class, reviews too. Before a school test, keep only the lessons being tested.</p>
        <div className="bar2">
          <div className="key"><span><i className="m" />Mastered ({mastered})</span><span><i className="l" />Learning ({learned - mastered})</span><span><i className="n" />Not started ({WORDS.length - learned})</span></div>
          <div><button onClick={() => onUpdate({ enabledUnits: null })}>Tick all</button><button onClick={() => onUpdate({ enabledUnits: [] })}>Untick all</button></div>
        </div>
          {!units.length && <p role="status"><strong>Nothing is ticked, so class uses every lesson for now.</strong></p>}
          {books.map(({ name, list, n }) => { const half = Math.ceil(list.length / 2); return (
            <details key={name} open={name === onNow.name}><summary><h3>{name}</h3>{trackOf(n)}<span className="num">{n.l} of {n.all}</span></summary>
              <div className="cols"><div>{list.slice(0, half).map(lesson)}</div><div>{list.slice(half).map(lesson)}</div></div></details>
          ); })}
        </section>
        <CheckUp progress={progress} he={he} onCertificate={() => setCert(true)} />
        <section>
          <h2>Writing</h2>
          <p>Characters MOE asks pupils to write, not only read. {He} practises two in each class, and more in My words. One counts once {he} has written it from memory.</p>
          {["P1", "P2"].map((l) => { const all = WRITE[l].length, n = WRITE[l].filter((w) => progress.written?.[w.id]).length; return <div key={l} className="row-of"><h3>{l}</h3><Track parts={[["m", n], ["n", all - n]]} says={`${n} of ${all} ${l} characters written from memory`} /><span className="num">{n} of {all}</span></div>; })}
        </section>
      </>}

      {tab === "settings" && <>
      {onUndoReset ? <section><h2>Undo the reset</h2><div className="set"><p>Brings back everything from before the reset. Anything {he} has done since then is replaced.</p><button onClick={onUndoReset}>Undo the reset</button></div></section>
        : progress.resetAt && !progress.putBack && <PutBack he={he} onPutBack={onPutBack} />}
        {saveStatus && <section className="plain">
          <div className="set"><div role="status"><strong>{{ online: `Saved online, ${new Date(saveStatus.at).toLocaleTimeString("en-SG", { hour: "numeric", minute: "2-digit" })}`, saving: "Saving online…", device: "Not saved online yet" }[saveStatus.state]}</strong>
            <p>{saveStatus.state === "device" ? `${His} progress is safe on this device, and the app keeps trying. Reason: ${/^the online/.test(saveStatus.why) ? saveStatus.why : "no connection"}.` : "Other devices with the same Family Code see it when the app is opened there."}</p></div></div>
        </section>}
      {players && <Kids {...{ players, gone, player, onShow, onAddPlayer, onPlayer }} />}
      <Admin key={player} {...{ progress, players, player, onAdmin }} />
        <section><h2>This device</h2>
        <div className="set"><div><strong>Music</strong><p>The speaker button on the map turns off all sounds, but never the voice.</p></div>
          <div className="pair" role="group" aria-label="Music">{[["On", true], ["Off", false]].map(([name, on]) => <button key={name} className="pick" aria-pressed={music === on} onClick={() => { setSound({ music: on }); setMusic(on); }}>{name}</button>)}</div></div>
        {familyCode && (
          <div className="set">
            <div><strong>Family Code: {shown ? familyCode : "••••••"}</strong><p>{code === null ? "Enter this code on your phone to see the same progress." : "This device will switch to the code you type. A code that is already in use syncs with it; a new one starts fresh."}</p></div>
            {code === null ? <div className="pair"><button onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</button><button onClick={() => setCode("")}>Change code</button></div> : (
              <form onSubmit={(e) => { e.preventDefault(); if (code.trim().length >= 4) onChangeFamilyCode(code.trim()); }}>
                <input aria-label="New Family Code" autoFocus value={code} maxLength={8} placeholder="e.g. K7P2XQ" onChange={(e) => setCode(e.target.value.toUpperCase())} />
                <button disabled={code.trim().length < 4}>Save</button><button type="button" onClick={() => setCode(null)}>Cancel</button>
              </form>
            )}
          </div>
        )}
        </section>
        <section className="plain"><div className="set"><div><strong>Wushu warm-up</strong><p>Three stances before the first class of the day, about a minute. {He} can always skip it.</p></div>
          <div className="pair" style={{ flexShrink: 0 }} role="group" aria-label="Wushu warm-up">{[["On", false], ["Off", true]].map(([name, off]) => <button key={name} className="pick" aria-pressed={!!progress.noWarmup === off} onClick={() => onUpdate({ noWarmup: off })}>{name}</button>)}</div></div></section>
        <section className="plain"><div className="set"><div><strong>About the game</strong><p>The page new families see. Show it to a friend, or send them the link to the game.</p></div><button onClick={onAbout}>Open</button></div></section>
        <section className="plain">
        <div className="set">
          <div><strong>{resetting ? "Erase everything?" : "Reset all progress"}</strong><p>Erases {several ? `all of ${name}'s characters, belts, items` : "every character, belt, item"} and Jin, on every device. It can be undone here, on this device only.</p></div>
          {resetting ? <div className="pair"><button onClick={() => setResetting(false)}>Cancel</button><button className="red" onClick={() => { onReset(); setResetting(false); }}>Yes, erase it</button></div> : <button className="red" onClick={() => setResetting(true)}>Reset</button>}
        </div>
        </section>
      </>}
    </main></div>
  );
}
