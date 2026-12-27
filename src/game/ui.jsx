// Shared pieces of the game's look. Screens are laid out on an 1180x820 stage that scales to fit.
import { timeAt } from "../art/time.js";
import { useEffect, useMemo, useState } from "react";
import "@fontsource/andika/700.css";
import "lxgw-wenkai-webfont/lxgwwenkai-bold.css";
import "./game.css";

// "竹 zhú|林 lín" -> characters with pinyin above
export const Zh = ({ t, className = "" }) => (
  <span className={"zh " + className} lang="zh-CN">
    {t.split("|").map((p, i) => { const [c, r] = p.split(" "); return r ? <ruby key={i}>{c}<rt>{r}</rt></ruby> : c; })}
  </span>
);

export const plainZh = (t) => t.split("|").map((p) => p.split(" ")[0]).join(""); // for the voice

export function Art({ svg, className = "", style }) {
  const html = useMemo(() => ({ __html: svg }), [svg]);
  return <div className={"art " + className} style={style} aria-hidden="true" dangerouslySetInnerHTML={html} />;
}

// a phone's shorter side is under 600; the shop, the map and the words would be unreadable upright
const SMALL = 600, isUpright = () => window.innerWidth < SMALL && window.innerHeight > window.innerWidth;
const fit = () => Math.min(window.innerWidth / 1180, window.innerHeight / 820);
function useSize(read) {
  const [size, setSize] = useState(read);
  useEffect(() => {
    const on = () => setSize(read());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return size;
}

// Phones only: hides the browser's bars and turns the game sideways. iPhones can't; there the game goes on the home screen.
export function FullScreen({ style }) {
  const [on, setOn] = useState(() => !!document.fullscreenElement);
  useEffect(() => {
    const change = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  const media = (q) => window.matchMedia(q).matches;
  if (on || !document.fullscreenEnabled || Math.min(screen.width, screen.height) >= SMALL || !media("(pointer: coarse)") || media("(display-mode: fullscreen), (display-mode: standalone)")) return null;
  const open = () => document.documentElement.requestFullscreen().then(() => screen.orientation.lock("landscape")).catch(() => {}); // where turning is refused, he turns the phone
  return <button className="btn small gold full" style={style} onClick={open}><svg width="36" height="36" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9V3H9M17 3H23V9M23 17V23H17M9 23H3V17" /></svg><b>Full screen</b></button>;
}

// Two fingers would get in the way of moving, so an adventure can't be zoomed. Coming in zoomed goes back to normal, or he could not get out of it.
export function useNoZoom() {
  useEffect(() => {
    const view = document.querySelector("meta[name=viewport]"), was = view.content;
    view.content = was.replace("maximum-scale=3", "maximum-scale=1");
    return () => { view.content = was; };
  }, []);
}

// covers the game while a phone is held upright; what is under it stays as it was
export function Turn({ onParent }) {
  if (!useSize(isUpright)) return null;
  return (
    <div className="hz stage-wrap turn">
      <Zh t="请 qǐng|转 zhuǎn|一 yī|下 xià" /><b>Please turn your screen sideways</b>
      <FullScreen />
      {onParent && <button className="btn jade" onClick={onParent}><b>For parents</b></button>}
    </div>
  );
}

export function Stage({ art, tint, onParent, children }) {
  const scale = useSize(fit);
  return (
    <div className={"hz stage-wrap" + (tint ? " tint" : "")}>
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {art && <Art svg={art} className="scene" />}
        {children}
      </div>
      <Turn onParent={onParent} />
    </div>
  );
}

const Svg = ({ w, h, children }) => <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{children}</svg>;
const ink = { stroke: "#43262B", strokeLinejoin: "round", strokeLinecap: "round" };
export const Flame = () => <Svg w={30} h={34}><path {...ink} strokeWidth="2.4" fill="#D8432F" d="M15 2C18 10 27 13 26 22C26 29 21 32 15 32C9 32 4 28 4 22C4 17 8 15 9 10C12 12 13 13 13 15C15 11 15 7 15 2Z" /><path fill="#FFD25A" d="M15 17C17 21 21 22 20 26C20 29 17 30 15 30C12 30 10 28 10 26C10 22 14 21 15 17Z" /></Svg>;
export const Coin = () => <Svg w={34} h={34}><circle {...ink} strokeWidth="2.4" fill="#E8BE4A" cx="17" cy="17" r="14.5" /><rect {...ink} strokeWidth="2.2" fill="#FFF6DC" x="12" y="12" width="10" height="10" rx="1.5" /></Svg>;
export const Lock = () => <Svg w={22} h={24}><path {...ink} strokeWidth="3" fill="none" d="M6 11V7a5 5 0 0 1 10 0v4" /><rect fill="#43262B" x="3" y="11" width="16" height="11" rx="3" /></Svg>;
export const Heart = ({ on }) => <Svg w={38} h={34}><path {...ink} strokeWidth="2.8" fill={on ? "#D8432F" : "#D9CDB8"} d="M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z" /></Svg>;
export const Finger = () => <Svg w={92} h={104}><path {...ink} strokeWidth="5" fill="#FFF6DC" d="M34 58V20Q34 10 43 10Q52 10 52 20V46Q66 44 78 52Q84 56 82 68L78 88Q76 98 64 98H46Q38 98 32 90L14 68Q10 60 18 58Q24 57 34 68Z" /></Svg>;
export const Speaker = ({ off }) => <svg width="30" height="28" viewBox="0 0 30 28" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path strokeWidth="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z" /><path strokeWidth="2.8" d={off ? "M20 10L28 18M28 10L20 18" : "M20 9Q23 14 20 19M24 5Q30 14 24 23"} /></svg>;
// "day", "sunset" or "night", by the clock on this device
export function useTime() {
  const [time, setTime] = useState(() => timeAt());
  useEffect(() => { const t = setInterval(() => setTime(timeAt()), 30000); return () => clearInterval(t); }, []);
  return time;
}
export const Back = ({ onClick, ...rest }) => <button className="round" aria-label="Back" onClick={onClick} {...rest}><Svg w={26} h={26}><path {...ink} strokeWidth="4.5" fill="none" d="M16 4L7 13L16 22" /></Svg></button>;

export const Life = ({ hp, max, className = "", style }) => (
  <div className={"pill life " + className} style={style} role="img" aria-label={`${hp} of ${max} lives left`}>
    {max <= 4 ? Array.from({ length: max }, (_, i) => <Heart key={i} on={i < hp} />) : <><Heart on /><span className="bar"><i style={{ width: `${(hp / max) * 100}%` }} /></span></>}
  </div>
);
export const Dots = ({ done, total }) => <div className="dots" role="img" aria-label={`${done} of ${total}`}>{Array.from({ length: total }, (_, i) => <span key={i} className={"dot" + (i < done ? " on" : i === done ? " cur" : "")} />)}</div>;

export const Grid = ({ hanzi, size, children }) => (
  <div className="tian" lang="zh-CN" style={{ width: size, height: size, fontSize: size * 0.82 }}>
    <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" /></svg><span>{hanzi}</span>{children}
  </div>
);
// head and shoulders of a character in a round sticker
export const Sticker = ({ svg, size }) => <Art className="sticker" style={{ width: size, height: size }} svg={svg.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace('overflow="visible"', "")} />;
export const Listen = ({ onClick }) => <button className="btn small jade" onClick={onClick}><Speaker /><Zh t="听 tīng" /><b>Listen</b></button>;
export const Scroll = ({ children, className = "", style }) => <div className={"scroll " + className} style={style}>{children}</div>;
export const MovedUp = ({ n, none }) => n === 0 ? none && <p>{none}</p> : <p>{n} character{n === 1 ? "" : "s"} moved up!</p>;

export const Plus = ({ n, className = "", style }) => <div className={"jin-plus " + className} style={style} role="status" aria-label={`${n} Jin`}><Coin />+{n}</div>;

// Over any screen for a moment, when the last dot of a character fills. The game under it can be tapped on.
export function Mastered({ word, jin, onDone }) {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setUp(true), 500), b = setTimeout(onDone, 2600); // first he sees that his answer was right
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return up && (
    <div className="mastered" role="status">
      <Stage tint>
        <Scroll style={{ left: 350, top: 110, width: 480 }}>
          <Zh t="学 xué|会 huì|了 le|！" /><b>You mastered it!</b>
          <Grid hanzi={word.hanzi} size={210} /><Dots done={3} total={3} />
          <Plus n={jin} />
        </Scroll>
      </Stage>
    </div>
  );
}
