// Behind the 福 button: a job at home, a visit to a friend or a lantern riddle, whichever today has for him; then what he keeps.
import { useEffect, useMemo, useState } from "react";
import { hero, FRIENDS } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { packetArt } from "../art/food.js";
import { houseScene } from "../art/house.js";
import { livingRoom } from "../art/furniture.js";
import { villageScene, raysArt } from "../art/scenes.js";
import { lit } from "../art/stages.js";
import { atTime } from "../art/time.js";
import { broom, fu, goatLantern, oranges, redLantern } from "../art/newyear.js";
import { sayOf } from "../words.js";
import { addDays, todayStr } from "../dates.js";
import { shuffle } from "./quiz.js";
import { areaOf } from "./quests.js";
import { FESTIVE } from "./rules.js";
import { JOBS, NEW_YEAR, RIDDLES_ON, RIDDLE_COUNT, jobsDone, nextJob, riddlesDone, riddlesLeft, taskOn, visitFor, won } from "./newyear.js";
import { had } from "./House.jsx";
import { HouseDeco, StreetLamps } from "./Festive.jsx";
import { useNumberKeys } from "./Question.jsx";
import { play, fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Grid, Listen, plainZh, useTime } from "./ui.jsx";

const LAMP = redLantern(), BIG_LAMP = LAMP.replace('viewBox="-60 -74 120 170"', 'viewBox="-60 -56 120 116"').replace("M0 -74 V-46", "M0 -66 V-46");
const HomeButton = ({ onClick, jade }) => <button className={"btn" + (jade ? " jade" : "")} onClick={onClick}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>;

// One right answer among three. A wrong tap only takes that one away, so he can read again; onRight fires once.
export function useChoice(choices, right, onRight) {
  const [order] = useState(() => shuffle(choices)), [wrong, setWrong] = useState([]), [done, setDone] = useState(false);
  function choose(c) {
    if (done || wrong.includes(c)) return;
    play(c === right ? "right" : "wrong");
    if (c !== right) return setWrong([...wrong, c]);
    setDone(true);
    onRight();
  }
  useNumberKeys(order, choose);
  return { done, missed: wrong.length > 0, list: order.map((c, i) => ({ c, props: { disabled: wrong.includes(c), "aria-keyshortcuts": i + 1, onClick: () => choose(c) }, mark: done && c === right ? " good" : wrong.includes(c) ? " bad" : "" })) };
}

function Job({ job, progress, look, speak, onDo, onNext, onWear, onExit }) {
  const time = useTime(), today = todayStr(), robe = FESTIVE.find((f) => f.won === "jobs");
  const scene = useMemo(() => houseScene(had(progress), time), [time]);
  const pictures = useMemo(() => ({ broom: broom(), lantern: LAMP, fu: fu(), fruit: oranges(), clothes: hero({ ...look, weapon: "none", outfit: robe.id }) }), []);
  const { done, missed, list } = useChoice(useMemo(() => [job.id, ...shuffle(JOBS.map((j) => j.id).filter((id) => id !== job.id)).slice(0, 2)], []), job.id, () => { onDo("job:" + job.id); play("master", 0.4); });
  const all = done && won(progress).jobs, finished = jobsDone(progress), more = done && nextJob(today, progress);
  const kid = useMemo(() => hero({ ...look, weapon: "none", ...(done && { pose: "jump" }), ...(all && { outfit: robe.id }) }), [done, all]);
  const say = () => speak(plainZh(job.zh));
  return (
    <Stage art={scene}>
      <HouseDeco progress={progress} />
      <Art svg={kid} style={{ left: 380, top: 470, width: 230 }} />
      {look.pet && <Art svg={petOf(look.pet).draw(done ? "happy" : "idle")} style={{ left: 210, top: 640, width: 120 }} />}
      <Back onClick={onExit} style={{ left: 20, top: 20 }} />
      <div className="sign now" style={{ left: 96, top: 10 }}><Zh t="过 guò|新 xīn|年 nián" /><b>Get ready</b></div>
      <div className="case ny-job" style={{ left: 636, top: 60, width: 516 }}>
        <Zh t={job.zh} /><b role="status">{all ? "All done! The New Year clothes are yours." : done ? "Well done!" : missed ? "Not that one. Read it again." : "Read it, then tap the right thing"}</b>
        <div className="picks">{list.map(({ c, props, mark }) => <button key={c} className={mark} aria-label={JOBS.find((j) => j.id === c).en} {...props}><Art svg={pictures[c]} /></button>)}</div>
        <div className="row">{!done ? <Listen onClick={say} /> : <>
          {all && <button className="btn" onClick={() => { onWear(robe.slot, robe.id); onExit(); }}><Zh t="穿 chuān|上 shàng" /><b>Wear them</b></button>}
          {more && <button className="btn" onClick={onNext}><Zh t="下 xià|一 yí|个 gè" /><b>Next job</b></button>}
          <HomeButton onClick={onExit} jade={all || more} /></>}</div>
        <ol>{JOBS.map((j, i) => <li key={j.id} className={finished.includes(j.id) ? "got" : j === job ? "now" : ""}><Art svg={pictures[j.id]} /><b>{finished.includes(j.id) ? "✓" : i + 1}</b></li>)}</ol>
        <p>One job a day. Missed one? Catch up any day.</p>
      </div>
    </Stage>
  );
}

