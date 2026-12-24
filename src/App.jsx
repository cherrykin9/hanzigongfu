import { useState, useEffect, useRef, lazy, Suspense } from "react";

import { todayStr, addDays } from "./dates.js";
import { shuffle } from "./game/quiz.js";
import { MASTERED, PAUSE_ABOVE, beltOf, buy, wear, chiLeft, payChi, dueWords, newWords, logAnswers, defaultProgress, loadSave, toWrite, markWritten, WRITE_CHI } from "./game/rules.js";
import MapHome from "./game/MapHome.jsx";
import Boss from "./game/Boss.jsx";
import Medals from "./game/Medals.jsx";
import { createSaver } from "./save.js";
import { visitOn, saveFight } from "./game/boss.js";
import Words from "./game/Words.jsx";
import Shop from "./game/Shop.jsx";
import BeltUp from "./game/BeltUp.jsx";
import Belts from "./game/Belts.jsx";
import Parents from "./game/Parents.jsx";
import Loading from "./game/Loading.jsx";
import Write, { loadWriting } from "./game/Write.jsx";
import { FamilyCode, ParentGate } from "./game/Door.jsx";
import { Listening, Lightning, Match, FillGap } from "./game/MiniGames.jsx";
import { Review, NewWord, GameRoom, Summary } from "./game/ClassRoom.jsx";

// loaded on demand: the game engine is much larger than the rest of the app
const Adventure = lazy(() => import("./game/Adventure.jsx"));

// a class, in order; empty parts are skipped
const PARTS = [["review", (s) => s.review.length], ["new", (s) => s.fresh.length], ["write", (s) => s.write.length], ["game", (s) => s.gamePool.length >= 2]];
const INTERVALS = [0, 1, 2, 4, 7, 14];

function logHistory(existing, date, entry) {
  const history = [...(existing || [])];
  const idx = history.findIndex((h) => h.date === date);
  if (idx >= 0) {
    history[idx] = {
      date,
      reviewed: history[idx].reviewed + (entry.reviewed || 0),
      correct: history[idx].correct + (entry.correct || 0),
      learned: history[idx].learned + (entry.learned || 0),
      chi: history[idx].chi + (entry.chi || 0),
    };
  } else {
    history.push({ date, reviewed: entry.reviewed || 0, correct: entry.correct || 0, learned: entry.learned || 0, chi: entry.chi || 0 });
  }
  while (history.length > 400) history.shift(); // over a year, for the parent calendar
  return history;
}
let ttsVoices = [];
function refreshVoices() {
  try {
    if (window.speechSynthesis) ttsVoices = window.speechSynthesis.getVoices() || [];
  } catch (e) {}
}
if (typeof window !== "undefined" && window.speechSynthesis) {
  refreshVoices();
  // Voice lists load asynchronously on most browsers (notably iPad Safari) -
  // the first speak() call can arrive before any voices exist yet.
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function pickChineseVoice() {
  if (!ttsVoices.length) refreshVoices();
  return ttsVoices.find((v) => v.lang === "zh-CN") || ttsVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("zh")) || null;
}

function speak(text) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickChineseVoice();
    if (voice) utter.voice = voice;
    utter.lang = voice ? voice.lang : "zh-CN";
    utter.rate = 0.85;
    if (synth.speaking || synth.pending) {
      // Calling speak() immediately after cancel() can silently drop the
      // new utterance on some browsers - give it a beat to actually clear.
      synth.cancel();
      setTimeout(() => synth.speak(utter), 60);
    } else {
      synth.speak(utter);
    }
  } catch (e) {}
}

