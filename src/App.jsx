import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Flame, Zap, Volume2, ArrowLeft, Check, Users, Headphones, Timer } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

import { WORDS } from "./words.js";
import { todayStr, addDays, isFriday, daysToFriday } from "./dates.js";
import { shuffle, makeQuestion } from "./game/quiz.js";
import MapHome from "./game/MapHome.jsx";
import Boss from "./game/Boss.jsx";
import Words from "./game/Words.jsx";
import { Review, NewWord, GameRoom, Summary } from "./game/ClassRoom.jsx";

// loaded on demand: the game engine is much larger than the rest of the app
const Adventure = lazy(() => import("./game/Adventure.jsx"));

const TOKENS = {
  bg: "#FFEFD1",
  card: "#FFFDF7",
  ink: "#241C15",
  inkSoft: "#6B5A47",
  coral: "#E8402F",
  coralDark: "#C42D1E",
  jade: "#159A63",
  jadeLight: "#D8F3E6",
  gold: "#FFB627",
  sky: "#2FA9E0",
  blush: "#FFD9CE",
  spirit: "#8B5CF6",
  spiritLight: "#EDE4FF",
};

const FONT = "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif";

const DOT_BG = {
  backgroundImage:
    "repeating-linear-gradient(45deg, rgba(36,28,21,0.06) 0, rgba(36,28,21,0.06) 1.5px, transparent 1.5px, transparent 26px), repeating-linear-gradient(-45deg, rgba(36,28,21,0.06) 0, rgba(36,28,21,0.06) 1.5px, transparent 1.5px, transparent 26px)",
};
const BELTS = [
  { name: "White Belt", zh: "白 bái|带 dài", color: "#EDE7D9" },
  { name: "Yellow Belt", zh: "黄 huáng|带 dài", color: "#FFC93C" },
  { name: "Green Belt", zh: "绿 lǜ|带 dài", color: "#159A63" },
  { name: "Blue Belt", zh: "蓝 lán|带 dài", color: "#2FA9E0" },
  { name: "Red Belt", zh: "红 hóng|带 dài", color: "#E8402F" },
  { name: "Black Belt", zh: "黑 hēi|带 dài", color: "#241C15" },
];
function getBelt(masteredCount) {
  const idx = Math.min(Math.floor(masteredCount / 5), BELTS.length - 1);
  return { ...BELTS[idx], idx, toNext: idx === BELTS.length - 1 ? 1 : (masteredCount % 5) / 5 };
}
function masteredCountOf(progress) {
  return Object.keys(progress.words || {}).filter((id) => progress.words[id].level >= 4).length;
}

const SKIN_TONES = { light: "#F5D0A9", medium: "#E0A972", tan: "#C68642", deep: "#8D5524" };
const HAIR_COLORS = { black: "#241C15", brown: "#6B4226", blue: "#2FA9E0", silver: "#C7C7C7" };
const OUTFIT_COLORS = { red: "#E8402F", blue: "#2FA9E0", green: "#159A63", gold: "#FFB627", black: "#241C15" };
const HEADBAND_COLORS = { red: "#E8402F", white: "#FFFDF7", gold: "#FFB627", purple: "#8B5CF6" };
const CAPE_COLORS = { red: "#E8402F", gold: "#FFB627" };
const WEAPON_ICON = { none: "✋", sword: "🗡️", nunchaku: "🪃", staff: "🦯", fan: "🪭" };

const SHOP = {
  hair: [{ id: "black", cost: 0 }, { id: "brown", cost: 20 }, { id: "blue", cost: 40 }, { id: "silver", cost: 60 }],
  outfit: [{ id: "red", cost: 0 }, { id: "blue", cost: 30 }, { id: "green", cost: 30 }, { id: "gold", cost: 50 }, { id: "black", cost: 80 }],
  headband: [{ id: "red", cost: 0 }, { id: "white", cost: 20 }, { id: "gold", cost: 40 }, { id: "purple", cost: 60 }],
  weapon: [{ id: "none", cost: 0 }, { id: "sword", cost: 40 }, { id: "nunchaku", cost: 60 }, { id: "staff", cost: 60 }, { id: "fan", cost: 50 }],
  cape: [{ id: "none", cost: 0 }, { id: "red", cost: 50 }, { id: "gold", cost: 90 }],
};
const COLOR_MAPS = { hair: HAIR_COLORS, outfit: OUTFIT_COLORS, headband: HEADBAND_COLORS, cape: CAPE_COLORS };

function defaultProgress() {
  return {
    words: {},
    streak: 0,
    lastActiveDate: null,
    totalStars: 0,
    bossHistory: {},
    history: [],
    unlocked: { outfit: ["red"], headband: ["red"], hair: ["black"], weapon: ["none"], cape: ["none"] },
    equipped: { skin: "medium", outfit: "red", headband: "red", hair: "black", weapon: "none", cape: "none" },
    enabledUnits: null, // null = all lessons in play; otherwise an array of enabled unit names
  };
}

const ALL_UNITS = [...new Set(WORDS.map((w) => w.unit))];
function isWordEnabled(word, enabledUnits) {
  return !enabledUnits || enabledUnits.length === 0 || enabledUnits.includes(word.unit);
}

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
  while (history.length > 30) history.shift();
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
// connect a store, no keys to paste in. Falls back to localStorage if that
// endpoint isn't reachable (e.g. running `vite dev` without `vercel dev`).
const HAS_CLAUDE_STORAGE = typeof window !== "undefined" && !!window.storage && typeof window.storage.get === "function";

async function blobsGet(familyCode) {
  const res = await fetch(`/api/progress?code=${encodeURIComponent(familyCode)}`);
  if (!res.ok) throw new Error("progress read failed: " + res.status);
  const json = await res.json();
  return json.data || null;
}

async function blobsSet(familyCode, data) {
  const res = await fetch(`/api/progress`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code: familyCode, data }),
  });
  if (!res.ok) throw new Error("progress write failed: " + res.status);
}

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
  } catch (e) {}
}

