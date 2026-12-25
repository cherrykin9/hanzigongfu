// node design/v10/check.cjs — plays everything silently and checks: right pitch, no gaps, nothing too loud
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(__dirname, "../../src/game", q.url === "/" ? "none" : q.url); r.setHeader("content-type", f.endsWith("js") ? "text/javascript" : "text/html"); r.end(f.endsWith("js") ? fs.readFileSync(f) : "<p>"); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", (e) => console.log("ERROR", e.message));
  await p.goto(`http://localhost:${s.address().port}/`);
  const rows = await p.evaluate(async () => {
    const { SOUNDS, TUNES, makeLoop, pluck } = await import("/tunes.js"), MUSIC = Object.keys(TUNES), out = [];
    const stat = (d) => { let top = 0, sum = 0; for (const x of d) { top = Math.max(top, Math.abs(x)); sum += x * x; } return [top, Math.sqrt(sum / d.length)]; };
    for (const n in SOUNDS) { const c = new OfflineAudioContext(1, 44100 * 5, 44100); SOUNDS[n](c, c.destination, 0.01); const d = (await c.startRendering()).getChannelData(0); let end = d.length; while (end && Math.abs(d[end - 1]) < 0.004) end--; const [top] = stat(d); let loud = 0; for (let i = 0; i + 2205 < d.length; i += 1102) loud = Math.max(loud, stat(d.subarray(i, i + 2205))[1]); out.push(`${n.padEnd(8)} peak ${top.toFixed(2)} loudest ${loud.toFixed(2)} length ${(end / 44100).toFixed(2)}s`); }
    let worst = 0;
    for (let n = 43; n <= 93; n += 5) { const c = new OfflineAudioContext(1, 44100, 44100); pluck(c, c.destination, 0, n, 0.5, 1); const d = (await c.startRendering()).getChannelData(0), want = 44100 / (440 * 2 ** ((n - 69) / 12)); const at = (lag) => { let v = 0; for (let i = 4000; i < 12000; i++) { const k = i + lag, j = k | 0; v += d[i] * (d[j] + (k - j) * (d[j + 1] - d[j])); } return v; }; let best = 0, lag = 0; const turns = Math.max(1, Math.round(400 / want)); for (let f = 0.97; f < 1.03; f += 0.0005) { const v = at(want * turns * f); if (v > best) { best = v; lag = f; } } worst = Math.max(worst, Math.abs(1200 * Math.log2(lag))); }
    out.push("string out of tune by at most " + worst.toFixed(1) + " cents (100 = one semitone)");
    window.loops = {};
    for (const n of MUSIC) { const t = performance.now(), l = await makeLoop(n), d = l.getChannelData(0), ms = performance.now() - t; window.loops[n] = d; const [top, rms] = stat(d); let quiet = 1; for (let i = 0; i + 44100 < d.length; i += 22050) quiet = Math.min(quiet, stat(d.subarray(i, i + 44100))[1]); out.push(`${n.padEnd(9)} peak ${top.toFixed(2)} average ${rms.toFixed(3)} quietest second ${quiet.toFixed(3)} seam jump ${Math.abs(d[0] - d[d.length - 1]).toFixed(3)} ${l.duration.toFixed(1)}s made in ${ms | 0}ms`); }
    return out;
  });
  console.log(rows.join("\n"));
  if (process.argv[2]) for (const n of ["map", "adventure", "boss"]) { const x = await p.evaluate((n) => { const d = window.loops[n], i16 = new Int16Array(d.length); d.forEach((v, i) => (i16[i] = Math.max(-1, Math.min(1, v)) * 32767)); let s = ""; const u = new Uint8Array(i16.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }, n); fs.writeFileSync(`${process.argv[2]}/${n}.pcm`, Buffer.from(x, "base64")); }
  await b.close(); s.close();
})();
