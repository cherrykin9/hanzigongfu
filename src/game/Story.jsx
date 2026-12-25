// A story scene (cover, then one picture a line, read aloud) and the storybook where he can see them again.
import { useEffect, useMemo, useState } from "react";
import { storyPicture } from "../art/story.js";
import { dojoScene } from "../art/scenes.js";
import { PETS, petOf } from "../art/pets.js";
import { play } from "./sound.js";
import { STORY, placeOf, sceneOpen } from "./story.js";
import { Zh, Art, Stage, Back, Dots, Lock, Speaker, plainZh } from "./ui.jsx";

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

export default function Story({ scene, look, speak, onPick, onDone, onParent }) {
  const [step, setStep] = useState(-1); // the cover: iPad only lets the voice start after a tap
  const art = useMemo(() => storyPicture(scene.at, Math.max(step, 0), look), [scene, step, look.pet?.id]);
  const [picking, setPicking] = useState(false);
  const mustPick = scene.pick !== undefined && !look.pet, name = look.pet && petOf(look.pet);
  const [who, text, english] = scene.lines[step] || [], fill = (t, key) => t && t.replace("{pet}", name?.[key]);
  const line = fill(text, "zh"), en = fill(english, "en")?.replace(name?.en, (n) => n.toLowerCase());
  const last = step === scene.lines.length - 1;
  useEffect(() => { if (line) speak(plainZh(line)); }, [line]);
  if (picking) return <Stage art={art} onParent={onParent}><PickPet speak={speak} onPick={(id) => { play("belt"); onPick(id); setPicking(false); setStep(scene.pick + 1); }} /></Stage>;
  return (
    <Stage art={art} onParent={onParent}>
      <button className="tab leave-story" onClick={() => (mustPick ? setPicking(true) : onDone())}><b>Skip</b></button>
      {step < 0 ? (
        <div className="tell cover"><div className="line"><Zh t={scene.zh} /><b>{scene.en}</b></div><button className="btn big" onClick={() => setStep(0)}><Zh t="看 kàn|故 gù|事 shi" /><b>Start</b></button></div>
      ) : (
        <>
          <Dots done={step} total={scene.lines.length} />
          <div className="tell">
            {who && <div className="who-says"><Zh t={who[0]} /><b>{who[1]}</b></div>}
            <button className="btn small jade" aria-label="Listen" onClick={() => speak(plainZh(line))}><Speaker /></button>
            <div className="line" role="status"><Zh t={line} /><b>{en}</b></div>
            <button className="btn" onClick={() => (last ? onDone() : mustPick && step === scene.pick ? setPicking(true) : setStep(step + 1))}><Zh t={last ? "好 hǎo|！" : "下 xià|一 yí|个 gè"} /><b>{last ? "Let's go!" : "Next"}</b></button>
          </div>
        </>
      )}
    </Stage>
  );
}

export function Storybook({ progress, look, speak, onPick, onSeen, onBack }) {
  const [scene, setScene] = useState(null);
  const room = useMemo(() => dojoScene({ lanterns: false }), []);
  const covers = useMemo(() => STORY.map((s) => storyPicture(s.at, 1, look).replace('overflow="visible"', "")), []);
  if (scene) return <Story scene={scene} look={look} speak={speak} onPick={onPick} onDone={() => { onSeen(scene.at); setScene(null); }} />;
  return (
    <Stage art={room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="故 gù|事 shi|书 shū" /><b>Storybook</b></div>
      <div className="case books" style={{ left: 60, top: 168, width: 1060 }}>
        {STORY.map((s, i) => (sceneOpen(s, progress) || progress.story?.[s.at] ? (
          <button key={s.at} onClick={() => setScene(s)}><Art svg={covers[i]} />{!progress.story?.[s.at] && <i>New!</i>}<Zh t={s.zh} /><b>{s.en}</b></button>
        ) : (
          <div key={s.at}><span><Lock /></span><Zh t="？" /><b>{s.at === "win" ? "Beat the boss" : `Open ${placeOf(s).en}`}</b></div>
        )))}
      </div>
    </Stage>
  );
}
