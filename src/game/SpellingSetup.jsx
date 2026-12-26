// In the parent dashboard: the words for the next spelling test, and how practice is going.
import { useState } from "react";
import { WORDS } from "../words.js";
import { WRITE, WRITE_LESSONS } from "../write.js";
import { todayStr, addDays } from "../dates.js";
import { LONGEST, MOST_WORDS, meaningOf, readyOf, spellingOn, wordsIn } from "./spelling.js";
import { plain } from "./quiz.js";
import { strokesFor } from "./Write.jsx";

const nextFriday = () => { const today = todayStr(), gap = (5 - new Date(today + "T00:00:00").getDay() + 7) % 7; return addDays(today, gap || 7); };
const onList = new Set([...WRITE.P1, ...WRITE.P2].map((w) => w.hanzi));

export default function SpellingSetup({ progress, he, He, his, onSave }) {
  const today = todayStr(), now = spellingOn(progress, today);
  const [typed, setTyped] = useState(() => now?.words.map((w) => w.zh).join(" ") || ""), [day, setDay] = useState(() => now?.day || nextFriday());
  const [words, setWords] = useState(now?.words || null); // looked up, ready to save
  const [says, setSays] = useState(""), [saved, setSaved] = useState(!!now), [busy, setBusy] = useState(false);
  const change = (text) => { setTyped(text); setWords(null); setSaved(false); setSays(""); };

  async function check() {
    const list = wordsIn(typed), long = list.filter((zh) => [...zh].length > LONGEST);
    if (!list.length) return setSays("Type at least one Chinese word.");
    if (long.length) return setSays(`Put a space between the words. Too long: ${long.join(", ")}`);
    if (list.length > MOST_WORDS) return setSays(`That is ${list.length} words. The most is ${MOST_WORDS}.`);
    setBusy(true);
    try {
      const chars = [...new Set(list.join(""))], found = await Promise.all(chars.map(strokesFor)), none = chars.filter((_, i) => !found[i]);
      if (none.length) return setSays(`We have no strokes for ${none.join(", ")}. Please take ${none.length > 1 ? "those" : "that one"} out.`);
      const { pinyin } = await import("pinyin-pro"), kept = Object.fromEntries((progress.spelling?.words || []).map((w) => [w.zh, w]));
      setWords(list.map((zh) => kept[zh] || { zh, pinyin: ([...zh].length === 1 && WORDS.find((w) => w.hanzi === zh)?.pinyin) || pinyin(zh), en: plain(meaningOf(zh)) }));
      setSays("");
    } catch (e) { setSays("This needs the internet. Please try again."); } finally { setBusy(false); }
  }
  const edit = (i, field, value) => { setSaved(false); setWords(words.map((w, k) => (k === i ? { ...w, [field]: value } : w))); };
  const off = words ? [...new Set(words.map((w) => w.zh).join(""))].filter((c) => !onList.has(c)) : [];
  const days = now ? (progress.history || []).filter((h) => h.date >= now.from && h.spelt).length : 0, shaky = now?.words.filter((w) => readyOf(progress, w.zh) < 2) || [];
  return (
    <section className="spell-setup">
      <h2>Spelling test</h2>
      <p>Type the words from {his} school list, with a space between them. {He} practises them until the test.</p>
      <textarea lang="zh-CN" rows="2" aria-label="Words for the test" placeholder="朋友 汽车 杯子" value={typed} onChange={(e) => change(e.target.value)} />
      <div className="line">
        <label>Test day <input type="date" value={day} min={today} onChange={(e) => { setDay(e.target.value); setSaved(false); }} /></label>
        <label>Or add a whole lesson <select value="" onChange={(e) => change([typed.trim(), ...WRITE_LESSONS[e.target.value][1]].filter(Boolean).join(" "))}><option value="" disabled>Choose…</option>{WRITE_LESSONS.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
      </div>
      {words && <>
        <p>Please check the pinyin. A meaning is optional and shows as a clue.</p>
        <div className="chips">{words.map((w, i) => <div key={w.zh}><span lang="zh-CN">{w.zh}</span><input aria-label={`Pinyin of ${w.zh}`} value={w.pinyin} onChange={(e) => edit(i, "pinyin", e.target.value)} /><input aria-label={`Meaning of ${w.zh}`} placeholder="Meaning" value={w.en} onChange={(e) => edit(i, "en", e.target.value)} /></div>)}</div>
        <p className="told">{off.length ? <>Not on the school's writing list: <span lang="zh-CN">{off.join(" ")}</span>. {He} can still practise {off.length > 1 ? "them" : "it"}. Please check there is no typing slip.</> : "All of these characters are on the school's writing list."}</p>
      </>}
      <p role="status">{says || (saved ? "Saved. The pencil button is on the map." : "")}</p>
      <div className="line end">
        {now && <button onClick={() => { onSave(null); change(""); }}>Clear</button>}
        {!words ? <button className="pick" aria-pressed="true" disabled={busy || !typed.trim()} onClick={check}>{busy ? "Checking…" : "Check the words"}</button>
          : !saved && <button className="pick" aria-pressed="true" disabled={!day || day < today} onClick={() => { onSave({ from: now?.from || today, day, words: words.map((w) => ({ ...w, pinyin: w.pinyin.trim(), en: w.en.trim() })) }); setSaved(true); }}>Save the list</button>}
      </div>
      {now && <><h3>How {he} is doing</h3><p>Practised on {days} day{days === 1 ? "" : "s"}. Ready: {now.words.length - shaky.length} of {now.words.length} words.{shaky.length > 0 && days > 0 && <> Still shaky: <span lang="zh-CN">{shaky.map((w) => w.zh).join("、")}</span>.</>} A word is ready once {he} has written it from memory on two days.</p></>}
    </section>
  );
}