function Visit({ progress, look, speak, onPay, onExit }) {
  const [{ today, friend, ask, say, wish, next }] = useState(() => { const today = todayStr(), day = addDays(today, 1); return { today, ...visitFor(today, progress), next: visitFor(day, progress)?.friend.en }; });
  const area = areaOf(friend.id), [paid, setPaid] = useState(null), [open, setOpen] = useState(false);
  const art = useMemo(() => ({ scene: lit(villageScene(area.type), area.type), friend: FRIENDS[friend.id](), rays: raysArt(), packet: packetArt("open") }), []);
  const kid = useMemo(() => hero({ ...look, weapon: "none", pose: open ? "jump" : "idle" }), [open]);
  const { done, missed, list } = useChoice(say, say[0], () => { setPaid(onPay(today)); speak(plainZh(say[0])); });
  useEffect(() => { if (!done) return; const t = setTimeout(() => { setOpen(true); play("coin"); play("master", 0.3); speak(plainZh(wish[0])); }, 1500); return () => clearTimeout(t); }, [done]);
  useEffect(() => speak("新年好！"), []);
  return (
    <Stage art={art.scene}>
      {open && <Art svg={art.rays} style={{ left: -360, top: -500, width: 1900, opacity: 0.8 }} />}
      <StreetLamps />
      <Art svg={art.friend} style={{ left: 40, top: 352, width: 300 }} />
      <Art svg={kid} className="mirrored" style={{ left: 895, top: open ? 350 : 390, width: 265 }} />
      <div className="talk" style={{ left: 190, top: open ? 200 : 226, transform: "translateX(-50%)", width: "max-content" }}><Zh t={open ? wish[0] : "新 xīn|年 nián|好 hǎo|！"} />{open && <b>{wish[1]}</b>}</div>
      {!open ? <>
        <Back onClick={onExit} style={{ left: 20, top: 110 }} />
        <Scroll style={{ left: 350, top: 76, width: 500, boxSizing: "border-box" }}>
          <Zh t="你 nǐ|说 shuō|什 shén|么 me|？" /><b>{ask.replace("NAME", friend.en)}</b>
          <div className="ny-says">{list.map(({ c, props, mark }) => <button key={c} className={"opt" + mark} {...props}><Zh t={c} /></button>)}</div>
          <p role="status">{missed && !done ? "Not that one. Try again!" : "\u00a0"}</p>
          <Listen onClick={() => list.forEach(({ c }) => speak(plainZh(c)))} />
        </Scroll>
      </> : (
        <div className="case ny-pay" style={{ left: 370, top: 90, width: 460 }}>
          <Zh t={`谢 xiè|谢 xie|${friend.zh}|！`} /><b>A red packet from {friend.en}</b>
          <Art svg={art.packet} />
          <div className="earned" role="status"><Coin /> +{paid} Jin</div>
          <p>On top of the daily limit. {next ? `Tomorrow, ${next} invites you!` : "Tomorrow: lantern riddles!"}</p>
          <div className="row"><HomeButton onClick={onExit} /></div>
        </div>
      )}
    </Stage>
  );
}

function Riddle({ riddle: { word, clue, en, choices }, nth, speak, onSolve, onNext }) {
  const { done, missed, list } = useChoice(choices, word.hanzi, () => { onSolve("riddle:" + word.hanzi); speak(sayOf(word)); });
  useEffect(() => { if (!done) return; const t = setTimeout(onNext, 2200); return () => clearTimeout(t); }, [done]);
  const say = () => speak(plainZh(clue));
  useEffect(say, []);
  return (
    <>
      <div className="sign now" style={{ left: 270, top: 20, width: 210 }}><Zh t="灯 dēng|谜 mí" /><b>Lantern riddle {nth} of {RIDDLE_COUNT}</b></div>
      <Art svg={BIG_LAMP} style={{ left: 300, top: 86, width: 580 }} />
      <div className="ny-paper" style={{ left: 400, top: 236, width: 380 }}>
        <Zh t={clue} /><Zh t="这 zhè|是 shì|什 shén|么 me|字 zì|？" />
        <b role="status">{done ? `Yes! ${word.hanzi} ${word.pinyin}` : missed ? `Not that one. ${en}` : `${en} Which character is it?`}</b>
      </div>
      <div style={{ left: 810, top: 700 }}><Listen onClick={say} /></div>
      <div className="tiles3 ny-tiles" style={{ left: 380, top: 640, width: 420 }}>{list.map(({ c, props, mark }) => <button key={c} className={"tile3" + mark} {...props}><Grid hanzi={c} size={108} /></button>)}</div>
    </>
  );
}

