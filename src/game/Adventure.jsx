import { useEffect, useRef, useState } from "react";
import { Volume2, ArrowLeft } from "lucide-react";
import { createWorld } from "./world.js";
import { makeQuestion, wordPool, shuffle } from "./quiz.js";

const HP = 3;
const fullHP = () => [HP, HP, HP];
const btn = "rounded-full font-extrabold shadow-lg border-4 border-[#3A2430] active:scale-95";

export default function Adventure({ words, progress, belt, speak, onExit }) {
  const holder = useRef(null);
  const world = useRef(null);
  const deck = useRef([]);
  const timer = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hp, setHp] = useState(HP);
  const [monsterHp, setMonsterHp] = useState(fullHP);
  const [quiz, setQuiz] = useState(null); // { ...question, monster, picked }
  const [end, setEnd] = useState(null); // "win" | "lose"

  useEffect(() => {
    let gone = false;
    createWorld(holder.current, belt)
      .then((w) => { if (gone) return w.destroy(); world.current = w; setReady(true); })
      .catch(() => setFailed(true));
    return () => { gone = true; clearTimeout(timer.current); world.current?.destroy(); world.current = null; };
  }, []);

  function nextWord() {
    if (!deck.current.length) deck.current = shuffle(wordPool(words, progress));
    return deck.current.pop();
  }

  function attack() {
    if (!ready || quiz || end) return;
    const monster = world.current.attack();
    if (monster === null) return;
    world.current.setPaused(true);
    const q = makeQuestion(nextWord(), words);
    if (q.mode === "meaning") speak(q.word.hanzi); // pinyin questions stay silent: audio gives the answer away
    setQuiz({ ...q, monster, picked: null });
  }

  function choose(picked) {
    if (quiz.picked !== null) return;
    const right = picked === quiz.answer;
    setQuiz({ ...quiz, picked });
    const i = quiz.monster;
    const left = monsterHp.map((v, j) => (j === i && right ? v - 1 : v));
    const heroLeft = right ? hp : hp - 1;
    if (right) { world.current.hit(i, left[i] === 0); setMonsterHp(left); }
    else { world.current.hurt(); setHp(heroLeft); }
    // longer pause on a miss so the right answer can be read
    timer.current = setTimeout(() => {
      setQuiz(null);
      if (left.every((v) => v === 0)) setEnd("win");
      else if (heroLeft === 0) setEnd("lose");
      else world.current.setPaused(false);
    }, right ? 900 : 2200);
  }

  function restart() {
    setHp(HP); setMonsterHp(fullHP()); setEnd(null);
    world.current.reset();
    world.current.setPaused(false);
  }

  return (
    <div className="fixed inset-0 overflow-hidden select-none touch-none bg-[#8FCFC6] text-[#3A2430]">
      <div ref={holder} className="absolute inset-0" />

      <div className="absolute top-3 left-3 right-3 flex justify-between items-center pointer-events-none">
        <button onClick={onExit} aria-label="Back to village" className={`${btn} pointer-events-auto bg-[#FFFBF0] p-3`}><ArrowLeft /></button>
        <span className="rounded-full bg-[#FFFBF0] px-4 py-2 text-xl" aria-label={`${hp} hearts left`}>{"❤️".repeat(hp) + "🖤".repeat(HP - hp)}</span>
        <span className="rounded-full bg-[#FFFBF0] px-4 py-2 font-bold">👻 {monsterHp.filter(Boolean).length} left</span>
      </div>

      {!ready && <p className="absolute inset-0 grid place-items-center text-xl font-bold">{failed ? "The adventure could not load. Go back and try again." : "Loading…"}</p>}

      {ready && !quiz && !end && (
        <div className="absolute bottom-6 right-6 flex gap-4" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
          <button onPointerDown={() => world.current.jump()} onClick={(e) => e.detail === 0 && world.current.jump()} className={`${btn} w-24 h-24 bg-[#2FA9E0] text-white`}>Jump</button>
          <button onClick={attack} className={`${btn} w-28 h-28 bg-[#E8402F] text-white text-lg`}>Attack</button>
        </div>
      )}

      {quiz && (
        <div role="dialog" aria-label="Attack question" className="absolute inset-0 grid place-items-center p-4 bg-black/30">
          <div className="w-full max-w-md rounded-3xl bg-[#FFFDF7] p-6 text-center shadow-2xl">
            <p className="text-sm font-bold mb-1">Monster {"●".repeat(monsterHp[quiz.monster])}{"○".repeat(HP - monsterHp[quiz.monster])}</p>
            <p className="text-7xl font-bold">{quiz.word.hanzi}</p>
            {(quiz.mode === "meaning" || quiz.picked !== null) && (
              <button onClick={() => speak(quiz.word.hanzi)} className="inline-flex items-center gap-1 py-2">
                <Volume2 size={18} /> {quiz.word.pinyin}
              </button>
            )}
            <p className="font-semibold mb-3">{quiz.mode === "meaning" ? "What does it mean?" : "Which pinyin matches?"}</p>
            <div className="grid gap-3">
              {quiz.choices.map((c) => {
                const done = quiz.picked !== null;
                const look = done && c === quiz.answer ? "bg-[#D8F3E6] text-[#159A63]" : done && c === quiz.picked ? "bg-[#FBE3DF] text-[#C42D1E]" : "bg-[#F3EFE1]";
                return <button key={c} onClick={() => choose(c)} className={`rounded-2xl py-4 text-xl font-bold ${look}`}>{c}{done && c === quiz.answer ? " ✓" : done && c === quiz.picked ? " ✗" : ""}</button>;
              })}
            </div>
          </div>
        </div>
      )}

      {end && (
        <div role="dialog" className="absolute inset-0 grid place-items-center p-4 bg-black/30">
          <div className="rounded-3xl bg-[#FFFDF7] p-8 text-center shadow-2xl">
            <p className="text-6xl mb-2">{end === "win" ? "🏆" : "🏯"}</p>
            <p className="text-2xl font-extrabold mb-5">{end === "win" ? "All spirits defeated!" : "Back to the village to rest"}</p>
            <div className="flex gap-3 justify-center">
              <button onClick={restart} className={`${btn} bg-[#E8402F] text-white px-6 py-3`}>Play again</button>
              <button onClick={onExit} className={`${btn} bg-[#FFFBF0] px-6 py-3`}>Go home</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