function BambooMotif({ color = TOKENS.jade, className = "", style = {} }) {
  return (
    <svg viewBox="0 0 100 40" className={className} style={style} fill="none">
      <line x1="30" y1="4" x2="30" y2="36" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <line x1="21" y1="14" x2="39" y2="14" stroke={color} strokeWidth="2.5" opacity="0.55" />
      <line x1="21" y1="26" x2="39" y2="26" stroke={color} strokeWidth="2.5" opacity="0.55" />
      <line x1="58" y1="8" x2="58" y2="36" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <line x1="49" y1="18" x2="67" y2="18" stroke={color} strokeWidth="2.5" opacity="0.55" />
      <line x1="49" y1="29" x2="67" y2="29" stroke={color} strokeWidth="2.5" opacity="0.55" />
      <path d="M30,10 Q41,1 50,7" stroke={color} strokeWidth="2" opacity="0.7" fill="none" strokeLinecap="round" />
      <path d="M58,11 Q69,1 79,6" stroke={color} strokeWidth="2" opacity="0.7" fill="none" strokeLinecap="round" />
      <path d="M30,10 Q19,1 10,7" stroke={color} strokeWidth="2" opacity="0.7" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function TempleRoofMotif({ color = TOKENS.coral }) {
  return (
    <svg viewBox="0 0 400 30" preserveAspectRatio="none" className="w-full h-5 block" fill="none">
      <path d="M0,26 Q35,4 70,22 Q105,2 140,20 Q175,2 210,20 Q245,2 280,20 Q315,2 350,22 Q385,4 400,26 L400,30 L0,30 Z" fill={color} opacity="0.18" />
    </svg>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3 my-1 opacity-80">
      <div style={{ backgroundColor: TOKENS.inkSoft }} className="h-px flex-1 opacity-30" />
      <BambooMotif color={TOKENS.jade} className="w-9 h-4" />
      <div style={{ backgroundColor: TOKENS.inkSoft }} className="h-px flex-1 opacity-30" />
    </div>
  );
}

function HeroAvatar({ loadout, beltColor, size = 140 }) {
  const skin = SKIN_TONES[loadout.skin] || SKIN_TONES.medium;
  const hair = HAIR_COLORS[loadout.hair] || HAIR_COLORS.black;
  const outfit = OUTFIT_COLORS[loadout.outfit] || OUTFIT_COLORS.red;
  const headband = HEADBAND_COLORS[loadout.headband] || HEADBAND_COLORS.red;
  const cape = loadout.cape && loadout.cape !== "none" ? CAPE_COLORS[loadout.cape] : null;
  const weapon = loadout.weapon || "none";
  const sash = beltColor || TOKENS.ink;
  const ink = "#2A211F";
  const pants = "#3B2E4A";
  const trim = "#F5C242";
  const cream = "#F6EFE0";

  return (
    <svg viewBox="0 0 400 420" width={size} height={size * (420 / 400)} role="img" aria-label="Kung fu hero">
      {cape && (
        <>
          <polygon points="150,182 66,362 108,362 156,224" fill={cape} opacity="0.9" />
          <polygon points="250,182 334,362 292,362 244,224" fill={cape} opacity="0.9" />
        </>
      )}

      {/* legs - horse stance */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M176 262 L138 316 L124 362" stroke={pants} strokeWidth="36" />
        <path d="M224 262 L262 316 L276 362" stroke={pants} strokeWidth="36" />
        <path d="M126 356 L124 364" stroke={cream} strokeWidth="36" strokeLinecap="butt" />
        <path d="M274 356 L276 364" stroke={cream} strokeWidth="36" strokeLinecap="butt" />
      </g>
      <ellipse cx="116" cy="374" rx="32" ry="14" fill={ink} />
      <ellipse cx="284" cy="374" rx="32" ry="14" fill={ink} />

      {/* torso (gi) */}
      <path d="M158 176 L242 176 Q252 176 253 186 L262 272 Q263 282 253 282 L147 282 Q137 282 138 272 L147 186 Q148 176 158 176 Z" fill={outfit} />
      <path d="M200 176 L182 178 L200 214 L218 178 Z" fill={cream} />
      <path d="M164 178 Q200 218 236 178" stroke={trim} strokeWidth="9" fill="none" strokeLinecap="round" />

      {/* belt - shows rank color, tail off to the side */}
      <path d="M138 264 L262 264 L263 282 L137 282 Z" fill={sash} />
      <rect x="216" y="280" width="16" height="32" rx="7" fill={sash} transform="rotate(10 224 296)" />

      {/* arms */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M158 196 L118 236 L134 264" stroke={outfit} strokeWidth="28" />
        <path d="M130 256 L134 265" stroke={trim} strokeWidth="28" strokeLinecap="butt" />
        <path d="M240 196 L282 208 L300 178" stroke={outfit} strokeWidth="28" />
        <path d="M296 186 L301 177" stroke={trim} strokeWidth="28" strokeLinecap="butt" />
      </g>
      <circle cx="134" cy="272" r="16" fill={skin} />
      <path d="M124 268 Q134 262 144 268" stroke="#D3906A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g transform="rotate(14 306 156)">
        <rect x="292" y="128" width="28" height="42" rx="13" fill={skin} />
        <circle cx="290" cy="162" r="9" fill={skin} />
        <path d="M301 134 L301 152 M310 136 L310 152" stroke="#D3906A" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* head */}
      <ellipse cx="146" cy="126" rx="9" ry="12" fill={skin} />
      <ellipse cx="254" cy="126" rx="9" ry="12" fill={skin} />
      <ellipse cx="200" cy="120" rx="54" ry="52" fill={skin} />
      <path d="M148 124 C146 70 166 52 200 52 C234 52 254 70 252 124 L252 100 q-13 22 -26 0 q-13 22 -26 0 q-13 22 -26 0 q-13 22 -26 0 Z" fill={hair} />
      <path d="M206 56 C216 30 234 20 248 14 C240 34 236 50 218 62 Z" fill={hair} />
      <ellipse cx="164" cy="146" rx="11" ry="6" fill="#EE8A72" opacity="0.55" />
      <ellipse cx="236" cy="146" rx="11" ry="6" fill="#EE8A72" opacity="0.55" />
      <ellipse cx="182" cy="134" rx="10" ry="12" fill="#FFFFFF" />
      <ellipse cx="218" cy="134" rx="10" ry="12" fill="#FFFFFF" />
      <circle cx="184" cy="136" r="6.5" fill={ink} />
      <circle cx="216" cy="136" r="6.5" fill={ink} />
      <circle cx="186" cy="133" r="2.2" fill="#FFFFFF" />
      <circle cx="218" cy="133" r="2.2" fill="#FFFFFF" />
      <path d="M168 114 L190 122" stroke={hair} strokeWidth="6" strokeLinecap="round" />
      <path d="M232 114 L210 122" stroke={hair} strokeWidth="6" strokeLinecap="round" />
      <path d="M196 150 Q200 154 204 150" stroke="#D3906A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M190 160 Q200 168 210 160" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* headband */}
      <path d="M148 90 L98 74 L106 92 L98 112 Z" fill={headband} />
      <rect x="146" y="82" width="110" height="20" rx="10" fill={headband} />
      <path d="M152 92 L250 92" stroke={trim} strokeWidth="4" strokeLinecap="round" />

      {/* weapons - drawn last so they're never hidden behind the head */}
      {weapon === "sword" && (
        <g transform="translate(134,272) scale(1.35) rotate(-12)">
          <rect x="-6" y="-18" width="12" height="16" rx="3" fill="#6B4226" stroke={ink} strokeWidth="2" />
          <rect x="-14" y="-21" width="28" height="5" rx="2" fill="#D4AF37" stroke={ink} strokeWidth="1.5" />
          <polygon points="-5,-21 -5,-72 0,-84 5,-72 5,-21" fill="#E8ECEE" stroke={ink} strokeWidth="2" />
          <line x1="-1.5" y1="-68" x2="-1.5" y2="-26" stroke="#fff" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
        </g>
      )}
      {weapon === "staff" && (
        <g transform="translate(134,272) scale(1.35) rotate(-12)">
          <rect x="-5" y="-95" width="10" height="92" rx="5" fill="#8B5A2B" stroke={ink} strokeWidth="2" />
          <rect x="-6" y="-84" width="12" height="6" rx="2" fill="#5C3A1A" />
          <rect x="-6" y="-16" width="12" height="6" rx="2" fill="#5C3A1A" />
          <rect x="-7" y="-38" width="14" height="16" rx="4" fill={ink} opacity="0.85" />
          <line x1="-2" y1="-78" x2="-2" y2="-42" stroke="#A9764F" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
        </g>
      )}
      {weapon === "nunchaku" && (
        <g transform="translate(134,272) scale(1.35) rotate(15)">
          <rect x="0" y="-6" width="26" height="12" rx="6" fill="#5C3A1A" stroke={ink} strokeWidth="2" />
          <line x1="8" y1="-6" x2="8" y2="6" stroke={ink} strokeWidth="1.5" opacity="0.5" />
          <line x1="18" y1="-6" x2="18" y2="6" stroke={ink} strokeWidth="1.5" opacity="0.5" />
          <circle cx="28" cy="0" r="3" fill={ink} />
          <circle cx="35" cy="4" r="3" fill={ink} />
          <g transform="translate(37,7) rotate(28)">
            <rect x="0" y="-6" width="26" height="12" rx="6" fill="#5C3A1A" stroke={ink} strokeWidth="2" />
            <line x1="8" y1="-6" x2="8" y2="6" stroke={ink} strokeWidth="1.5" opacity="0.5" />
            <line x1="18" y1="-6" x2="18" y2="6" stroke={ink} strokeWidth="1.5" opacity="0.5" />
          </g>
        </g>
      )}
      {weapon === "fan" && (
        <g transform="translate(134,272) scale(1.35) rotate(5)">
          <path d="M0,0 L34,-10 A36,36 0 0 1 24,26 Z" fill={TOKENS.gold} stroke={ink} strokeWidth="2" />
          <path d="M0,0 L34,-10 A36,36 0 0 1 29,8 Z" fill={TOKENS.coral} opacity="0.85" />
          <path d="M0,0 L14,20 A36,36 0 0 1 24,26 Z" fill={TOKENS.coral} opacity="0.85" />
          <line x1="0" y1="0" x2="30" y2="-6" stroke={ink} strokeWidth="1.3" opacity="0.5" />
          <line x1="0" y1="0" x2="33" y2="6" stroke={ink} strokeWidth="1.3" opacity="0.5" />
          <line x1="0" y1="0" x2="24" y2="18" stroke={ink} strokeWidth="1.3" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#6B4226" stroke={ink} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);
  const [screen, setScreen] = useState("home");
  const [session, setSession] = useState(null);
  const [step, setStep] = useState("review");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [newIdx, setNewIdx] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [area, setArea] = useState(null);
  const [bossWords, setBossWords] = useState([]);
  const [familyCode, setFamilyCode] = useState(null);
  const [needsFamilyCode, setNeedsFamilyCode] = useState(false);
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

  function mergeLoaded(base, loaded) {
    return {
      ...base,
      ...loaded,
      unlocked: { ...base.unlocked, ...(loaded.unlocked || {}) },
      equipped: { ...base.equipped, ...(loaded.equipped || {}) },
      bossHistory: loaded.bossHistory || {},
      history: loaded.history || [],
    };
  }

  async function loadProgress(code) {
    setLoading(true);
    const base = defaultProgress();
    try {
      let loaded = null;
      if (HAS_CLAUDE_STORAGE) {
        const res = await window.storage.get("zi-bao-progress");
        if (res && res.value) loaded = JSON.parse(res.value);
      } else if (code) {
        try {
          loaded = await blobsGet(code);
        } catch (e) {
          // function endpoint unreachable (e.g. local `vite dev` without `vercel dev`) - use local cache
          loaded = localGet("zi-bao-progress-local");
        }
      } else {
        loaded = localGet("zi-bao-progress-local");
      }
      setProgress(loaded ? mergeLoaded(base, loaded) : base);
    } catch (e) {
      const cached = localGet("zi-bao-progress-local");
      setProgress(cached ? mergeLoaded(base, cached) : base);
    }
    setLoading(false);
  }

  async function saveProgress(p) {
    setProgress(p);
    localSet("zi-bao-progress-local", p); // always keep a local cache as a safety net
    try {
      if (HAS_CLAUDE_STORAGE) {
        await window.storage.set("zi-bao-progress", JSON.stringify(p));
      } else if (familyCode) {
        await blobsSet(familyCode, p);
      }
    } catch (e) {
      // network hiccup - local cache above still has it, and it'll sync again on the next save
    }
  }

  function handleFamilyCodeSubmit(code) {
    localSet("zi-bao-family-code", code);
    setFamilyCode(code);
    setNeedsFamilyCode(false);
    loadProgress(code);
  }

  function handleUpdateEnabledUnits(units) {
    saveProgress({ ...progress, enabledUnits: units });
  }

  async function handleReset() {
    try {
      if (HAS_CLAUDE_STORAGE) await window.storage.delete("zi-bao-progress");
      else if (familyCode) await blobsSet(familyCode, defaultProgress());
    } catch (e) {}
    localSet("zi-bao-progress-local", defaultProgress());
    setProgress(defaultProgress());
  }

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
    const pool = WORDS.filter((w) => isWordEnabled(w, progress.enabledUnits));
    const review = pool.filter((w) => words[w.id] && words[w.id].dueDate <= today)
      .sort((a, b) => (words[a.id].dueDate < words[b.id].dueDate ? -1 : 1))
      .slice(0, 8);
    const fresh = pool.filter((w) => !words[w.id]).slice(0, 5);
    const gamePool = shuffle([...review, ...fresh]).slice(0, 6);
    const gameType = shuffle(["match", "listening", "speed"])[0];
    return { review, fresh, gamePool, gameType };
  }

  function startLesson() {
    const s = buildSession();
    runRef.current = { results: {}, stars: 0 };
    setSession(s);
    setReviewIdx(0);
    setNewIdx(0);
    setScreen("lesson");
    if (s.review.length) setStep("review");
    else if (s.fresh.length) setStep("new");
    else if (s.gamePool.length >= 2) setStep("game");
    else completeDay(s);
  }

  function handleReviewAnswer(word, correct) {
    runRef.current.results[word.id] = correct;
    runRef.current.stars += correct ? 10 : 2;
    const next = reviewIdx + 1;
    if (next < session.review.length) setReviewIdx(next);
    else if (session.fresh.length) setStep("new");
    else if (session.gamePool.length >= 2) setStep("game");
    else completeDay(session);
  }

  function handleNewWordDone() {
    runRef.current.stars += 15;
    const next = newIdx + 1;
    if (next < session.fresh.length) setNewIdx(next);
    else if (session.gamePool.length >= 2) setStep("game");
    else completeDay(session);
  }

  function handleGameComplete(bonus) {
    runRef.current.stars += bonus;
    completeDay(session);
  }

  function completeDay(sessionObj) {
    const today = todayStr();
    const words = { ...(progress.words || {}) };
    let correctCount = 0;
    sessionObj.review.forEach((w) => {
      const correct = runRef.current.results[w.id];
      if (correct) correctCount++;
      const cur = words[w.id] || { level: 0 };
      const level = correct ? Math.min(cur.level + 1, INTERVALS.length - 1) : Math.max(cur.level - 1, 0);
      words[w.id] = { level, dueDate: addDays(today, correct ? INTERVALS[level] : 1) };
    });
    sessionObj.fresh.forEach((w) => { words[w.id] = { level: 1, dueDate: addDays(today, INTERVALS[1]) }; });
    const yest = addDays(today, -1);
    let streak = progress.streak || 0;
    let lastActiveDate = progress.lastActiveDate;
    if (lastActiveDate !== today) { streak = lastActiveDate === yest ? streak + 1 : 1; lastActiveDate = today; }
    const totalStars = (progress.totalStars || 0) + runRef.current.stars;

    const history = logHistory(progress.history, today, {
      reviewed: sessionObj.review.length,
      correct: correctCount,
      learned: sessionObj.fresh.length,
      chi: runRef.current.stars,
    });

    saveProgress({ ...progress, words, streak, lastActiveDate, totalStars, history });
    setStarsEarned(runRef.current.stars);
    setScreen("lesson");
    setStep("summary");
  }

  // Leaving class early keeps everything finished so far.
  function leaveClass() {
    const review = step === "review" ? session.review.slice(0, reviewIdx) : session.review;
    const fresh = step === "review" ? [] : session.fresh.slice(0, newIdx);
    if (!review.length && !fresh.length) return backToHome();
    const done = { ...session, review, fresh };
    setSession(done);
    completeDay(done);
  }

  function addChi(chi) {
    saveProgress({ ...progress, totalStars: (progress.totalStars || 0) + chi, history: logHistory(progress.history, todayStr(), { chi }) });
  }

  function startBoss() {
    const learned = WORDS.filter((w) => progress.words[w.id]);
    const weakestFirst = [...learned].sort((a, b) => progress.words[a.id].level - progress.words[b.id].level);
    const picked = shuffle(weakestFirst.slice(0, Math.min(12, weakestFirst.length)));
    setBossWords(picked);
    setScreen("boss");
  }

  function handleBossComplete(chi) {
    const today = todayStr();
    const bossHistory = { ...(progress.bossHistory || {}), [today]: true }; // keyed by the Friday's date
    const totalStars = (progress.totalStars || 0) + chi;
    const history = logHistory(progress.history, today, { chi });
    saveProgress({ ...progress, bossHistory, totalStars, history });
    setScreen("home");
  }

  function saveLoadout(draftEquipped) {
    let unlocked = { ...progress.unlocked };
    let totalStars = progress.totalStars || 0;
    Object.keys(draftEquipped).forEach((cat) => {
      if (cat === "skin") return;
      const itemId = draftEquipped[cat];
      const owned = (unlocked[cat] || []).includes(itemId);
      if (!owned) {
        const item = (SHOP[cat] || []).find((o) => o.id === itemId);
        const cost = item ? item.cost : 0;
        totalStars -= cost;
        unlocked = { ...unlocked, [cat]: [...(unlocked[cat] || []), itemId] };
      }
    });
    saveProgress({ ...progress, unlocked, equipped: draftEquipped, totalStars: Math.max(totalStars, 0) });
  }

  function backToHome() { setScreen("home"); setSession(null); }

  if (needsFamilyCode) return <FamilyCodeScreen onSubmit={handleFamilyCodeSubmit} />;

  if (loading || !progress) return <LoadingScreen />;

  const belt = getBelt(masteredCountOf(progress));

  if (screen === "home") {
    const today = todayStr();
    const beaten = !!progress.bossHistory?.[today];
    const enough = Object.keys(progress.words || {}).length >= 3;
    const days = isFriday(today) ? 7 : daysToFriday(today);
    const boss = {
      ready: isFriday(today) && !beaten && enough,
      note: isFriday(today) && !beaten ? (enough ? "The boss is here!" : "Learn 3 words first") : `Boss in ${days} day${days === 1 ? "" : "s"}`,
    };
    return (
      <MapHome
        progress={progress}
        belt={belt}
        streak={displayStreak()}
        boss={boss}
        onClass={startLesson}
        onArea={(a) => { setArea(a); setScreen("adventure"); }}
        onBoss={startBoss}
        onWords={() => setScreen("words")}
        onParent={() => setScreen("parentGate")}
      />
    );
  }

  if (screen === "words") return <Words progress={progress} speak={speak} onBack={backToHome} />;

  if (screen === "adventure") {
    return (
      <Suspense fallback={<LoadingScreen />}>
        <Adventure area={area} progress={progress} belt={belt.color} speak={speak} onEarn={addChi} onExit={backToHome} />
      </Suspense>
    );
  }

  // Not linked from the map until the shop is redrawn for the new hero.
  if (screen === "customize") {
    return <CustomizeScreen progress={progress} belt={belt} onBack={() => setScreen("home")} onSave={saveLoadout} />;
  }

  if (screen === "parentGate") {
    return <ParentGate onBack={() => setScreen("home")} onSuccess={() => setScreen("parent")} />;
  }

  if (screen === "parent") {
    return (
      <ParentView
        progress={progress}
        familyCode={familyCode}
        onBack={() => setScreen("home")}
        onChangeFamilyCode={handleFamilyCodeSubmit}
        onUpdateEnabledUnits={handleUpdateEnabledUnits}
        onReset={handleReset}
      />
    );
  }

  if (screen === "boss") return <Boss words={bossWords} belt={belt.color} speak={speak} onComplete={handleBossComplete} />;

  const room = { belt: belt.color, speak, onBack: leaveClass };
  if (step === "review") {
    const word = session.review[reviewIdx];
    return <Review key={word.id} word={word} onAnswer={handleReviewAnswer} {...room} />;
  }
  if (step === "new") return <NewWord word={session.fresh[newIdx]} index={newIdx} total={session.fresh.length} onDone={handleNewWordDone} {...room} />;
  if (step === "game") {
    const Game = { listening: ListeningDash, speed: SpeedRound }[session.gameType] || MatchGame;
    return <GameRoom belt={belt.color}><Game words={session.gamePool} onComplete={handleGameComplete} /></GameRoom>;
  }
  return <Summary belt={belt.color} chi={starsEarned} streak={progress.streak || 0} learned={session.fresh.length} reviewed={session.review.length} onHome={backToHome} />;
}

function LoadingScreen() {
  return (
    <div style={{ background: TOKENS.bg, minHeight: "100vh" }} className="flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-3">🥋</div>
        <p style={{ color: TOKENS.inkSoft }}>Loading the dojo...</p>
      </div>
    </div>
  );
}

function FamilyCodeScreen({ onSubmit }) {
  const [mode, setMode] = useState("choose"); // choose | enter | created
  const [input, setInput] = useState("");
  const [generated, setGenerated] = useState("");

  function generateCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars like 0/O, 1/I
    let c = "";
    for (let i = 0; i < 6; i++) c += chars[Math.floor(Math.random() * chars.length)];
    setGenerated(c);
    setMode("created");
  }

  function submitExisting() {
    const code = input.trim().toUpperCase();
    if (code.length >= 4) onSubmit(code);
  }

  return (
    <div style={{ background: TOKENS.bg, ...DOT_BG, minHeight: "100vh" }} className="flex items-center justify-center p-4">
      <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-8 max-w-sm w-full shadow-xl text-center">
        <div className="text-5xl mb-3">🥋</div>
        <h1 style={{ color: TOKENS.ink, fontFamily: FONT }} className="text-2xl font-extrabold mb-1">
          汉字功夫
        </h1>

        {mode === "choose" && (
          <>
            <p style={{ color: TOKENS.inkSoft }} className="text-sm mb-6">
              This device syncs with a Family Code, so progress shows up on any device it's entered on.
            </p>
            <button onClick={generateCode} style={{ backgroundColor: TOKENS.coral }} className="w-full text-white font-extrabold rounded-2xl py-3 mb-3">
              Create a New Code
            </button>
            <button onClick={() => setMode("enter")} style={{ backgroundColor: TOKENS.spiritLight, color: TOKENS.spirit }} className="w-full font-bold rounded-2xl py-3">
              I Already Have a Code
            </button>
          </>
        )}

        {mode === "enter" && (
          <>
            <p style={{ color: TOKENS.inkSoft }} className="text-sm mb-4">
              Enter the Family Code shown on his tablet.
            </p>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              maxLength={8}
              placeholder="e.g. K7P2XQ"
              className="w-full text-center text-2xl font-bold tracking-widest border-2 rounded-2xl py-3 mb-4 outline-none"
              style={{ borderColor: "#E8DDCB" }}
            />
            <button onClick={submitExisting} style={{ backgroundColor: TOKENS.coral }} className="w-full text-white font-extrabold rounded-2xl py-3 mb-2">
              Continue
            </button>
            <button onClick={() => setMode("choose")} style={{ color: TOKENS.inkSoft }} className="text-sm underline">
              Back
            </button>
          </>
        )}

        {mode === "created" && (
          <>
            <p style={{ color: TOKENS.inkSoft }} className="text-sm mb-4">
              Write this down — enter it on your phone later to see his progress there too.
            </p>
            <div style={{ backgroundColor: TOKENS.blush }} className="rounded-2xl py-4 mb-4">
              <span style={{ color: TOKENS.coral }} className="text-3xl font-extrabold tracking-widest">
                {generated}
              </span>
            </div>
            <button onClick={() => onSubmit(generated)} style={{ backgroundColor: TOKENS.coral }} className="w-full text-white font-extrabold rounded-2xl py-3">
              Start Training
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SwatchButton({ swatchColor, icon, unlocked, selected, cost, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: swatchColor || "#F3EFE1", border: selected ? `3px solid ${TOKENS.ink}` : "3px solid transparent" }}
      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm relative flex-shrink-0"
    >
      {icon && <span className="text-2xl">{icon}</span>}
      {selected && (
        <span style={{ backgroundColor: "#fff" }} className="absolute -top-1.5 -right-1.5 rounded-full p-0.5 shadow">
          <Check size={14} color={TOKENS.jade} />
        </span>
      )}
      {!unlocked && (
        <span style={{ backgroundColor: TOKENS.ink, color: "#fff" }} className="absolute -bottom-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cost}</span>
      )}
    </button>
  );
}

function CustomizeScreen({ progress, belt, onBack, onSave }) {
  const [draft, setDraft] = useState(progress.equipped);
  const chi = progress.totalStars || 0;

  const categories = [
    { key: "skin", label: "Skin Tone", options: Object.keys(SKIN_TONES).map((id) => ({ id, cost: 0 })) },
    { key: "hair", label: "Hair Color", options: SHOP.hair },
    { key: "outfit", label: "Outfit", options: SHOP.outfit },
    { key: "headband", label: "Headband", options: SHOP.headband },
    { key: "weapon", label: "Weapon", options: SHOP.weapon },
    { key: "cape", label: "Cape", options: SHOP.cape },
  ];

  let pendingCost = 0;
  Object.keys(draft).forEach((cat) => {
    if (cat === "skin") return;
    const owned = (progress.unlocked[cat] || []).includes(draft[cat]);
    if (!owned) {
      const item = (SHOP[cat] || []).find((o) => o.id === draft[cat]);
      pendingCost += item ? item.cost : 0;
    }
  });
  const canSave = chi >= pendingCost;

  function pick(category, itemId) {
    setDraft((d) => ({ ...d, [category]: itemId }));
  }

  function handleSave() {
    if (!canSave) return;
    onSave(draft);
    onBack();
  }

  return (
    <div style={{ background: TOKENS.bg, ...DOT_BG, minHeight: "100vh" }} className="p-4 md:p-10">
      <div className="max-w-3xl mx-auto">
        <TempleRoofMotif color={TOKENS.spirit} />
        <div className="flex items-center justify-between mb-4 pt-3">
          <button onClick={onBack} style={{ color: TOKENS.inkSoft }} className="flex items-center gap-1 font-semibold">
            <ArrowLeft size={20} /> Back
          </button>
          <div style={{ backgroundColor: TOKENS.card }} className="flex items-center gap-2 rounded-full px-4 py-2 font-bold shadow-sm">
            <Zap style={{ color: TOKENS.gold }} fill={TOKENS.gold} size={18} />
            <span style={{ color: TOKENS.ink }}>{chi} Chi</span>
          </div>
        </div>

        <div className="flex justify-center mb-4">
          <div style={{ backgroundColor: TOKENS.card }} className="rounded-full p-4 shadow-lg">
            <HeroAvatar loadout={draft} beltColor={belt.color} size={170} />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={!canSave}
          style={{ backgroundColor: canSave ? TOKENS.jade : "#D8CFBA" }}
          className="w-full text-white text-lg font-extrabold rounded-2xl py-4 mb-1 shadow-md active:scale-[0.98] transition-transform"
        >
          {pendingCost > 0 ? `💾 Save Look — ${pendingCost} Chi` : "💾 Save Look — Free"}
        </button>
        {!canSave && <p style={{ color: TOKENS.coral }} className="text-center text-xs font-semibold mb-3">Need {pendingCost - chi} more Chi — try swapping something out</p>}
        <Divider />

        {categories.map((cat) => (
          <div key={cat.key} style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-5 shadow-md mb-4">
            <h3 style={{ color: TOKENS.ink }} className="font-bold mb-3">{cat.label}</h3>
            <div className="flex gap-3 flex-wrap">
              {cat.options.map((opt) => {
                const unlocked = cat.key === "skin" || (progress.unlocked[cat.key] || []).includes(opt.id);
                const isSelected = draft[cat.key] === opt.id;
                const swatchColor = cat.key === "skin" ? SKIN_TONES[opt.id] : cat.key === "weapon" ? null : COLOR_MAPS[cat.key][opt.id];
                const icon = cat.key === "weapon" ? WEAPON_ICON[opt.id] : null;
                return (
                  <SwatchButton key={opt.id} swatchColor={swatchColor} icon={icon} unlocked={unlocked} selected={isSelected} cost={opt.cost || 0} onClick={() => pick(cat.key, opt.id)} />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentGate({ onBack, onSuccess }) {
  const [a] = useState(() => Math.floor(Math.random() * 8) + 3);
  const [b] = useState(() => Math.floor(Math.random() * 8) + 3);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  function check() {
    if (parseInt(input, 10) === a * b) {
      onSuccess();
    } else {
      setError(true);
      setInput("");
      setTimeout(() => setError(false), 1500);
    }
  }

  return (
    <div style={{ background: TOKENS.ink, minHeight: "100vh" }} className="flex items-center justify-center p-4">
      <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
        <Users size={32} style={{ color: TOKENS.inkSoft }} className="mx-auto mb-3" />
        <h2 style={{ color: TOKENS.ink }} className="text-xl font-extrabold mb-1">Parents Only</h2>
        <p style={{ color: TOKENS.inkSoft }} className="text-sm mb-5">
          Quick check — what's {a} × {b}?
        </p>
        <input
          type="number"
          inputMode="numeric"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ borderColor: error ? TOKENS.coral : "#E8DDCB" }}
          className="w-full text-center text-2xl font-bold border-2 rounded-2xl py-3 mb-4 outline-none"
          placeholder="?"
        />
        {error && (
          <p style={{ color: TOKENS.coral }} className="text-xs font-semibold mb-3">
            Not quite — try again
          </p>
        )}
        <button onClick={check} style={{ backgroundColor: TOKENS.coral }} className="w-full text-white font-extrabold rounded-2xl py-3 mb-2">
          Enter
        </button>
        <button onClick={onBack} style={{ color: TOKENS.inkSoft }} className="text-sm underline">
          Back to app
        </button>
      </div>
    </div>
  );
}

function ParentView({ progress, familyCode, onBack, onChangeFamilyCode, onUpdateEnabledUnits, onReset }) {
  const masteredCount = masteredCountOf(progress);
  const learnedCount = Object.keys(progress.words || {}).length;
  const history = progress.history || [];
  const last14 = history.slice(-14);
  const chartData = last14.map((h) => ({ day: h.date.slice(5), Reviewed: h.reviewed, Chi: h.chi }));
  const totalReviewed = history.reduce((s, h) => s + h.reviewed, 0);
  const totalCorrect = history.reduce((s, h) => s + h.correct, 0);
  const accuracy = totalReviewed > 0 ? Math.round((totalCorrect / totalReviewed) * 100) : null;
  const bossWinsCount = Object.keys(progress.bossHistory || {}).length;
  const [editingCode, setEditingCode] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const effectiveEnabled = progress.enabledUnits && progress.enabledUnits.length > 0 ? progress.enabledUnits : ALL_UNITS;

  function toggleUnit(unit) {
    const isOn = effectiveEnabled.includes(unit);
    let next;
    if (isOn) {
      next = effectiveEnabled.filter((u) => u !== unit);
      if (next.length === 0) return; // always keep at least one chapter active
    } else {
      next = [...effectiveEnabled, unit];
    }
    onUpdateEnabledUnits(next.length === ALL_UNITS.length ? null : next);
  }

  function saveCode() {
    const code = codeInput.trim();
    if (code.length >= 4) {
      onChangeFamilyCode(code);
      setEditingCode(false);
    }
  }

  return (
    <div style={{ background: TOKENS.bg, ...DOT_BG, minHeight: "100vh" }} className="p-4 md:p-10">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} style={{ color: TOKENS.inkSoft }} className="flex items-center gap-1 font-semibold">
            <ArrowLeft size={20} /> Back
          </button>
          <span style={{ color: TOKENS.ink, fontFamily: FONT }} className="text-xl font-extrabold flex items-center gap-2">
            <Users size={20} /> Parent Dashboard
          </span>
        </div>

        {familyCode && (
          <div style={{ backgroundColor: TOKENS.spirit }} className="rounded-2xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: TOKENS.spiritLight }} className="text-xs font-semibold">
                  Family Code — enter this on your phone to sync
                </p>
                <p style={{ color: "#fff" }} className="text-2xl font-extrabold tracking-widest">
                  {familyCode}
                </p>
              </div>
              {editingCode ? (
                <Users size={28} color="#fff" />
              ) : (
                <button
                  onClick={() => { setCodeInput(""); setEditingCode(true); }}
                  style={{ color: "#fff" }}
                  className="text-xs font-semibold underline underline-offset-2 opacity-90"
                >
                  Change
                </button>
              )}
            </div>
            {editingCode && (
              <>
                <div className="mt-3 flex items-center gap-2">
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    maxLength={8}
                    placeholder="e.g. K7P2XQ"
                    style={{ color: TOKENS.ink }}
                    className="flex-1 rounded-xl px-3 py-2 text-sm font-semibold bg-white outline-none"
                  />
                  <button onClick={saveCode} style={{ backgroundColor: TOKENS.gold, color: TOKENS.ink }} className="rounded-xl px-4 py-2 text-sm font-bold">
                    Save
                  </button>
                  <button onClick={() => setEditingCode(false)} style={{ color: TOKENS.spiritLight }} className="text-sm font-semibold">
                    Cancel
                  </button>
                </div>
                <p style={{ color: TOKENS.spiritLight }} className="text-xs mt-2 opacity-90">
                  Switches this device to a different code — an existing code syncs with it, a new one starts fresh.
                </p>
              </>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div style={{ backgroundColor: TOKENS.card }} className="rounded-2xl p-4 text-center shadow-sm">
            <Flame style={{ color: TOKENS.coral }} className="mx-auto mb-1" size={22} />
            <p style={{ color: TOKENS.ink }} className="text-xl font-extrabold">{progress.streak || 0}</p>
            <p style={{ color: TOKENS.inkSoft }} className="text-xs">Day streak</p>
          </div>
          <div style={{ backgroundColor: TOKENS.card }} className="rounded-2xl p-4 text-center shadow-sm">
            <span className="text-xl">🥋</span>
            <p style={{ color: TOKENS.ink }} className="text-xl font-extrabold">
              {masteredCount}/{learnedCount}
            </p>
            <p style={{ color: TOKENS.inkSoft }} className="text-xs">Mastered</p>
          </div>
          <div style={{ backgroundColor: TOKENS.card }} className="rounded-2xl p-4 text-center shadow-sm">
            <span className="text-xl">🎯</span>
            <p style={{ color: TOKENS.ink }} className="text-xl font-extrabold">{accuracy !== null ? `${accuracy}%` : "—"}</p>
            <p style={{ color: TOKENS.inkSoft }} className="text-xs">Accuracy</p>
          </div>
          <div style={{ backgroundColor: TOKENS.card }} className="rounded-2xl p-4 text-center shadow-sm">
            <span className="text-xl">🏆</span>
            <p style={{ color: TOKENS.ink }} className="text-xl font-extrabold">{bossWinsCount}</p>
            <p style={{ color: TOKENS.inkSoft }} className="text-xs">Boss medals</p>
          </div>
        </div>

        <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-5 shadow-md mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ color: TOKENS.ink }} className="font-bold">Practice chapters</h3>
            {progress.enabledUnits && (
              <button onClick={() => onUpdateEnabledUnits(null)} style={{ color: TOKENS.spirit }} className="text-xs font-semibold underline underline-offset-2">
                Select all
              </button>
            )}
          </div>
          <p style={{ color: TOKENS.inkSoft }} className="text-xs mb-3">
            Choose which lessons new words and reviews are drawn from — handy for focusing on chapters before a school test.
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_UNITS.map((unit) => {
              const active = effectiveEnabled.includes(unit);
              return (
                <button
                  key={unit}
                  onClick={() => toggleUnit(unit)}
                  style={{ backgroundColor: active ? TOKENS.jade : TOKENS.bg, color: active ? "#fff" : TOKENS.inkSoft }}
                  className="rounded-full px-3 py-1.5 text-xs font-bold"
                >
                  {unit.replace("Lesson ", "L")}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-5 shadow-md mb-6">
          <h3 style={{ color: TOKENS.ink }} className="font-bold mb-4">
            Practice history {last14.length ? `(last ${last14.length} active day${last14.length === 1 ? "" : "s"})` : ""}
          </h3>
          {chartData.length === 0 ? (
            <p style={{ color: TOKENS.inkSoft }} className="text-sm text-center py-8">
              No sessions completed yet — this fills in once he starts practicing.
            </p>
          ) : (
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0E6D2" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: TOKENS.inkSoft }} />
                  <YAxis tick={{ fontSize: 11, fill: TOKENS.inkSoft }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 12 }} />
                  <Bar dataKey="Reviewed" fill={TOKENS.jade} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Chi" fill={TOKENS.gold} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-5 shadow-md mb-6">
          <h3 style={{ color: TOKENS.ink }} className="font-bold mb-3">About this data</h3>
          <p style={{ color: TOKENS.inkSoft }} className="text-sm leading-relaxed">
            "Reviewed" counts characters answered per day; "Chi" is points earned. Progress is saved on this device only — a skipped day just won't show a bar. Words are currently drawn from Lessons 1–14 of the official MOE Primary 1 character list ({WORDS.length} words so far).
          </p>
        </div>

        <div style={{ backgroundColor: TOKENS.card, border: `2px solid ${TOKENS.coral}` }} className="rounded-3xl p-5 shadow-md">
          <h3 style={{ color: TOKENS.coralDark }} className="font-bold mb-2">Danger zone</h3>
          <p style={{ color: TOKENS.inkSoft }} className="text-sm leading-relaxed mb-4">
            Permanently erase all progress for this Family Code — every mastered character, streak, Chi, and boss medal. This cannot be undone.
          </p>
          <button onClick={() => setShowResetConfirm(true)} style={{ backgroundColor: TOKENS.blush, color: TOKENS.coralDark }} className="font-bold rounded-2xl px-5 py-2.5 text-sm">
            Reset all progress
          </button>
        </div>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(36,28,21,0.6)" }} onClick={() => setShowResetConfirm(false)}>
          <div style={{ backgroundColor: TOKENS.card, borderTop: `6px solid ${TOKENS.coral}` }} className="rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-4xl mb-3">⚠️</p>
            <h3 style={{ color: TOKENS.ink }} className="text-xl font-extrabold mb-2">Reset everything?</h3>
            <p style={{ color: TOKENS.inkSoft }} className="text-sm leading-relaxed mb-6">
              This permanently erases all progress for this Family Code — mastered characters, streak, Chi, and boss medals. There is no undo.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowResetConfirm(false)} style={{ backgroundColor: "#F3EFE1", color: TOKENS.ink }} className="flex-1 font-bold rounded-2xl py-3">
                Cancel
              </button>
              <button
                onClick={() => { onReset(); setShowResetConfirm(false); }}
                style={{ backgroundColor: TOKENS.coral }}
                className="flex-1 text-white font-bold rounded-2xl py-3"
              >
                Yes, reset everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ListeningDash({ words, onComplete }) {
  const pool = words.slice(0, Math.min(6, words.length));
  const [idx, setIdx] = useState(0);
  const [choices, setChoices] = useState([]);
  const [picked, setPicked] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const correctRef = useRef(0);
  const word = pool[idx];

  useEffect(() => {
    if (!word) return;
    const distractors = shuffle(WORDS.filter((w) => w.pinyin !== word.pinyin)).slice(0, 2); // homophones sound identical
    setChoices(shuffle([word, ...distractors]));
    setPicked(null);
    setShowResult(false);
    const t = setTimeout(() => speak(word.hanzi), 400);
    return () => clearTimeout(t);
  }, [idx]);

  if (!word) return null;

  function choose(opt) {
    if (showResult) return;
    setPicked(opt.id);
    setShowResult(true);
    if (opt.id === word.id) correctRef.current += 1;
    setTimeout(() => {
      const next = idx + 1;
      if (next < pool.length) setIdx(next);
      else onComplete(correctRef.current * 15);
    }, 900);
  }

  return (
    <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-6 md:p-10 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <span style={{ color: TOKENS.inkSoft }} className="text-sm font-semibold flex items-center gap-1">
          <Headphones size={14} /> Listening Dash
        </span>
        <span style={{ color: TOKENS.inkSoft }} className="text-sm">
          {idx + 1} / {pool.length}
        </span>
      </div>
      <div className="text-center my-8">
        <button
          onClick={() => speak(word.hanzi)}
          style={{ backgroundColor: TOKENS.sky }}
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-md active:scale-95 transition-transform"
        >
          <Volume2 size={40} color="#fff" />
        </button>
        <p style={{ color: TOKENS.inkSoft }} className="mt-3 text-sm font-semibold">
          Tap to hear it again
        </p>
      </div>
      <p style={{ color: TOKENS.inkSoft }} className="text-center mb-4 font-semibold">
        Which spirit did you hear?
      </p>
      <div className="grid grid-cols-3 gap-3">
        {choices.map((opt) => {
          let bg = "#F3EFE1",
            color = TOKENS.ink;
          if (showResult && opt.id === word.id) {
            bg = TOKENS.jadeLight;
            color = TOKENS.jade;
          } else if (showResult && opt.id === picked) {
            bg = "#FBE3DF";
            color = TOKENS.coralDark;
          }
          return (
            <button key={opt.id} onClick={() => choose(opt)} style={{ backgroundColor: bg, color }} className="rounded-2xl py-5 text-3xl font-bold shadow-sm active:scale-[0.98] transition-transform">
              {opt.hanzi}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SpeedRound({ words, onComplete }) {
  const pool = words.slice(0, Math.min(6, words.length));
  const DURATION = 6000;
  const [idx, setIdx] = useState(0);
  const [question, setQuestion] = useState({ choices: [] });
  const [picked, setPicked] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const chiRef = useRef(0);
  const startRef = useRef(Date.now());
  const rafRef = useRef(null);
  const word = pool[idx];

  useEffect(() => {
    if (!word) return;
    setQuestion(makeQuestion(word, WORDS, "meaning"));
    setPicked(null);
    setShowResult(false);
    startRef.current = Date.now();
    setTimeLeft(DURATION);
    function tick() {
      const elapsed = Date.now() - startRef.current;
      const remaining = Math.max(DURATION - elapsed, 0);
      setTimeLeft(remaining);
      if (remaining <= 0) handleTimeout();
      else rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [idx]);

  if (!word) return null;

  function advance() {
    cancelAnimationFrame(rafRef.current);
    const next = idx + 1;
    if (next < pool.length) setIdx(next);
    else onComplete(chiRef.current);
  }

  function handleTimeout() {
    setShowResult((sr) => {
      if (!sr) setTimeout(advance, 700);
      return true;
    });
  }

  function choose(opt) {
    if (showResult) return;
    cancelAnimationFrame(rafRef.current);
    setPicked(opt);
    setShowResult(true);
    if (opt === question.answer) {
      const speedBonus = Math.round((timeLeft / DURATION) * 15);
      chiRef.current += 10 + speedBonus;
    }
    setTimeout(advance, 700);
  }

  const pct = (timeLeft / DURATION) * 100;

  return (
    <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-6 md:p-10 shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <span style={{ color: TOKENS.inkSoft }} className="text-sm font-semibold flex items-center gap-1">
          <Timer size={14} /> Lightning Round
        </span>
        <span style={{ color: TOKENS.inkSoft }} className="text-sm">
          {idx + 1} / {pool.length}
        </span>
      </div>
      <div style={{ backgroundColor: "#F0E6D2" }} className="h-2 rounded-full overflow-hidden mb-6">
        <div style={{ backgroundColor: pct < 30 ? TOKENS.coral : TOKENS.gold, width: `${pct}%`, transition: "width 0.05s linear" }} className="h-full rounded-full" />
      </div>
      <div className="text-center mb-6">
        <button onClick={() => speak(word.hanzi)} className="inline-flex flex-col items-center gap-1">
          <span style={{ color: TOKENS.ink }} className="text-7xl font-bold">
            {word.hanzi}
          </span>
          <span style={{ color: TOKENS.inkSoft }} className="text-base flex items-center gap-1">
            <Volume2 size={14} />
            {word.pinyin}
          </span>
        </button>
      </div>
      <div className="grid gap-3">
        {question.choices.map((opt) => {
          let bg = "#F3EFE1",
            color = TOKENS.ink;
          if (showResult && opt === question.answer) {
            bg = TOKENS.jadeLight;
            color = TOKENS.jade;
          } else if (showResult && opt === picked) {
            bg = "#FBE3DF";
            color = TOKENS.coralDark;
          }
          return (
            <button key={opt} onClick={() => choose(opt)} style={{ backgroundColor: bg, color }} className="rounded-2xl py-4 text-lg font-bold shadow-sm active:scale-[0.98] transition-transform">
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MatchGame({ words, onComplete }) {
  const pairs = words.slice(0, Math.min(6, words.length));
  const [matchMode] = useState(() => (Math.random() < 0.5 ? "meaning" : "pinyin"));
  const [hanziDeck] = useState(() => shuffle(pairs.map((w) => ({ key: w.id + "-h", id: w.id, label: w.hanzi }))));
  const [meaningDeck] = useState(() => shuffle(pairs.map((w) => ({ key: w.id + "-m", id: w.id, label: matchMode === "meaning" ? w.meaning : w.pinyin }))));
  const [selectedHanzi, setSelectedHanzi] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(null);

  function pickHanzi(item) { if (matched.includes(item.id)) return; setSelectedHanzi(item); }
  function pickMeaning(item) {
    if (!selectedHanzi || matched.includes(item.id)) return;
    if (item.id === selectedHanzi.id) {
      const newMatched = [...matched, item.id];
      setMatched(newMatched);
      setSelectedHanzi(null);
      if (newMatched.length === pairs.length) setTimeout(() => onComplete(25), 500);
    } else {
      setWrongFlash(item.id);
      setTimeout(() => setWrongFlash(null), 400);
      setSelectedHanzi(null);
    }
  }

  return (
    <div style={{ backgroundColor: TOKENS.card }} className="rounded-3xl p-6 md:p-10 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <span style={{ color: TOKENS.inkSoft }} className="text-sm font-semibold">⚡ Final Strike Combo</span>
        <span style={{ color: TOKENS.inkSoft }} className="text-sm">{matched.length} / {pairs.length}</span>
      </div>
      <p style={{ color: TOKENS.inkSoft }} className="text-center mb-5 font-semibold">Tap a spirit, then its {matchMode === "meaning" ? "meaning" : "pinyin"} to strike!</p>
      <div className="grid grid-cols-2 gap-6">
        <div className="grid gap-3">
          {hanziDeck.map((item) => (
            <button key={item.key} disabled={matched.includes(item.id)} onClick={() => pickHanzi(item)}
              style={{
                backgroundColor: matched.includes(item.id) ? TOKENS.jadeLight : selectedHanzi?.id === item.id ? TOKENS.coral : TOKENS.blush,
                color: matched.includes(item.id) ? TOKENS.jade : selectedHanzi?.id === item.id ? "#fff" : TOKENS.ink,
                opacity: matched.includes(item.id) ? 0.5 : 1,
              }}
              className="rounded-2xl py-4 text-2xl font-bold shadow-sm transition-transform active:scale-95">
              {item.label}
            </button>
          ))}
        </div>
        <div className="grid gap-3">
          {meaningDeck.map((item) => (
            <button key={item.key} disabled={matched.includes(item.id)} onClick={() => pickMeaning(item)}
              style={{
                backgroundColor: matched.includes(item.id) ? TOKENS.jadeLight : wrongFlash === item.id ? "#FBE3DF" : "#F3EFE1",
                color: matched.includes(item.id) ? TOKENS.jade : TOKENS.ink,
                opacity: matched.includes(item.id) ? 0.5 : 1,
              }}
              className="rounded-2xl py-4 text-base md:text-lg font-bold shadow-sm transition-transform active:scale-95">
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