function Riddles({ progress, look, speak, onSolve, onNext, onExit }) {
  const [left] = useState(() => riddlesLeft(progress)), [at, setAt] = useState(0), solved = riddlesDone(progress).length;
  const art = useMemo(() => ({ night: atTime(villageScene("home"), "night"), kid: hero({ ...look, weapon: "none" }), on: redLantern("✓") }), []);
  return (
    <Stage art={art.night}>
      {[[36, 20, 90], [150, 0, 70], [900, 10, 76], [990, 0, 70], [1072, 26, 92]].map(([x, top, width], i) => <Art key={x} svg={i < solved ? art.on : LAMP} style={{ left: x, top, width }} />)}
      <Art svg={art.kid} className="mirrored" style={{ left: 20, top: 420, width: 270 }} />
      {look.pet && <Art svg={petOf(look.pet).draw("happy")} style={{ left: 246, top: 640, width: 120 }} />}
      <Riddle key={at} riddle={left[at]} nth={RIDDLE_COUNT - left.length + at + 1} speak={speak} onSolve={onSolve} onNext={() => (at + 1 < left.length ? setAt(at + 1) : onNext())} />
      <Back onClick={onExit} style={{ left: 20, top: 150 }} />
    </Stage>
  );
}

// what comes next, once today's part is done
function comingUp(today, progress) {
  if (nextJob(today, progress)) return "There are still jobs to do at home. Tap 福 again!";
  if (today >= RIDDLES_ON) return "Happy New Year! See you next year.";
  const next = visitFor(addDays(today, 1), progress);
  if (next) return today < NEW_YEAR ? `Tomorrow is New Year! ${next.friend.en} invites you.` : `Tomorrow, ${next.friend.en} invites you!`;
  if (today >= NEW_YEAR) return "Tomorrow: lantern riddles!";
  return jobsDone(progress).length < JOBS.length ? "The next job comes tomorrow." : "New Year is on 6 February. Then you visit your friends!";
}

function Keeps({ progress, look, speak, fresh, onExit }) {
  const time = useTime(), has = won(progress), room = useMemo(() => livingRoom(progress.room || {}, time, false), [time]);
  const things = useMemo(() => [["jobs", hero({ ...look, weapon: "none", outfit: "newyear" }), "New Year clothes", `${jobsDone(progress).length} of ${JOBS.length} jobs at home`], ["nian", hero({ ...look, weapon: "none", headband: "goat" }), "Goat hat", "Chase Nian away, 5 to 7 February"], ["riddles", goatLantern(), "Goat lantern", `${riddlesDone(progress).length} of ${RIDDLE_COUNT} riddles, 20 and 21 February`]], []);
  useEffect(() => { if (fresh) fanfare(); speak("羊年快乐！"); }, []);
  return (
    <Stage art={room}>
      {has.riddles && <Art svg={things[2][1]} style={{ left: 708, top: 32, width: 180 }} />}
      <Art svg={LAMP} style={{ left: 390, top: 0, width: 62 }} /><Art svg={LAMP} style={{ left: 1100, top: 0, width: 62 }} />
      <Art svg={useMemo(() => hero({ ...look, weapon: "none", pose: "jump" }), [])} style={{ left: 480, top: 390, width: 320 }} />
      {look.pet && <Art svg={petOf(look.pet).draw("happy")} style={{ left: 800, top: 610, width: 140 }} />}
      <Back onClick={onExit} style={{ left: 20, top: 20 }} />
      <div className="sign now" style={{ left: 96, top: 14, width: 270 }}><Zh t="羊 yáng|年 nián|快 kuài|乐 lè|！" /><b>Happy Year of the Goat!</b></div>
      <div className="case ny-keeps" style={{ left: 40, top: 190, width: 400 }}>
        <b>{fresh ? "The goat lantern is yours!" : "Yours to keep"}</b>
        {things.map(([id, art, name, how]) => <div key={id} className={has[id] ? "" : "none"}><Art svg={art} /><span><b>{name}{has[id] ? " ✓" : ""}</b><small>{has[id] ? (id === "riddles" ? "In your living room" : "In your wardrobe") : how}</small></span></div>)}
        <p role="status">{comingUp(todayStr(), progress)}</p>
        <div className="row"><HomeButton onClick={onExit} /></div>
      </div>
    </Stage>
  );
}

// onDo saves a part he has done; onPay saves a visit and gives back the Jin it paid
export default function NewYear(props) {
  const { progress } = props, [n, setN] = useState(0), [fresh, setFresh] = useState(false);
  const { task, job } = useMemo(() => ({ task: taskOn(todayStr(), progress), job: nextJob(todayStr(), progress) }), [n]); // stays while he does it
  if (task === "riddles") return <Riddles {...props} onSolve={props.onDo} onNext={() => { setFresh(true); setN(n + 1); }} />;
  if (task === "visit") return <Visit {...props} />;
  if (task === "job" && !fresh) return <Job key={job.id} job={job} {...props} onNext={() => setN(n + 1)} />;
  return <Keeps {...props} fresh={fresh} />;
}
