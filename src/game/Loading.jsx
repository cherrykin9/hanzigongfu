import { useMemo } from "react";
import { hero } from "../art/chars.js";
import { farLayer, cloudArt } from "../art/scenes.js";
import { Zh, Art, Stage } from "./ui.jsx";

export const NEW_LOOK = { belt: "#FFD23F", outfit: "blue", cape: "red" };
export default function Loading({ look = NEW_LOOK, say = ["开 kāi|门 mén|！", "Opening the gates…"] }) {
  const kid = useMemo(() => hero({ ...look, pose: "jump" }), [look]), cloud = useMemo(cloudArt, []), far = useMemo(farLayer, []);
  return (
    <Stage>
      <Art svg={far} style={{ left: -420, top: 0, width: 2300 }} />
      <Art svg={cloud} style={{ left: 40, top: 640, width: 260, opacity: 0.8 }} />
      <Art svg={cloud} style={{ left: 900, top: 130, width: 240, opacity: 0.8 }} />
      <Art svg={cloud} style={{ left: 290, top: 430, width: 600 }} />
      <Art svg={kid} className="bob" style={{ left: 435, top: 170, width: 310 }} />
      <div className="title"><Zh t="汉 hàn|字 zì|功 gōng|夫 fu" /></div>
      <div className="pill opening" role="status" style={{ left: 390, top: 672, width: 400 }}><Zh t={say[0]} /><b>{say[1]}</b><span className="bar"><i /></span></div>
    </Stage>
  );
}
