// In the parent dashboard: the next spelling test and how ready each word is, the lists from school, and a form for the parent's own words.
import { useState } from "react";
import { WORDS } from "../words.js";
import { WRITE, WRITE_LESSONS } from "../write.js";
import { todayStr, addDays } from "../dates.js";
import { LISTS } from "../lists.js";
import { LONGEST, MOST_WORDS, meaningOf, ownTest, readyOf, wordsIn } from "./spelling.js";
import { spellingNow } from "./parentnotes.js";
import { plain } from "./quiz.js";
import { strokesFor } from "./Write.jsx";

const nextFriday = () => { const today = todayStr(), gap = (5 - new Date(today + "T00:00:00").getDay() + 7) % 7; return addDays(today, gap || 7); };
const onList = new Set([...WRITE.P1, ...WRITE.P2].map((w) => w.hanzi));

const dayName = (day, opts) => new Date(day + "T00:00:00").toLocaleDateString("en-SG", opts).replace(",", "");

// now: the test being changed, or nothing for a new one
function Form({ progress, now, He, his, onSave, onCancel, onClear }) {
  const today = todayStr();
  const [typed, setTyped] = useState(() => now?.words.map((w) => w.zh).join(" ") || ""), [day, setDay] = useState(() => now?.day || nextFriday());
  const [words, setWords] = useState(now?.words || null); // looked up, ready to save
  const [says, setSays] = useState(""), [busy, setBusy] = useState(false);
  const change = (text) => { setTyped(text); setWords(null); setSays(""); };

  async function check() {
    const list = wordsIn(typed), long = list.filter((zh) => [...zh].length > LONGEST);
    if (!list.length) return setSays("Type at least one Chinese word.");
    if (long.length) return setSays(`Put a space between the words. Too long: ${long.join(", ")}`);
    if (list.length > MOST_WORDS) return setSays(`That is ${list.length} words. The most is ${MOST_WORDS}.`);
    setBusy(true);
    try {
      const chars = [...new Set(list.join(""))], found = await Promise.all(chars.map(strokesFor)), none = chars.filter((_, i) => !found[i]);
      if (none.length) return setSays(`We have no strokes for ${none.join(", ")}. Please take ${none.length > 1 ? "those" : "that one"} out.`);
      const { pinyin } = await import("pinyin-pro"), kept = Object.fromEntries([...(progress.spelling?.words || []), ...(now?.words || [])].map((w) => [w.zh, w]));
      setWords(list.map((zh) => kept[zh] || { zh, pinyin: ([...zh].length === 1 && WORDS.find((w) => w.hanzi === zh)?.pinyin) || pinyin(zh), en: plain(meaningOf(zh)) }));
      setSays("");
    } catch (e) { setSays("This needs the internet. Please try again."); } finally { setBusy(false); }
  }
  const edit = (i, field, value) => setWords(words.map((w, k) => (k === i ? { ...w, [field]: value } : w)));
  const off = words ? [...new Set(words.map((w) => w.zh).join(""))].filter((c) => !onList.has(c)) : [];
  return (
    <section className="spell-setup">
      <h2>{now ? "Change the test" : "Add your own test"}</h2>
      <p>Type or paste the words from {his} school list, with a space between them. {He} practises them until the test.</p>
      <textarea lang="zh-CN" rows="2" aria-label="Words for the test" placeholder="朋友 汽车 杯子" value={typed} onChange={(e) => change(e.target.value)} />
      <div className="line">
        <label>Test day <input type="date" value={day} min={today} onChange={(e) => setDay(e.target.value)} /></label>
        <label>Or add a whole lesson <select value="" onChange={(e) => change([typed.trim(), ...WRITE_LESSONS[e.target.value][1]].filter(Boolean).join(" "))}><option value="" disabled>Choose…</option>{WRITE_LESSONS.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
      </div>
      {words && <>
        <p>Please check the pinyin. A meaning is optional and shows as a clue.</p>
        <div className="chips">{words.map((w, i) => <div key={w.zh}><span lang="zh-CN">{w.zh}</span><input aria-label={`Pinyin of ${w.zh}`} value={w.pinyin} onChange={(e) => edit(i, "pinyin", e.target.value)} /><input aria-label={`Meaning of ${w.zh}`} placeholder="Meaning" value={w.en} onChange={(e) => edit(i, "en", e.target.value)} /></div>)}</div>
        <p className="told">{off.length ? <>Not on the school's writing list: <span lang="zh-CN">{off.join(" ")}</span>. {He} can still practise {off.length > 1 ? "them" : "it"}. Please check there is no typing slip.</> : "All of these characters are on the school's writing list."}</p>
      </>}
      <p role="status">{says}</p>
      <div className="line end">
        {onClear && <button className="red" onClick={onClear}>Remove this test</button>}
        {onCancel && <button onClick={onCancel}>Cancel</button>}
        {!words ? <button className="pick" aria-pressed="true" disabled={busy || !typed.trim()} onClick={check}>{busy ? "Checking…" : "Check the words"}</button>
          : <button className="pick" aria-pressed="true" disabled={!day || day < today} onClick={() => onSave({ from: now?.from || today, day, words: words.map((w) => ({ ...w, pinyin: w.pinyin.trim(), en: w.en.trim() })) })}>Save the list</button>}
      </div>
    </section>
  );
}

export default function SpellingSetup({ progress, he, He, his, onSave }) {
  const today = todayStr(), now = spellingNow(progress, today), own = ownTest(progress, today), coming = progress.sibling ? [] : LISTS.filter((l) => l.day >= today);
  const [doing, setDoing] = useState(null), [saved, setSaved] = useState(false); // doing: "change" or "new"
  const save = (test) => { onSave(test); setSaved(!!test); setDoing(null); };
  if (doing || !now) return <Form key={doing} {...{ progress, He, his }} now={doing === "change" ? now : null} onSave={save} onCancel={now && (() => setDoing(null))} onClear={doing === "change" && own && (() => save(null))} />;
  const start = (what) => { setSaved(false); setDoing(what); };
  return <>
    <section className="spell-setup">
      <h2>Next test: {dayName(now.day, { weekday: "long", day: "numeric", month: "long" })}</h2>
      <p>Practised on {now.days} day{now.days === 1 ? "" : "s"}. {now.words.length - now.shaky.length} of {now.words.length} words ready. A word is ready once {he} has written it from memory on two days.</p>
      <div className="ready">{now.words.map((w) => { const n = readyOf(progress, w.zh, now); return <div key={w.zh} className={n > 1 ? "ok" : ""}><b lang="zh-CN">{w.zh}</b><small>{w.pinyin}</small><em>{["Not yet", "Once so far", "✓ Ready"][n]}</em></div>; })}</div>
      <p role="status">{saved && "Saved. The pencil button is on the map."}</p>
      <div className="line end"><button onClick={() => start("change")}>Change the words or the day</button></div>
    </section>
    {coming.length > 0 && <section className="spell-setup">
      <h2>School lists</h2><p>From the photos of the school list. The next test starts by itself when the one before is over.</p>
      {coming.map((l, i) => <div key={l.day} className="row-of school"><strong>{dayName(l.day, { weekday: "short", day: "numeric", month: "short" })}</strong><span lang="zh-CN">{l.words.map(([zh]) => zh).join(" ")}</span><em>{own ? !i && "After this test" : ["Now", "Next"][i]}</em></div>)}
    </section>}
    <section className="plain"><div className="set"><div><strong>Add your own test</strong><p>Type or paste words, or take a whole lesson from the book. It takes the place of the test above until it is over.</p></div><button className="go" onClick={() => start("new")}>Add a test</button></div></section>
  </>;
}
