import { useState, useEffect, useReducer, useRef, lazy, Suspense } from "react";

import { todayStr, addDays } from "./dates.js";
import { shuffle, sentenceRound } from "./game/quiz.js";
import { play, music, hush, listenForTaps } from "./game/sound.js";
import { GIFTS, giftOn, openGift, hatchPet, petGrowth, DOTS, dotsOf, meetWord, reviewWord, fightWord, gateWord, quizWords, PAUSE_ABOVE, beltOf, setAdmin, buy, wear, keepLook, wearLook, chiLeft, payChi, GOLD_JIN, dueWords, newWords, defaultProgress, loadSave, toWrite, markWritten, WRITE_CHI } from "./game/rules.js";
import MapHome from "./game/MapHome.jsx";
import Boss from "./game/Boss.jsx";
import Quest from "./game/Quest.jsx";
import Village from "./game/Village.jsx";
import { payErrand } from "./game/village.js";
import { ownsIt, petOn, SHELVES } from "./game/petstall.js";
import PetStall from "./game/PetStall.jsx";
import { tellPart } from "./game/telling.js";
import Friends from "./game/Friends.jsx";
import Room from "./game/Room.jsx";
import Story, { Storybook } from "./game/Story.jsx";
import Pet from "./game/Pet.jsx";
import { putBack } from "./game/putback.js";
import AnyDemon from "./game/AnyDemon.jsx";
import NameIt from "./game/NameIt.jsx";
import { feed } from "./game/petplay.js";
import { hurtOn, loseHeart, heartsLeft, maxHearts } from "./game/rest.js";
import { House, Rest } from "./game/House.jsx";
import { nextScene, seeScene } from "./game/story.js";
import { questPay, questOn } from "./game/quests.js";
import { Clue, Chest, Prize, Seals } from "./game/Chest.jsx";
import { chestOn, prizeWaits, CHEST_CHI } from "./game/hunt.js";
import Aloud from "./game/Aloud.jsx";
import { FamilyVisit, FriendVisit, Guest } from "./game/Visit.jsx";
import { callerOn, greet, leave, payHome, presentFor } from "./game/visits.js";
import { payAloud } from "./game/aloud.js";
import Gates from "./game/Gates.jsx";
import { passGate } from "./game/gates.js";
import { weatherOn } from "./game/weather.js";
import Workshop from "./game/Workshop.jsx";
import { markBuilt, payRound } from "./game/workshop.js";
import PetRoom from "./game/PetRoom.jsx";
import { finishTidy } from "./game/petroom.js";
import Books from "./game/Books.jsx";
import { finishBook } from "./game/books.js";
import Naughty from "./game/Naughty.jsx";
import { askAgain, catchWord } from "./game/naughty.js";
import NewYear from "./game/NewYear.jsx";
import { VISIT_JIN, isNewYear, markDone, taskOn } from "./game/newyear.js";
import Medals from "./game/Medals.jsx";
import { createSaver } from "./save.js";
import { demonOn, nameOf, visitOn, saveFight } from "./game/boss.js";
import Words from "./game/Words.jsx";
import Shop from "./game/Shop.jsx";
import BeltUp from "./game/BeltUp.jsx";
import Belts from "./game/Belts.jsx";
import Parents from "./game/Parents.jsx";
import Loading, { Opening } from "./game/Loading.jsx";
import Spelling from "./game/Spelling.jsx";
import { spelled, spellingOn } from "./game/spelling.js";
import Write, { loadWriting } from "./game/Write.jsx";
import { FIRST, cleanName, codeOf, goneFrom, lookOf, newId, playersOf, setPlayer } from "./players.js";
import { MyLook, Who } from "./game/Players.jsx";
import { FamilyCode, ParentGate } from "./game/Door.jsx";
import Landing from "./game/Landing.jsx";
import { Listening, Lightning, Match, FillGap } from "./game/MiniGames.jsx";
import { Sentences } from "./game/Sentences.jsx";
import { markGoal } from "./game/goals.js";
import { CHAPTERS, areaState } from "./game/areas.js";
import { WORDS } from "./words.js";
import { Mastered } from "./game/ui.jsx";
import Warmup from "./game/Warmup.jsx";
import { warmupDue } from "./game/warmup.js";
import { Review, NewWord, GameRoom, Summary } from "./game/ClassRoom.jsx";

// loaded on demand: the game engine is much larger than the rest of the app
const Adventure = lazy(() => import("./game/Adventure.jsx"));

// a class, in order; empty parts are skipped
const PARTS = [["warmup", (s) => s.warmup], ["review", (s) => s.review.length], ["quiz", (s) => s.quiz.length], ["new", (s) => s.fresh.length], ["write", (s) => s.write.length], ["game", (s) => s.gamePool.length >= 2], ["order", (s) => s.sentences.length === 4]];

// School, My words and the parent pages stay quiet
const MUSIC = { home: "map", visit: "map", family: "map", village: "map", house: "map", look: "map", newlook: "map", room: "map", prize: "map", name: "boss", petname: "map", petroom: "map", petstall: "map", petclothes: "map", workshop: "map", gates: "map", belts: "map", shop: "map", friends: "map", stories: "map", pet: "map", medals: "map", clue: "map", seals: "map", newyear: "map", naughty: "adventure", adventure: "adventure", quest: "adventure", boss: "boss" };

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
      ...((history[idx].spelt || entry.spelt) && { spelt: (history[idx].spelt || 0) + (entry.spelt || 0) }), // words in spelling practice
    };
  } else {
    history.push({ date, reviewed: entry.reviewed || 0, correct: entry.correct || 0, learned: entry.learned || 0, chi: entry.chi || 0, ...(entry.spelt && { spelt: entry.spelt }) });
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
    const release = hush(); // the music makes way for the voice
    utter.onend = utter.onerror = release;
    setTimeout(release, 3000 + text.length * 500); // some browsers never say they have finished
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
  const [gold, setGold] = useState(null); // the character he has just mastered
  return <><Game onGold={(word) => setGold({ word, at: Date.now() })} />{gold && <Mastered key={gold.at} word={gold.word} jin={GOLD_JIN} onDone={() => setGold(null)} />}</>;
}