function primeSpeechEngine() {
  try {
    if (!window.speechSynthesis) return;
    // iPad/iOS Safari commonly drops the very first speak() call on a page
    // unless one has already fired inside a user gesture. This "unlocks" it
    // with a near-silent utterance on the first tap anywhere in the app.
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    u.rate = 10;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

// ─── Storage layer ───────────────────────────────────────────────────────
// Inside the Claude preview, window.storage is available and used directly
// (no setup needed). Once deployed to Vercel, window.storage won't exist,
// so this calls a small serverless function (api/progress.js) backed by
// Vercel Blob for cross-device sync - one click in the Vercel dashboard to
// connect a store, no keys to paste in. src/save.js keeps a copy on the device
// first and combines the two when both have changed.
const HAS_CLAUDE_STORAGE = typeof window !== "undefined" && !!window.storage && typeof window.storage.get === "function";

// says why, so the parent dashboard can show it
const refusal = async (res) => new Error(`the online store answered ${res.status}, ${(await res.json().catch(() => ({}))).error || "no details"}`);

const onlineCopy = (code) => ({
  async get() {
    const res = await fetch(`/api/progress?code=${encodeURIComponent(code)}`, { cache: "no-store", signal: AbortSignal.timeout?.(15000) });
    if (!res.ok) throw await refusal(res);
    return res.json();
  },
  async put(data, etag) {
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, data, etag }),
      signal: AbortSignal.timeout?.(15000),
    });
    if (res.status === 409) return { conflict: true, ...(await res.json()) };
    if (!res.ok) throw await refusal(res);
    return res.json();
  },
});

