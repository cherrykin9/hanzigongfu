// Records his voice, only to play it back to him: it stays in this page's memory, is never saved or sent, and goes when he moves on.
import { useEffect, useRef, useState } from "react";

const MOST_MS = 15000, HEARD = 0.02; // HEARD: how loud a voice is at least; below it the microphone caught nothing

// state: "off", "asking" (the browser asks if it may), "on", "blocked" (no microphone, or not allowed)
// onDone(url): his recording, or null when nothing could be heard. level: how loud it is now, 0 to 1
export function useRecorder(onDone) {
  const [state, setState] = useState("off"), live = useRef(null), level = useRef(0), done = useRef(onDone);
  done.current = onDone;
  const drop = (now) => { now.gone = true; clearTimeout(now.timer); cancelAnimationFrame(now.frame); now.stream?.getTracks().forEach((t) => t.stop()); now.ctx?.close().catch(() => {}); level.current = 0; if (live.current === now) live.current = null; };
  useEffect(() => () => { if (live.current) drop(live.current); }, []);

  async function start() {
    if (live.current) return;
    const now = (live.current = {});
    setState("asking");
    try { now.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* no level then */ } // made inside the tap, or the iPad keeps it silent
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      now.stream = stream;
      if (now.gone) return stream.getTracks().forEach((t) => t.stop()); // he left while the browser was asking
      const rec = (now.rec = new MediaRecorder(stream)), parts = [];
      let loudest = 0, listened = false;
      rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
      rec.onstop = () => {
        if (now.gone) return;
        drop(now);
        setState("off");
        done.current(parts.length && !(listened && loudest < HEARD) ? URL.createObjectURL(new Blob(parts, { type: rec.mimeType })) : null);
      };
      if (now.ctx) {
        const ear = now.ctx.createAnalyser(), wave = new Float32Array(ear.fftSize);
        now.ctx.createMediaStreamSource(stream).connect(ear);
        const look = () => {
          ear.getFloatTimeDomainData(wave);
          listened ||= now.ctx.state === "running";
          const loud = Math.sqrt(wave.reduce((s, x) => s + x * x, 0) / wave.length);
          loudest = Math.max(loudest, loud);
          level.current = Math.min(1, loud * 6);
          now.frame = requestAnimationFrame(look);
        };
        look();
      }
      rec.start();
      now.timer = setTimeout(stop, MOST_MS);
      setState("on");
    } catch {
      if (now.gone) return;
      drop(now);
      setState("blocked");
    }
  }
  const stop = () => { if (live.current?.rec?.state === "recording") live.current.rec.stop(); };
  return { state, level, start, stop };
}
