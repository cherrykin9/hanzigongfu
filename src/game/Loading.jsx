import { useEffect, useMemo, useRef, useState } from "react";
import { hero } from "../art/chars.js";
import { wideSky, cloudArt } from "../art/scenes.js";
import { STROKES, scrollArt, writing } from "../art/opening.js";
import { Zh, Art, Stage } from "./ui.jsx";

export const NEW_LOOK = { belt: "#FFD23F", outfit: "blue", cape: "red" };
export default function Loading({ look, say }) {
  const kid = useMemo(() => hero({ ...look, pose: "jump" }), [look]), cloud = useMemo(cloudArt, []), far = useMemo(wideSky, []);
  return (
    <Stage art={far}>
      <Art svg={cloud} style={{ left: 40, top: 640, width: 260, opacity: 0.8 }} />
      <Art svg={cloud} style={{ left: 900, top: 130, width: 240, opacity: 0.8 }} />
      <Art svg={cloud} style={{ left: 290, top: 430, width: 600 }} />
      <Art svg={kid} className="bob" style={{ left: 435, top: 170, width: 310 }} />
      <div className="title"><Zh t="文 wén|武 wǔ|小 xiǎo|侠 xiá" /></div>
      <div className="pill opening" role="status" style={{ left: 390, top: 672, width: 400 }}><Zh t={say[0]} /><b>{say[1]}</b><span className="bar"><i /></span></div>
    </Stage>
  );
}

const EACH = 0.07, HURRY = 2.5, SEAL = 0.55; // seconds a stroke, how much faster once the game is ready, and for the seal
// The game opens: a brush writes its name. It never cuts the name short, and waits with the name written while the game still loads.
export function Opening({ ready, onDone }) {
  const [drawn, setDrawn] = useState(0), [after, setAfter] = useState(0), live = useRef();
  live.current = { ready, onDone };
  useEffect(() => {
    let frame, last, n = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? STROKES : 0, s = 0;
    const step = (now) => {
      const dt = Math.min(0.1, (now - (last ?? now)) / 1000);
      last = now;
      if (n < STROKES) n = Math.min(STROKES, n + (dt / EACH) * (live.current.ready ? HURRY : 1));
      else s = Math.min(1, s + dt);
      setDrawn(n); setAfter(s);
      if (live.current.ready && s >= SEAL) return live.current.onDone();
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);
  const far = useMemo(wideSky, []), cloud = useMemo(cloudArt, []), scroll = useMemo(scrollArt, []);
  return (
    <Stage art={far}>
      <Art svg={cloud} style={{ left: 10, top: 560, width: 260 }} />
      <Art svg={cloud} style={{ left: 920, top: 110, width: 240 }} />
      <Art svg={scroll} style={{ left: 0, top: 0, width: 1180 }} />
      <Art svg={writing(drawn, after)} style={{ left: 0, top: 0, width: 1180 }} />
      <div className="pill opening" role="status" style={{ left: 390, top: 672, width: 400 }}><Zh t="准 zhǔn|备 bèi|中 zhōng|…" /><b>Getting the ink ready…</b><span className="bar"><i /></span></div>
    </Stage>
  );
}