function localGet(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
function localSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

// Each Family Code has its own copy on this device, so one child's progress never lands under another's code.
const deviceCopy = (code) => ({
  read() {
    const record = localGet(`zi-bao-save-${code}`);
    if (record) return { ...record, progress: record.progress && loadSave(record.progress) };
    // the single copy older versions kept belongs to the code this device was using
    const old = localGet("zi-bao-progress-local");
    if (!old || localGet("zi-bao-family-code") !== code) return null;
    const moved = { progress: loadSave(old), base: null, sent: null };
    if (localSet(`zi-bao-save-${code}`, moved)) localStorage.removeItem("zi-bao-progress-local");
    return moved;
  },
  write: (record) => localSet(`zi-bao-save-${code}`, record),
});

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);
  const [screen, setScreen] = useState("home");
  const [session, setSession] = useState(null);
  const [step, setStep] = useState("review");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [newIdx, setNewIdx] = useState(0);
  const [writeIdx, setWriteIdx] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [area, setArea] = useState(null);
  const [visit, setVisit] = useState(null); // the boss visit being fought
  const [familyCode, setFamilyCode] = useState(null);
  const [needsFamilyCode, setNeedsFamilyCode] = useState(false);
  const saverRef = useRef(null);
  const [saveStatus, setSaveStatus] = useState(null); // for the parent dashboard
  const runRef = useRef({ results: {}, stars: 0 });

  useEffect(() => {
    function onFirstTouch() {
      primeSpeechEngine();
      window.removeEventListener("touchstart", onFirstTouch);
      window.removeEventListener("click", onFirstTouch);
    }
    window.addEventListener("touchstart", onFirstTouch, { once: true });
    window.addEventListener("click", onFirstTouch, { once: true });
    return () => {
      window.removeEventListener("touchstart", onFirstTouch);
      window.removeEventListener("click", onFirstTouch);
    };
  }, []);

  useEffect(() => {
    if (HAS_CLAUDE_STORAGE) {
      loadProgress(null);
    } else {
      const cached = localGet("zi-bao-family-code");
      if (cached) {
        setFamilyCode(cached);
        loadProgress(cached);
      } else {
        setNeedsFamilyCode(true);
        setLoading(false);
      }
    }
  }, []);

  async function loadProgress(code) {
    setLoading(true);
    if (HAS_CLAUDE_STORAGE) {
      let loaded = null;
      try {
        const res = await window.storage.get("zi-bao-progress");
        if (res && res.value) loaded = JSON.parse(res.value);
      } catch (e) {}
      setProgress(loaded ? loadSave(loaded) : defaultProgress());
    } else {
      saverRef.current?.stop();
      const saver = (saverRef.current = createSaver({ device: deviceCopy(code), online: onlineCopy(code), onProgress: setProgress, onStatus: setSaveStatus }));
      const synced = saver.sync(true);
      if (!saver.progress()) await synced; // nothing on this device yet: wait for the online copy
      if (saverRef.current !== saver) return;
      setProgress(saver.progress() || defaultProgress());
    }
    setLoading(false);
  }

  // Coming back to the app, or back online: fetch what another device saved, and send what is still waiting.
  useEffect(() => {
    const catchUp = () => document.hidden || saverRef.current?.sync(true);
    document.addEventListener("visibilitychange", catchUp);
    window.addEventListener("online", catchUp);
    return () => {
      document.removeEventListener("visibilitychange", catchUp);
      window.removeEventListener("online", catchUp);
    };
  }, []);

  function saveProgress(p) {
    setProgress(p);
    if (saverRef.current) saverRef.current.save(p);
    else if (HAS_CLAUDE_STORAGE) window.storage.set("zi-bao-progress", JSON.stringify(p)).catch(() => {});
  }

  function handleFamilyCodeSubmit(code) {
    if (code === familyCode) return;
    if (familyCode) deviceCopy(familyCode).read(); // moves an old single copy to its own code first
    localSet("zi-bao-family-code", code);
    setFamilyCode(code);
    setNeedsFamilyCode(false);
    loadProgress(code);
  }

  // resetAt keeps an older copy on another device from bringing it all back
  const handleReset = () => saveProgress({ ...defaultProgress(), resetAt: Math.max(Date.now(), (progress.resetAt || 0) + 1) });

  function displayStreak() {
    if (!progress) return 0;
    const today = todayStr();
    const yest = addDays(today, -1);
    if (progress.lastActiveDate === today || progress.lastActiveDate === yest) return progress.streak;
    return 0;
  }

  function buildSession() {
    const today = todayStr();
    const words = progress.words || {};
    const due = dueWords(progress, today);
    const review = due.slice(0, 8);
    const fresh = due.length > PAUSE_ABOVE ? [] : newWords(progress).slice(0, 5);
    const gamePool = shuffle([...review, ...fresh]).slice(0, 6);
    const gameType = shuffle(["match", "listening", "speed", "gap"])[0];
    return { review, fresh, write: toWrite(progress, fresh), gamePool, gameType };
  }

  function startLesson() {
    const s = buildSession();
    runRef.current = { results: {}, stars: 0, written: [] };
    s.write.forEach((w) => loadWriting(w).catch(() => {})); // have the strokes ready by then
    setSession(s);
    setReviewIdx(0);
    setNewIdx(0);
    setWriteIdx(0);
    setScreen("lesson");
    goOn(s);
  }

  function goOn(s, from) {
    const next = PARTS.slice(PARTS.findIndex(([part]) => part === from) + 1).find(([, has]) => has(s));
    if (next) setStep(next[0]);
    else completeDay(s);
  }

  function handleReviewAnswer(word, correct) {
    runRef.current.results[word.id] = correct;
    runRef.current.stars += correct ? 10 : 2;
    const next = reviewIdx + 1;
    if (next < session.review.length) setReviewIdx(next);
    else goOn(session, "review");
  }

  function handleNewWordDone() {
    runRef.current.stars += 15;
    const next = newIdx + 1;
    if (next < session.fresh.length) setNewIdx(next);
    else goOn(session, "new");
  }

  function handleWritten(wrote) {
    if (wrote) { runRef.current.written.push(session.write[writeIdx].id); runRef.current.stars += WRITE_CHI; }
    if (writeIdx + 1 < session.write.length) setWriteIdx(writeIdx + 1);
    else goOn(session, "write");
  }

  // writing outside class: Chi once a day for each character
  function writtenAtHome(word) {
    const today = todayStr();
    const { paid, progress: rewarded } = payChi(progress, today, progress.written?.[word.id] === today ? 0 : WRITE_CHI);
    saveProgress({ ...markWritten(rewarded, today, [word.id]), history: logHistory(progress.history, today, { chi: paid }) });
  }

  function handleGameComplete(bonus) {
    runRef.current.stars += bonus;
    completeDay(session);
  }

  function completeDay(sessionObj) {
    const today = todayStr();
    const words = { ...(progress.words || {}) };
    let correctCount = 0;
    runRef.current.mastered = 0;
    sessionObj.review.forEach((w) => {
      const correct = runRef.current.results[w.id];
      if (correct) correctCount++;
      const cur = words[w.id] || { level: 0 };
      const level = correct ? Math.min(cur.level + 1, INTERVALS.length - 1) : Math.max(cur.level - 1, 0);
      if (cur.level < MASTERED && level >= MASTERED) runRef.current.mastered++;
      words[w.id] = { level, dueDate: addDays(today, correct ? INTERVALS[level] : 1) };
    });
    sessionObj.fresh.forEach((w) => { words[w.id] = { level: 1, dueDate: addDays(today, INTERVALS[1]) }; });
    const yest = addDays(today, -1);
    let streak = progress.streak || 0;
    let lastActiveDate = progress.lastActiveDate;
    if (lastActiveDate !== today) { streak = lastActiveDate === yest ? streak + 1 : 1; lastActiveDate = today; }
    const { paid, progress: rewarded } = payChi(progress, today, runRef.current.stars);

    const history = logHistory(progress.history, today, {
      reviewed: sessionObj.review.length,
      correct: correctCount,
      learned: sessionObj.fresh.length,
      chi: paid,
    });

    const answered = logAnswers(rewarded, sessionObj.review.map((w) => [w.id, runRef.current.results[w.id]]));
    saveProgress({ ...markWritten(answered, today, runRef.current.written), words, streak, lastActiveDate, history });
    setStarsEarned(paid);
    setScreen("lesson");
    setStep("summary");
  }

  // Leaving class early keeps everything finished so far.
  function leaveClass() {
    const review = step === "review" ? session.review.slice(0, reviewIdx) : session.review;
    const fresh = step === "review" ? [] : step === "new" ? session.fresh.slice(0, newIdx) : session.fresh;
    if (!review.length && !fresh.length && !runRef.current.written.length) return backToHome();
    const done = { ...session, review, fresh };
    setSession(done);
    completeDay(done);
  }

  function saveAdventure(chi, answers) {
    const today = todayStr();
    const { paid, progress: rewarded } = payChi(progress, today, chi);
    saveProgress({ ...logAnswers(rewarded, answers), history: logHistory(progress.history, today, { chi: paid }) });
  }

  function saveBoss(fight, answers, hits) {
    const today = todayStr();
    const { progress: next, chi } = saveFight(progress, today, fight, answers, hits);
    saveProgress({ ...next, history: logHistory(progress.history, today, { chi }) });
  }

  function backToHome() { setScreen("home"); setSession(null); }

  if (needsFamilyCode) return <FamilyCode onSubmit={handleFamilyCodeSubmit} />;

  if (loading || !progress) return <Loading />;

  const belt = beltOf(progress);
  const look = { ...progress.equipped, belt: belt.color };

  if (screen === "home" && belt.idx !== progress.belt) {
    return <BeltUp progress={progress} belt={belt} from={progress.belt} look={look} onDone={() => saveProgress({ ...progress, belt: belt.idx })} onParent={() => setScreen("parentGate")} />;
  }

  if (screen === "home") {
    const today = todayStr();
    const next = visitOn(today, progress);
    const enough = Object.keys(progress.words || {}).length >= 3;
    const days = (n) => `${n} day${n === 1 ? "" : "s"}`;
    const boss = {
      ready: next.here && enough,
      lanterns: next.lanterns,
      note: !next.here ? `Boss in ${days(next.daysTo)}` : !enough ? "Learn 3 words first" : next.daysLeft === 1 ? "The boss is here! Last day" : `The boss is here! ${days(next.daysLeft)} left`,
    };
    return (
      <MapHome
        progress={progress}
        belt={belt}
        look={look}
        streak={displayStreak()}
        boss={boss}
        onClass={startLesson}
        onArea={(a) => { setArea(a); setScreen("adventure"); }}
        onBoss={() => { setVisit(next); setScreen("boss"); }}
        onMedals={() => setScreen("medals")}
        onBelts={() => setScreen("belts")}
        onWords={() => setScreen("words")}
        onShop={() => setScreen("shop")}
        onParent={() => setScreen("parentGate")}
      />
    );
  }

  if (screen === "belts") return <Belts belt={belt} speak={speak} onBack={backToHome} />;
  if (screen === "words") return <Words progress={progress} speak={speak} onWritten={writtenAtHome} onBack={backToHome} />;

  if (screen === "shop") {
    return <Shop progress={progress} look={look} onBuy={(slot, id) => saveProgress(buy(progress, slot, id))} onWear={(slot, id) => saveProgress(wear(progress, slot, id))} onBack={backToHome} />;
  }

  if (screen === "adventure") {
    return (
      <Suspense fallback={<Loading look={look} say={["出 chū|发 fā|！", "Off we go…"]} />}>
        <Adventure area={area} progress={progress} look={look} speak={speak} chiLeft={chiLeft(progress, todayStr())} onEarn={saveAdventure} onHints={(hints) => saveProgress({ ...progress, hints })} onExit={backToHome} />
      </Suspense>
    );
  }

  if (screen === "parentGate") {
    return <ParentGate onBack={() => setScreen("home")} onSuccess={() => setScreen("parent")} />;
  }

  if (screen === "parent") {
    return (
      <Parents
        progress={progress}
        familyCode={familyCode}
        saveStatus={saveStatus}
        streak={displayStreak()}
        onBack={() => setScreen("home")}
        onChangeFamilyCode={handleFamilyCodeSubmit}
        onUpdate={(changes) => saveProgress({ ...progress, ...changes })}
        onReset={handleReset}
      />
    );
  }

  const onWear = (slot, id) => saveProgress(wear(progress, slot, id));
  if (screen === "boss") return <Boss progress={progress} visit={visit} look={look} speak={speak} onSave={saveBoss} onWear={onWear} onExit={backToHome} />;
  if (screen === "medals") return <Medals progress={progress} look={look} onWear={onWear} onBack={backToHome} />;

  const room = { look, speak, onBack: leaveClass };
  if (step === "review") {
    const word = session.review[reviewIdx];
    return <Review key={word.id} word={word} onAnswer={handleReviewAnswer} {...room} />;
  }
  if (step === "new") return <NewWord word={session.fresh[newIdx]} index={newIdx} total={session.fresh.length} onDone={handleNewWordDone} {...room} />;
  if (step === "write") { const word = session.write[writeIdx]; return <Write key={word.id} word={word} speak={speak} onDone={handleWritten} onBack={leaveClass} />; }
  if (step === "game") {
    const Game = { listening: Listening, speed: Lightning, gap: FillGap, match: Match }[session.gameType];
    return <GameRoom look={look}><Game words={session.gamePool} speak={speak} onComplete={handleGameComplete} /></GameRoom>;
  }
  return <Summary look={look} chi={starsEarned} full={chiLeft(progress, todayStr()) === 0} streak={progress.streak || 0} learned={session.fresh.length} reviewed={session.review.length} written={runRef.current.written.length} mastered={runRef.current.mastered} belt={belt} newBelt={belt.idx !== progress.belt} onHome={backToHome} />;
}