function Game({ onGold }) {
  const [loading, setLoading] = useState(true), [opened, setOpened] = useState(false); // opened: the brush has written the name
  const [progress, setProgress] = useState(null);
  const [screen, setScreen] = useState("home");
  const [session, setSession] = useState(null);
  const [step, setStep] = useState("review");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [newIdx, setNewIdx] = useState(0);
  const [writeIdx, setWriteIdx] = useState(0);
  const [area, setArea] = useState(null);
  const [quest, setQuest] = useState(null); // the quest being done
  const [hunt, setHunt] = useState(null); // the treasure chest hiding in the area he is in
  const [visit, setVisit] = useState(null); // the boss visit being fought
  const [going, setGoing] = useState(null); // the fight he goes to after sleeping: { screen, again, aim, max }
  const [again, setAgain] = useState(null); // the lost fight he goes straight back to after resting
  const [making, setMaking] = useState(null); // the workshop: "build" or "families"
  const [chasing, setChasing] = useState(null); // naughty words: "hunt" or "jar"
  const [inside, setInside] = useState(false); // opened from his house, so Back goes there
  const [stroll, setStroll] = useState(null); // where he stands in the village and what he carries, while he is in one of its buildings
  const [host, setHost] = useState(null); // whose home he is visiting: a friend or a player
  const [familyCode, setFamilyCode] = useState(null);
  const [needsFamilyCode, setNeedsFamilyCode] = useState(false), [door, setDoor] = useState(null); // door: "new" or "have", once he leaves the landing page
  const [player, setPlayerId] = useState(FIRST); // whose game is open
  const [choosing, setChoosing] = useState(false); // the "Who's playing?" screen
  const aside = useRef({}); // the savers of the players whose game is not open, by id
  const [, redraw] = useReducer((n) => n + 1, 0);
  const saverRef = useRef(null);
  const [saveStatus, setSaveStatus] = useState(null); // for the parent dashboard
  const runRef = useRef(null);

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

  useEffect(listenForTaps, []);
  const tune = progress && !loading && opened && !needsFamilyCode ? MUSIC[choosing ? "home" : screen] ?? null : null;
  useEffect(() => { music(tune); }, [tune]);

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

  // opens one player's game. Then: the screen to start on, or nothing to ask who is playing.
  async function loadProgress(family, id = FIRST, then) {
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
      Object.values(aside.current).forEach((s) => s.stop());
      aside.current = {};
      const code = codeOf(family, id), mine = (set) => (x) => saverRef.current === saver && set(x);
      const saver = createSaver({ device: deviceCopy(code), online: onlineCopy(code), onProgress: mine((p) => setProgress(p)), onStatus: mine((s) => setSaveStatus(s)) });
      saverRef.current = saver;
      const synced = saver.sync(true);
      if (!saver.progress()) await synced; // nothing on this device yet: wait for the online copy
      if (saverRef.current !== saver) return;
      if (id !== FIRST && !saver.progress()?.sibling) saver.save({ ...(saver.progress() || defaultProgress()), sibling: true }, false); // the school's spelling lists are the first player's
      setProgress(saver.progress() || defaultProgress());
      setPlayerId(id);
      if (then) setScreen(then);
      else if (id === FIRST && playersOf(saver.progress()).length > 1) askWho(family, id);
    }
    setLoading(false);
  }

  // another player's progress, without opening their game
  function saverOf(id, family = familyCode, open = player) {
    if (id === open) return saverRef.current;
    const code = codeOf(family, id);
    return (aside.current[id] ||= createSaver({ device: deviceCopy(code), online: onlineCopy(code), onProgress: redraw, onStatus: () => {} }));
  }
  const firstPlayer = () => (player === FIRST ? progress : familyCode && saverOf(FIRST).progress());
  const players = () => playersOf(firstPlayer()).map((p) => ({ ...p, progress: p.id === player ? progress : saverOf(p.id).progress() }));
  const others = () => (familyCode ? players().filter((p) => p.id !== player) : []);
  // What the other players left for him is in their own saves, so look there when he starts and when the app comes back, but not each time.
  const looked = useRef(0), lookIn = useRef();
  lookIn.current = (now) => {
    if (!familyCode || !progress || choosing || (!now && Date.now() - looked.current < 600000)) return;
    looked.current = Date.now();
    playersOf(firstPlayer()).forEach((p) => p.id !== player && saverOf(p.id).sync(true));
  };
  useEffect(() => { if (!loading) lookIn.current(true); }, [loading, choosing, player]);
  function askWho(family = familyCode, open = player) {
    const first = saverOf(FIRST, family, open).progress();
    playersOf(first).forEach((p) => { const s = saverOf(p.id, family, open); if (!s.progress()) s.sync(true); }); // not on this device yet
    setChoosing(true);
  }
  const nameNow = progress && playersOf(firstPlayer()).find((p) => p.id === player)?.name;
  const goHome = () => { setScreen("home"); if (familyCode && playersOf(firstPlayer()).length > 1) askWho(); };
  function saveFamily(change) {
    if (player === FIRST) return saveProgress(change(latest()));
    const saver = saverOf(FIRST);
    saver.save(change(saver.progress() || defaultProgress()));
    redraw();
  }
  async function openPlayer(id, then = "home") {
    setChoosing(false);
    [setAgain, setGoing, setHunt, setSession].forEach((set) => set(null));
    setInside(false);
    if (id === player) return setScreen(then);
    setLoading(true);
    setOpened(false);
    // send what is waiting first, but do not hold a child up for long: it stays safe on this device
    await Promise.race([Promise.all([saverRef.current, ...Object.values(aside.current)].map((s) => s.sync())), new Promise((r) => setTimeout(r, 4000))]);
    loadProgress(familyCode, id, then);
  }
  // only one player is the admin: whoever was before is not any more
  function makeAdmin(on) {
    if (on && familyCode) players().forEach((p) => p.id !== player && p.progress?.admin && saverOf(p.id).save(setAdmin(p.progress, false)));
    saveProgress(setAdmin(latest(), on));
  }
  function addPlayer({ name, firstName, newFrom }) {
    const id = newId();
    saveFamily((first) => setPlayer(setPlayer(first, FIRST, { name: first.players?.[FIRST]?.name || cleanName(firstName) }), id, { name: cleanName(name) }));
    saverOf(id).save({ ...defaultProgress(), newFrom });
    openPlayer(id, "newlook");
  }

  // Coming back to the app, or back online: fetch what another device saved, and send what is still waiting. Leaving it: send.
  useEffect(() => {
    const catchUp = () => { saverRef.current?.sync(!document.hidden); if (!document.hidden) lookIn.current(); };
    document.addEventListener("visibilitychange", catchUp);
    window.addEventListener("online", catchUp);
    return () => {
      document.removeEventListener("visibilitychange", catchUp);
      window.removeEventListener("online", catchUp);
    };
  }, []);

  function saveProgress(p, send = true) {
    setProgress(p);
    if (saverRef.current) saverRef.current.save(p, send);
    else if (HAS_CLAUDE_STORAGE) window.storage.set("zi-bao-progress", JSON.stringify(p)).catch(() => {});
  }

  // newFrom: only for a code just made; its player makes a hero first
  async function handleFamilyCodeSubmit(code, newFrom) {
    if (code === familyCode) return;
    if (familyCode) deviceCopy(familyCode).read(); // moves an old single copy to its own code first
    localSet("zi-bao-family-code", code);
    setScreen("home");
    setFamilyCode(code);
    setNeedsFamilyCode(false);
    await loadProgress(code, FIRST, newFrom && "newlook");
    if (newFrom) saveProgress({ ...(saverRef.current.progress() || defaultProgress()), newFrom });
  }

  // resetAt keeps an older copy on another device from bringing it all back
  const resetNow = () => Math.max(Date.now(), (progress.resetAt || 0) + 1), beforeReset = `zi-bao-before-reset-${familyCode && codeOf(familyCode, player)}`, kept = () => ({ ...(progress.players && { players: progress.players }), ...(progress.hero && { hero: progress.hero }), ...(progress.sibling && { sibling: true }) }); // a reset leaves the other players and his looks alone;
  const handleReset = () => {
    const at = resetNow();
    localSet(beforeReset, { at, progress }); // so this device can undo it
    saveProgress({ ...defaultProgress(), ...kept(), resetAt: at });
  };
  // the copy from before the latest reset, if that was done on this device
  const undoable = () => { const kept = localGet(beforeReset); return kept && kept.at === progress.resetAt ? kept.progress : null; };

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
    const quiz = quizWords(progress, review);
    const gamePool = shuffle([...review, ...fresh, ...quiz]).slice(0, 6);
    const sentences = sentenceRound([...gamePool, ...shuffle([...due, ...quizWords(progress, review, Infinity), ...fresh])]);
    const gameType = shuffle(["match", "listening", "speed", "gap"])[0];
    const warmup = warmupDue(progress, today) && review.length + quiz.length + fresh.length > 0;
    return { warmup, review, quiz, fresh, write: toWrite(progress, fresh), gamePool, sentences, gameType };
  }

  function startLesson() {
    const s = buildSession();
    runRef.current = { reviewed: 0, learned: 0, written: 0, up: 0, mastered: 0, chi: 0 }; // this class, for its last screen
    s.write.forEach((w) => loadWriting(w).catch(() => {})); // have the strokes ready by then
    setSession(s);
    setReviewIdx(0);
    setQuizIdx(0);
    setNewIdx(0);
    setWriteIdx(0);
    setScreen("lesson");
    goOn(s);
  }

  function goOn(s, from) {
    const next = PARTS.slice(PARTS.findIndex(([part]) => part === from) + 1).find(([, has]) => has(s));
    if (next) setStep(next[0]);
    else { saveProgress(reach(latest(), "school"), false); endClass(); }
  }

  // Everything in class is saved as it happens, so closing the app loses nothing. It goes online when class ends or
  // the app is put away: Vercel's free plan counts every online save.
  function saveInClass(progress, stars, entry = {}) {
    const today = todayStr(), run = runRef.current;
    const { paid, progress: next } = payChi(progress, today, stars);
    if (next.lastActiveDate !== today) {
      next.streak = next.lastActiveDate === addDays(today, -1) ? (next.streak || 0) + 1 : 1;
      next.lastActiveDate = today;
    }
    const got = paid + (entry.gold || 0);
    run.chi += got;
    saveProgress({ ...next, history: logHistory(next.history, today, { ...entry, chi: got }) }, false);
  }
  // another device's progress can arrive between a tap and the next screen
  const latest = () => saverRef.current?.progress() || progress;

  const dotSound = (dots) => play(dots === DOTS ? "master" : "dot", 0.5); // after the answer's own sound

  // the Jin for mastering this character, if that has just happened; it is in `next` already
  function goldIn(now, next, word) {
    const jin = (next.totalStars || 0) - (now.totalStars || 0);
    if (jin > 0) onGold(word);
    return jin;
  }

  // One of today's three things is done. `now` is the progress from before it.
  function reach(now, what) {
    const today = todayStr(), next = markGoal(now, what, today), jin = (next.totalStars || 0) - (now.totalStars || 0);
    return jin > 0 ? { ...next, history: logHistory(next.history, today, { chi: jin }) } : next;
  }

  function handleReviewAnswer(word, right) {
    const run = runRef.current, now = latest(), was = dotsOf(now.words[word.id]);
    const next = (step === "quiz" ? fightWord : reviewWord)(now, word.id, right, todayStr()), dots = dotsOf(next.words[word.id]);
    run.reviewed++;
    if (dots > was) run.up++;
    if (dots > was && dots === DOTS) run.mastered++;
    if (dots > was) dotSound(dots);
    const gold = goldIn(now, next, word);
    saveInClass(next, right ? 10 : 2, { reviewed: 1, correct: right ? 1 : 0, gold });
    return gold > 0 && "gold";
  }

  function handleReviewNext() {
    if (reviewIdx + 1 < session.review.length) setReviewIdx(reviewIdx + 1);
    else goOn(session, "review");
  }

  function handleQuizNext() {
    if (quizIdx + 1 < session.quiz.length) setQuizIdx(quizIdx + 1);
    else goOn(session, "quiz");
  }

  function handleNewWordDone() {
    runRef.current.learned++;
    saveInClass(meetWord(latest(), session.fresh[newIdx].id, todayStr()), 15, { learned: 1 });
    if (newIdx + 1 < session.fresh.length) setNewIdx(newIdx + 1);
    else goOn(session, "new");
  }

  function handleWritten(wrote) {
    if (wrote) {
      runRef.current.written++;
      saveInClass(markWritten(latest(), todayStr(), [session.write[writeIdx].id]), WRITE_CHI);
    }
    if (writeIdx + 1 < session.write.length) setWriteIdx(writeIdx + 1);
    else goOn(session, "write");
  }

  // writing outside class: Jin once a day for each character
  function writtenAtHome(word) {
    const today = todayStr();
    const now = reach(latest(), "write"), { paid, progress: rewarded } = payChi(now, today, progress.written?.[word.id] === today ? 0 : WRITE_CHI);
    saveProgress({ ...markWritten(rewarded, today, [word.id]), history: logHistory(rewarded.history, today, { chi: paid }) });
  }

  function saveSpelled(zh, fromMemory) {
    const today = todayStr(), { paid, progress: next } = spelled(latest(), today, zh, fromMemory);
    saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid, spelt: 1 }) }, false);
    return paid;
  }

  function handleGameComplete(bonus) {
    saveInClass(latest(), bonus);
    goOn(session, step);
  }

  function endClass() {
    saverRef.current?.sync();
    setStep("summary");
  }

  function leaveClass() {
    const { reviewed, learned, written } = runRef.current;
    if (reviewed + learned + written) endClass();
    else backToHome();
  }

  // Adventures are saved as they happen too, and go online on the way back to the map. Says whether a dot was filled, or "gold" when it was the last.
  function handleFightAnswer(word, right, count = fightWord) {
    const now = latest(), next = count(now, word.id, right, todayStr());
    const gold = goldIn(now, next, word);
    saveProgress(gold > 0 ? { ...next, history: logHistory(next.history, todayStr(), { chi: gold }) } : next, false);
    const dots = dotsOf(next.words[word.id]), more = dots > dotsOf(now.words[word.id]);
    if (more) dotSound(dots);
    return gold > 0 ? "gold" : more;
  }

  function saveAdventure(chi) {
    const today = todayStr();
    const { paid, progress: next } = payChi(latest(), today, chi);
    saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid }) }, false);
  }

  // Pays for today's quest once, even if another device finished it meanwhile. Gives back the Jin paid.
  function saveQuest() {
    const today = todayStr();
    if (latest().helped?.[today]) return 0;
    const now = reach(latest(), "help");
    const { paid, progress: next } = payChi(now, today, questPay(quest.kind));
    saveProgress({ ...next, helped: { ...now.helped, [today]: quest.villager.id }, history: logHistory(next.history, today, { chi: paid }) }, false);
    return paid;
  }

  // The chest's Jin is on top of the daily limit. Pays once, even if another device opened it meanwhile.
  function saveChest() {
    const now = latest(), { week } = hunt;
    if (now.chests?.[week]) return 0;
    saveProgress({ ...now, chests: { ...now.chests, [week]: true }, totalStars: (now.totalStars || 0) + CHEST_CHI, history: logHistory(now.history, todayStr(), { chi: CHEST_CHI }) }, false);
    return CHEST_CHI;
  }

  // a naughty word in the jar: bonus Jin, on top of the daily limit
  function saveCaught(id) {
    const today = todayStr(), { paid, progress: next } = catchWord(reach(latest(), "naughty"), id, today);
    if (paid) saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid }) }, false);
    return paid;
  }

  // a book in Story corner, read for the first time: bonus Jin, on top of the daily limit
  function saveBook(id) {
    const today = todayStr(), { paid, progress: next } = finishBook(reach(latest(), "book"), id, today);
    saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid }) });
    return paid;
  }

  // the pet's room tidied, the first time each day: bonus Jin, on top of the daily limit
  function saveTidy() {
    const today = todayStr(), { paid, progress: next } = finishTidy(reach(latest(), "tidy"), today);
    saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid }) });
    return paid;
  }

  // a round in the workshop, the first each day: bonus Jin, on top of the daily limit
  // extra Jin for something done, on top of the daily limit. pay: progress, day -> { paid, progress }
  function saveBonus(pay) {
    const today = todayStr(), { paid, progress: next } = pay(latest(), today);
    saveProgress({ ...next, history: logHistory(next.history, today, { chi: paid }) });
    return paid;
  }

  // a New Year visit: Jin on top of the daily limit, once a day
  function saveVisit(day) {
    const now = latest(), key = "visit:" + day;
    if (now.newyear?.[key]) return 0;
    saveProgress({ ...markDone(now, key, day), totalStars: (now.totalStars || 0) + VISIT_JIN, history: logHistory(now.history, day, { chi: VISIT_JIN }) });
    return VISIT_JIN;
  }

  function saveBoss(fight, answers, hits) {
    if (visit.trial) return;
    const today = todayStr();
    const { progress: next, chi } = saveFight(latest(), today, fight, answers, hits);
    saveProgress({ ...next, history: logHistory(progress.history, today, { chi }) });
  }

  const saveHints = (hints) => saveProgress({ ...latest(), hints }, false);

  function backToHome() { saverRef.current?.sync(); setScreen("home"); setSession(null); setInside(false); setStroll(null); }
  const outside = () => { if (stroll === null) return backToHome(); setInside(false); setScreen("village"); }; // back to the village if he came from there
  const backOut = () => (inside ? setScreen("house") : outside());
  // with no hearts left, he sleeps before any fight; then he goes where he was heading
  function goFight(to) {
    setAgain(null);
    const tired = !heartsLeft(progress, maxHearts(look), todayStr());
    if (tired) setGoing({ screen: to, again: false });
    setScreen(tired ? "rest" : to);
  }
  const losing = { again, onHurt: (id) => saveProgress(loseHeart(latest(), id, todayStr()), false), onTired: (lost) => setGoing({ screen, again: true, ...lost }), onRest: () => setScreen("rest") };

  if (needsFamilyCode) return door ? <FamilyCode isNew={door === "new"} onSubmit={handleFamilyCodeSubmit} onBack={() => setDoor(null)} /> : <Landing onStart={() => setDoor("new")} onCode={() => setDoor("have")} />;

  if (loading || !progress || !opened) return <Opening ready={!loading && !!progress} onDone={() => setOpened(true)} />;

  const belt = beltOf(progress);
  const look = { ...lookOf(progress), belt: belt.color, pet: petOn(progress), cloud: progress.cloud };

  if (choosing) return <Who players={players()} onPick={(id) => openPlayer(id)} onParent={() => { setChoosing(false); setScreen("parentGate"); }} />;

  if (screen === "home" && belt.idx !== progress.belt) {
    return <BeltUp progress={progress} belt={belt} from={progress.belt} look={look} onDone={() => saveProgress({ ...progress, belt: belt.idx })} onParent={() => setScreen("parentGate")} />;
  }

  const seen = (at) => saveProgress(seeScene(latest(), at, todayStr()));
  const hatch = (id) => saveProgress(hatchPet(latest(), id));
  const scene = screen === "home" && nextScene(progress);
  if (scene) return <Story key={scene.at} scene={scene} look={look} king={progress.king} speak={speak} onPick={hatch} onDone={() => seen(scene.at)} onParent={() => setScreen("parentGate")} />;
  const growth = progress.pet && petGrowth(progress), grew = screen === "home" && growth?.size > progress.pet?.size;
  if (grew || screen === "pet") return <Pet key={`${grew}`} progress={progress} onFeed={() => saveProgress(feed(latest(), todayStr()), false)} onName={() => setScreen("petname")} onRoom={() => setScreen("petroom")} onClothes={SHELVES.wear.some((w) => ownsIt(progress, w)) && (() => setScreen("petclothes"))} growth={growth} grew={grew} speak={speak} onDone={() => (grew ? saveProgress({ ...latest(), pet: { ...progress.pet, size: growth.size } }) : backOut())} onParent={() => setScreen("parentGate")} />;

  const present = screen === "home" && presentFor(progress, player, others());
  if (present) {
    const seenIt = () => saveProgress(greet(latest(), present.from.id, present.day));
    return <Guest key={present.from.id + present.day} call={present} progress={progress} look={look} speak={speak} onThanks={seenIt} onVisit={() => { seenIt(); setHost(present.from.id); setScreen("family"); }} />;
  }

  const asking = questOn(todayStr(), progress), helpWith = (what) => { setQuest(what); goFight("quest"); }, startQuest = () => helpWith(asking);
  const chest = chestOn(todayStr(), progress);
  function openTreasure() {
    if (chest?.isNew) saveProgress({ ...latest(), hunt: { week: chest.week, at: chest.at } }); // it stays there, even if a new place opens
    setScreen(chest && !prizeWaits(progress) ? "clue" : "seals");
  }
  // who is in the Dark City, or comes next
  const next = visitOn(todayStr(), progress), facing = { next, demon: demonOn(next.start), ready: progress.admin || (next.here && Object.keys(progress.words || {}).length >= 3) };
  if (screen === "home") {
    const today = todayStr();
    const { next, demon, ready } = facing, days = (n) => `${n} day${n === 1 ? "" : "s"}`;
    const boss = {
      ready,
      lanterns: next.lanterns,
      nameless: !progress.admin && !progress.king && !(ready && demon.mode), // a tap goes to naming him
      who: nameOf(demon, progress),
      note: progress.admin ? "Admin: fight any demon" : !next.here ? `Comes in ${days(next.daysTo)}` : !ready ? "Learn 3 words first" : next.daysLeft === 1 ? "Here now! Last day" : `Here now! ${days(next.daysLeft)} left`,
    };
    const toArea = (a) => { setArea(a); setHunt(chest && !chest.isNew && chest.at === a.id ? chest : null); goFight("adventure"); };
    const toCity = () => { if (progress.admin) return setScreen("demons"); if (!facing.ready || (!facing.demon.mode && !progress.king)) return setScreen("name"); setVisit(facing.next); goFight("boss"); };
    const toHouse = (room) => { setInside(true); setScreen(room); };
    // where Go leads, from the guide and the three things a day
    const go = {
      school: startLesson, win: () => toArea(CHAPTERS.flatMap((c) => c.areas).findLast((a) => areaState(WORDS, progress, a).open)), help: startQuest, book: () => toHouse("books"), rest: () => toHouse("house"),
      build: () => { setMaking("build"); setScreen("workshop"); }, naughty: () => { setChasing("hunt"); setScreen("naughty"); }, city: toCity, chest: openTreasure,
      ...Object.fromEntries(Object.entries({ tidy: "petroom", aloud: "aloud", gate: "gates", write: "words", pet: "pet", spelling: "spelling", newyear: "newyear", belts: "belts", shop: "shop", village: "village" }).map(([k, to]) => [k, () => setScreen(to)])),
    };
    return (
      <MapHome
        progress={progress}
        belt={belt}
        look={look}
        speak={speak}
        streak={displayStreak()}
        boss={boss}
        onGo={(where) => go[where]()}
        onGoalsSeen={() => { const now = latest(); play("coin"); saveProgress({ ...now, goals: { ...now.goals, open: false } }); }}
        onClass={startLesson}
        onArea={toArea}
        onBoss={toCity}
        hearts={heartsLeft(progress, maxHearts(look), today)}
        maxHearts={maxHearts(look)}
        onHouse={() => { setInside(true); setScreen("house"); }}
        onGift={() => { const now = latest(), day = todayStr(), paid = GIFTS[giftOn(now, day)] || 0; saveProgress({ ...openGift(now, day), history: logHistory(now.history, day, { chi: paid }) }); }}
        quest={asking}
        onQuest={startQuest}
        chest={chest}
        newYear={isNewYear(today) && { task: taskOn(today, progress) }}
        onNewYear={() => setScreen("newyear")}
        onTreasure={openTreasure}
        onVillage={() => setScreen("village")}
        onMedals={() => setScreen("medals")}
        onBelts={() => setScreen("belts")}
        onPet={() => setScreen("pet")}
        onWords={() => setScreen("words")}
        onSpelling={spellingOn(progress, today) && (() => setScreen("spelling"))}
        onShop={() => setScreen("shop")}
        onSwitch={familyCode && playersOf(firstPlayer()).length > 1 && (() => { saverRef.current?.sync(); askWho(); })}
        onParent={() => setScreen("parentGate")}
      />
    );
  }

  if (screen === "village") {
    const enter = { home: () => { setInside(true); setScreen("house"); }, school: startLesson, shop: () => setScreen("shop"), tree: () => setScreen("stories"), friends: () => setScreen("friends"), market: () => setScreen("petstall"), family: () => { lookIn.current(true); setHost(null); setScreen("family"); } };
    return <Village progress={progress} look={look} quest={asking} start={stroll} demonHere={next.here} hasFamily={others().length > 0} onVisit={(id, at) => { setStroll(at); setHost(id); setScreen("visit"); }} speak={speak} onQuest={startQuest} onErrand={(i) => saveBonus((now, day) => payErrand(now, day, i))} onTold={(id, part, pick) => saveBonus((now, day) => tellPart(now, day, id, part, pick))} onEnter={(id, at) => { setStroll(at); enter[id](); }} onBack={backToHome} />;
  }
  if (screen === "visit") return <FriendVisit id={host} progress={progress} look={look} speak={speak} onDone={() => saveBonus(payHome)} onBack={outside} />;
  if (screen === "family") return <FamilyVisit others={others()} start={host} progress={progress} look={look} today={todayStr()} speak={speak} onLeave={(to, gift, note) => saveProgress(leave(latest(), to, todayStr(), gift, note))} onBack={outside} />;
  if (screen === "belts") return <Belts belt={belt} speak={speak} onBack={backToHome} />;
  if (screen === "clue" && chest) return <Clue at={chest.at} speak={speak} onSeals={() => setScreen("seals")} onDone={backToHome} />;
  if (screen === "newyear") return <NewYear progress={progress} look={look} speak={speak} onDo={(key) => saveProgress(markDone(latest(), key, todayStr()))} onPay={saveVisit} onWear={(slot, id) => saveProgress(wear(latest(), slot, id))} onExit={backToHome} />;
  if (screen === "seals" || screen === "clue") return <Seals progress={progress} waiting={!!chest} speak={speak} onPrize={() => setScreen("prize")} onRide={(cloud) => saveProgress({ ...latest(), cloud })} onBack={backOut} />;
  if (screen === "prize") return <Prize look={look} speak={speak} onDone={() => { saveProgress({ ...latest(), cloud: true }); backToHome(); }} />;
  if (screen === "spelling") return <Spelling progress={progress} look={look} speak={speak} onWord={saveSpelled} onExit={backToHome} />;
  if (screen === "words") return <Words progress={progress} speak={speak} onWritten={writtenAtHome} onNaughty={(start) => { setChasing(start); setScreen("naughty"); }} onWorkshop={(start) => { setMaking(start); setScreen("workshop"); }} onAloud={() => setScreen("aloud")} onGates={() => setScreen("gates")} onBack={backToHome} />;
  if (screen === "aloud") return <Aloud progress={progress} look={look} speak={speak} onDone={() => saveBonus(payAloud)} onExit={() => setScreen("words")} />;
  if (screen === "gates") return <Gates progress={progress} today={todayStr()} name={nameNow} look={look} speak={speak} onAnswer={(word, right) => !progress.admin && handleFightAnswer(word, right, gateWord)} onPass={(lesson, asked, miss) => (progress.admin ? 0 : saveBonus((now, day) => passGate(now, lesson, asked, miss, day)))} onExit={() => { saverRef.current?.sync(); setScreen("words"); }} />;
  if (screen === "workshop") return <Workshop start={making} progress={progress} look={look} speak={speak} onAnswer={handleFightAnswer} onBuilt={(id) => saveProgress(markBuilt(latest(), id, todayStr()), false)} onRound={() => saveBonus((now, day) => payRound(reach(now, "build"), day))} onExit={() => { saverRef.current?.sync(); setScreen("words"); }} />;
  if (screen === "naughty") return <Naughty start={chasing} progress={progress} look={look} speak={speak} onAnswer={handleFightAnswer} onCaught={saveCaught} onAsked={(id, right) => saveProgress(askAgain(latest(), id, right, todayStr()))} onExit={backToHome} />;

  if (screen === "shop") {
    return <Shop progress={progress} look={look} onBuy={(slot, id) => { play("coin"); saveProgress(buy(progress, slot, id)); }} onWear={(slot, id) => saveProgress(wear(progress, slot, id))} onBack={outside} />;
  }

  if (screen === "adventure") {
    const locks = hunt && ((back) => <Chest at={hunt.at} progress={progress} speak={speak} onAnswer={handleFightAnswer} onDone={saveChest} onPrize={() => setScreen("prize")} onExit={() => { const opened = !!latest().chests?.[hunt.week]; back(opened); if (opened) setHunt(null); }} />);
    return (
      <Suspense fallback={<Loading look={look} say={["出 chū|发 fā|！", "Off we go…"]} />}>
        <Adventure area={area} weather={weatherOn(todayStr(), area)} progress={progress} look={look} speak={speak} chiLeft={chiLeft(progress, todayStr())} onAnswer={handleFightAnswer} onEarn={saveAdventure} onWon={() => saveProgress(reach(latest(), "win"), false)} onHints={saveHints} chest={locks} {...losing} onExit={backToHome} />
      </Suspense>
    );
  }

  if (screen === "parentGate") {
    return <ParentGate onBack={goHome} onSuccess={() => { setScreen("parent"); if (familyCode) playersOf(firstPlayer()).forEach((p) => p.id !== player && saverOf(p.id).sync(true)); }} />;
  }

  if (screen === "about") return <Landing onBack={() => setScreen("parent")} />;
  if (screen === "parent") {
    return (
      <Parents
        progress={progress}
        look={look}
        speak={speak}
        familyCode={familyCode}
        saveStatus={saveStatus}
        streak={displayStreak()}
        players={familyCode && players()}
        gone={familyCode ? goneFrom(firstPlayer()) : []}
        player={player}
        onShow={(id) => openPlayer(id, "parent")}
        onAddPlayer={addPlayer}
        onPlayer={(id, changes) => { saveFamily((first) => setPlayer(first, id, changes)); if (changes.gone && id === player) { if (progress.admin) saveProgress(setAdmin(latest(), false)); openPlayer(FIRST, "parent"); } }}
        onAdmin={makeAdmin}
        onBack={goHome}
        onAbout={() => setScreen("about")}
        onChangeFamilyCode={handleFamilyCodeSubmit}
        onUpdate={(changes) => saveProgress({ ...progress, ...changes })}
        onReset={handleReset}
        onUndoReset={undoable() && (() => saveProgress({ ...undoable(), ...kept(), resetAt: resetNow() }))}
        onPutBack={(lost) => saveProgress(putBack(progress, lost, todayStr()))}
      />
    );
  }

  const onWear = (slot, id) => saveProgress(wear(progress, slot, id));
  if (screen === "house") return <House progress={progress} look={look} tired={hurtOn(progress, todayStr()).lost > 0} onRest={() => { setGoing(null); setScreen("rest"); }} onWear={onWear} onKeep={(at) => saveProgress(keepLook(latest(), at))} onWearLook={(at) => saveProgress(wearLook(latest(), at))} onFriends={() => setScreen("friends")} onMedals={() => setScreen("medals")} onSeals={() => setScreen("seals")} onRoom={() => setScreen("room")} onLook={() => setScreen("look")} onPet={() => setScreen("pet")} onBack={outside} />;
  if (screen === "look" || screen === "newlook") {
    const fresh = screen === "newlook", name = nameNow;
    return <MyLook name={name} progress={progress} look={look} fresh={fresh} onChange={(hero) => saveProgress({ ...latest(), hero }, false)}
      onRobe={(robe) => { const now = latest(); saveProgress({ ...now, equipped: { ...now.equipped, outfit: robe }, unlocked: { ...now.unlocked, outfit: robe === "blue" ? [] : [robe] } }, false); }}
      onDone={() => { saverRef.current?.sync(); setScreen(fresh ? "home" : "house"); }} />;
  }
  const caller = screen === "room" && callerOn(progress, todayStr());
  if (caller) return <Guest call={caller} progress={progress} look={look} speak={speak} onThanks={() => saveProgress({ ...latest(), called: todayStr() })} />;
  if (screen === "room") return <Room progress={progress} look={look} speak={speak} onSave={saveProgress} onPet={() => setScreen("pet")} onBooks={() => setScreen("books")} onBack={() => setScreen("house")} />;
  if (screen === "books") return <Books progress={progress} look={look} speak={speak} onFinish={saveBook} onBack={() => setScreen("room")} />;
  if (screen === "rest") return <Rest progress={progress} look={look} going={going} speak={speak} onRested={() => saveProgress({ ...latest(), hurt: null })} onGo={(lost) => { setAgain(lost.again ? lost : null); setScreen(lost.screen); }} onHouse={() => { setInside(true); setScreen("house"); }} />;
  if (screen === "boss") return <Boss progress={progress} visit={visit} look={look} speak={speak} onSave={saveBoss} onWear={onWear} {...losing} onRename={() => setScreen("name")} onExit={backToHome} />;
  if (screen === "demons") return <AnyDemon visit={facing.next} onPick={(v) => { setVisit(v); goFight("boss"); }} onBack={backToHome} />;
  if (screen === "name") return <NameIt progress={progress} speak={speak} onName={(king) => { saveProgress({ ...latest(), king }); if (facing.ready && !facing.demon.mode) { setVisit(facing.next); goFight("boss"); } else backToHome(); }} onBack={backToHome} />;
  if (screen === "petroom") return <PetRoom progress={progress} look={look} speak={speak} onSave={saveProgress} onTidied={saveTidy} onBack={() => setScreen("pet")} />;
  if (screen === "petstall" || screen === "petclothes") return <PetStall wardrobe={screen === "petclothes"} progress={progress} speak={speak} onSave={saveProgress} onBack={screen === "petstall" ? outside : () => setScreen("pet")} />;
  if (screen === "petname") return <NameIt progress={progress} pet={petOn(progress)} speak={speak} onName={(petName) => { saveProgress({ ...latest(), petName }); setScreen("pet"); }} onBack={() => setScreen("pet")} />;
  if (screen === "friends") return <Friends progress={progress} look={look} quest={asking} onHelp={(id) => helpWith(questOn(todayStr(), progress, id))} onStories={() => setScreen("stories")} onWear={onWear} onBack={backOut} />;
  if (screen === "stories") return <Storybook progress={progress} look={look} speak={speak} onPick={hatch} onSeen={seen} onBack={() => (stroll === null || inside ? setScreen("friends") : outside())} />;
  if (screen === "quest") {
    return <Quest quest={quest} progress={progress} look={look} speak={speak} chiLeft={chiLeft(progress, todayStr())} onAnswer={handleFightAnswer} onEarn={saveAdventure} onHints={saveHints} onDone={saveQuest} onWear={(slot, id) => saveProgress(wear(latest(), slot, id), false)} {...losing} onExit={backToHome} />;
  }
  if (screen === "medals") return <Medals progress={progress} look={look} onWear={onWear} onBack={backOut} />;

  const room = { look, speak, onBack: leaveClass };
  if (step === "warmup") return <Warmup onDone={() => { saveProgress({ ...latest(), warmed: todayStr() }, false); goOn(session, step); }} {...room} />;
  if (step === "review") {
    const word = session.review[reviewIdx];
    return <Review key={word.id} word={word} onAnswer={handleReviewAnswer} onNext={handleReviewNext} {...room} />;
  }
  if (step === "quiz") {
    const word = session.quiz[quizIdx];
    return <Review key={"quiz" + word.id} quiz={{ index: quizIdx, total: session.quiz.length }} word={word} onAnswer={handleReviewAnswer} onNext={handleQuizNext} {...room} />;
  }
  if (step === "new") return <NewWord word={session.fresh[newIdx]} index={newIdx} total={session.fresh.length} onDone={handleNewWordDone} {...room} />;
  if (step === "write") { const word = session.write[writeIdx]; return <Write key={word.id} word={word} speak={speak} onDone={handleWritten} onBack={leaveClass} />; }
  if (step === "order") return <Sentences words={session.sentences} look={look} speak={speak} onComplete={handleGameComplete} />;
  if (step === "game") {
    const Game = { listening: Listening, speed: Lightning, gap: FillGap, match: Match }[session.gameType];
    return <GameRoom look={look}><Game words={session.gamePool} speak={speak} onComplete={handleGameComplete} /></GameRoom>;
  }
  return <Summary {...runRef.current} look={look} full={chiLeft(progress, todayStr()) === 0} streak={progress.streak || 0} belt={belt} newBelt={belt.idx !== progress.belt} onHome={backToHome} />;
}
