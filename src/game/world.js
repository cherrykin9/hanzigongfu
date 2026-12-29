// The Phaser side: scenery, hero movement, monsters, coins. Questions and HUD live in Adventure.jsx.
// World units match the 820-high design stage.
import Phaser from "phaser";
import { hero, HERO_POSES, jiangshi, hairGhost, heiWuchang, baiWuchang, niuTou, maMian, lanternGhost, foxSpirit, stoneLion, nian, FRIENDS } from "../art/chars.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { play } from "./sound.js";
import { GROUND, SPEED, GRAVITY, jumpFrom, tapGoal, steer, nextMove, standingOn } from "./moves.js";
import { WIDTH as W, END, ledgesAt, groundOf, coinsOn } from "./paths.js";
import { hiddenChest, HIDDEN_SIZE, bush } from "../art/chest.js";
import { lantern } from "../art/boss.js";
import { atTime, timeAt, withSky } from "../art/time.js";
import { goldCloud } from "../art/prize.js";
import { lit, ledgeLook, stalk, water, splash, moon, cage, thief, CAGE_SIZE } from "../art/stages.js";
import { farLayer, nearLayer, groundTile, coinArt, cloudArt, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../art/scenes.js";

const H = 820, RES = 1.4;
// the three monsters met in an area, first to last
const FOES = { home: [jiangshi, hairGhost, baiWuchang], bamboo: [jiangshi, niuTou, heiWuchang], flower: [hairGhost, maMian, baiWuchang], cloud: [niuTou, maMian, heiWuchang] };
const P2_FOES = { home: [lanternGhost, stoneLion, hairGhost], bamboo: [foxSpirit, heiWuchang, stoneLion], flower: [lanternGhost, foxSpirit, maMian], cloud: [stoneLion, niuTou, nian] };
const BIG = { home: stoneLion, bamboo: niuTou, flower: maMian, cloud: nian };
// how some of them move; the rest stay put
const WAYS = new Map([[jiangshi, "hop"], [hairGhost, "float"], [lanternGhost, "float"], [heiWuchang, "hide"], [baiWuchang, "hide"]]);
// whoever lives there, or in the first place of the same kind
const friendOf = ({ id, type }) => FRIENDS[id] || FRIENDS[{ flower: "sea" }[type] || type];

// Who stands where for an aim (aims.js), first to last: { art, at, way, size, locked: the cage's picture for so many locks, free }.
export function foesIn(area, aim, path) {
  const foes = (area.p2 ? P2_FOES : FOES)[area.type].map((draw, i) => ({ art: draw(), way: WAYS.get(draw), at: path.foes[i] }));
  if (aim === "big") return [{ art: BIG[area.type](), at: [END, GROUND], size: 2 }];
  if (aim === "race") { const art = thief(foxSpirit(), lantern(true)); return path.foes.map((at) => ({ art, at })); }
  if (aim === "rescue") { const friend = friendOf(area), locked = (n) => cage(friend({ sad: true }), n); return [...foes.slice(0, 2), { art: locked(3), locked, free: friend(), at: [END, GROUND] }]; }
  return foes;
}

const loadImage = (svg, w, h) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  // Safari needs explicit pixel sizes on the svg
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", `<svg width="${w}" height="${h}" `));
});
const LIFT = 40; // how high he rides on the golden cloud; what he bumps into stays where it was
const HIDE = 120; // how far down behind its bush a monster hides
const layer = (svg, [w, h]) => loadImage(svg, Math.round(w * RES), Math.round(h * RES));

// extra space around the hero so a long weapon is not cut off
const roomy = (svg) => svg.replace('viewBox="0 0 240 300"', 'viewBox="-130 -20 500 320"');

// path: the stage (paths.js). foes: from foesIn; relay: only one is there at a time, and it runs to the next spot when beaten.
// chest: hide the weekly treasure chest, which counts as one more foe after the others. onNear: which foe is in reach, or null.
// onFall: he fell into the water or through the clouds.
// onWay: which side the nearest foe is on (-1 or 1) while none is on the screen, else 0. The chest is left for him to find.
// start: where he does. friend: a villager waiting nearby. onCoin: leave out for no coins.
export async function createWorld(parent, { look, type, rain, path, foes = [], relay, start = 200, friend, friendAt = 420, chest, onNear, onWay, onCoin, onAttack, onDid, onFall }) {
  const time = timeAt(), dusk = (svg) => atTime(svg, time);
  const pieces = path.ledges.map(([, top, w, move], i) => ledgeLook(type, w, GROUND - top, i, move));
  const wanted = {
    far: layer(type === "cloud" ? lit(farLayer(), type, time) : withSky(lit(farLayer(), type, time), time, 640, 74, 36, [[180, 60, 9], [330, 96, 6], [460, 40, 7], [820, 54, 9], [960, 100, 6], [1120, 50, 8], [1290, 90, 7]]), FAR_SIZE), near: layer(lit(nearLayer(type), type, time), NEAR_SIZE), ground: layer(dusk(groundTile()), GROUND_SIZE), coin: loadImage(coinArt(), 88, 88),
    bush: loadImage(dusk(bush()), 520, 260), splash: loadImage(splash(), 360, 200),
    ...(type === "cloud" && { moon: layer(moon(), [170, 170]), cloud: layer(dusk(cloudArt()), [400, 190]) }),
    ...(type === "bamboo" && { stalk: layer(dusk(stalk(H)), [60, H]) }),
    ...(type === "flower" && { water: layer(dusk(water(GROUND_SIZE[0])), [GROUND_SIZE[0], 150]) }),
    ...(chest && { chest: loadImage(hiddenChest(), ...HIDDEN_SIZE.map((n) => n * 2)) }),
    ...(friend && { friend: loadImage(friend, 480, 600) }),
  };
  pieces.forEach(([art, w, h], i) => (wanted["ledge" + i] = layer(dusk(art), [w, h])));
  foes.forEach((f, i) => { wanted["m" + i] = f.locked ? loadImage(f.art, 600, 720) : loadImage(f.art, 480 * (f.size || 1), 600 * (f.size || 1)); if (f.free) wanted["free" + i] = loadImage(f.free, 480, 600); });
  HERO_POSES.forEach((pose) => (wanted[pose] = loadImage(roomy(hero({ ...look, pose })), 1000, 640)));
  if (look.cloud) wanted.ride = loadImage(goldCloud(), 440, 191);
  if (look.pet) ["idle", "happy"].forEach((mood) => (wanted["pet" + mood] = loadImage(petOf(look.pet).draw(mood).replace('viewBox="0 0 240 300"', 'viewBox="-20 -20 280 350"'), 448, 560)));
  const names = Object.keys(wanted), images = await Promise.all(Object.values(wanted));
  const keys = new Set();
  // landing: { ledge, dx } where the jump he is in should come down
  let player, ride, coins, goal = null, landing = null, held = null, paused = false, attackUntil = 0, sparedUntil = 0, airborne = 0, monsters = [], ready, pet, petFeet = GROUND, cheerUntil = 0, near = null, way = 0;
  // clock: how long the clouds have been moving; safe: where he last stood on something that keeps still
  let clock = 0, ledges = ledgesAt(path), movers = [], safe = { x: start, feet: GROUND };
  let drawn; // the ledges' pictures
  const rest = ledges, grounds = groundOf(path).length;
  const whenReady = new Promise((r) => (ready = r));
  const bob = (m, i) => { m.scene.tweens.add({ targets: m, y: m.y - 14, duration: 600 + i * 90, yoyo: true, repeat: -1, ease: "Sine.easeInOut" }); return m; };

  function create() {
    const scene = this;
    names.forEach((name, i) => scene.textures.addImage(name, images[i]));
    const put = (key, x, y, [w, h], speed) => scene.add.image(x, y, key).setOrigin(0).setDisplaySize(w, h).setScrollFactor(speed, 1);
    put("far", 0, 0, FAR_SIZE, 0.3);
    if (type === "cloud") put("moon", 800, 40, [170, 170], 0.1);
    put("near", 0, 0, NEAR_SIZE, 0.6);
    if (rain) scene.add.rectangle(0, 0, W, H, 0x33506b, 0.36).setOrigin(0); // a grey day behind him
    if (type === "flower" && path.gaps) for (let x = 0; x < W; x += GROUND_SIZE[0]) put("water", x, GROUND + 4, [GROUND_SIZE[0], 150], 1);
    if (type === "bamboo") path.ledges.filter(([x, top]) => !path.ledges.some((o) => o[0] === x && o[1] < top)).forEach(([x, top, w]) => [-1, 1].forEach((d) => put("stalk", x + d * (w / 2 - 22) - 30, top - 100, [60, H], 1)));
    groundOf(path).forEach(([mid, , w]) => {
      for (let x = mid - w / 2, end = mid + w / 2; x < end; x += GROUND_SIZE[0]) put("ground", x, GROUND - 14, GROUND_SIZE, 1).setCrop(0, 0, Math.min(end - x, GROUND_SIZE[0]) * RES, GROUND_SIZE[1] * RES);
    });
    if (type === "cloud") (path.gaps || []).forEach(([a, b]) => { for (let x = a - 40, i = 0; x < b - 250; x += 230, i++) put("cloud", x, 610 + (i % 2) * 24, [400, 190], 1); });
    drawn = path.ledges.map(([x, top], i) => { const [, w, h, above] = pieces[i]; return put("ledge" + i, x - w / 2, top - above, [w, h], 1); });

    // the wind blows upwards
    path.ledges.forEach(([, , , move], i) => (move?.lift || (move?.up && type === "cloud")) && scene.tweens.add({ targets: drawn[i], y: drawn[i].y - 34, alpha: { from: 0.95, to: 0.35 }, duration: 900, repeat: -1 }));

    scene.physics.world.setBounds(0, 0, W, H);
    const solid = scene.physics.add.staticGroup();
    groundOf(path).forEach(([x, , w]) => solid.add(scene.add.rectangle(x, GROUND + 60, w, 120)));
    // one-way ledges: jump up through them, land on top
    path.ledges.forEach(([x, top, w, move], i) => {
      const r = scene.add.rectangle(x, top + 12, w - 30, 24);
      solid.add(r);
      if (move?.dx || move?.dy) movers.push({ i: grounds + i, parts: [r, drawn[i]], body: r.body });
      Object.assign(r.body.checkCollision, { down: false, left: false, right: false });
    });

    if (friend) scene.add.image(friendAt, GROUND, "friend").setOrigin(0.5, 0.953).setDisplaySize(176, 220);
    monsters = foes.map(({ at, way = "bob", size = 1, locked }, i) => {
      const [x, top] = at, m = scene.add.image(x, top, "m" + i).setOrigin(0.5, 0.953).setDisplaySize(176 * size, 220 * size);
      if (locked) m.setOrigin(0.5, 0.917).setDisplaySize(...CAGE_SIZE);
      if (way === "hide") m.bush = scene.add.image(x, top, "bush").setOrigin(0.5, 0.86).setDisplaySize(190, 95);
      if (relay && i) { m.out = true; m.setVisible(false); }
      return Object.assign(m, { home: x, top, way: locked ? null : way, down: way === "hide" ? HIDE : 0, nth: i });
    });
    if (chest) monsters.push(Object.assign(scene.add.image(...path.chest, "chest").setOrigin(0.5, 0.943).setDisplaySize(300, 203), { top: path.chest[1] }));

    if (look.pet) { const w = 117 * PET_SCALE[look.pet.size]; pet = scene.add.image(start - 100, GROUND, "petidle").setOrigin(0.5, 0.876).setDisplaySize(w, w * 1.25); }

    if (look.cloud) ride = scene.add.image(start, GROUND, "ride").setOrigin(0.5, 0.4).setDisplaySize(220, 95);
    player = scene.physics.add.sprite(start, GROUND - 100, "idle").setOrigin(0.5, 0.956).setDisplaySize(367, 235).setFlipX(true); // faces the way he will walk
    player.body.setSize(180, 440).setOffset(410, 172);
    if (ride) { const up = LIFT / player.scaleY; player.setOrigin(0.5, 0.956 + up / 640); player.body.setOffset(410, 172 + up); }
    player.setCollideWorldBounds(true);
    if (ride) scene.events.on("postupdate", () => ride.setPosition(player.x, player.y - LIFT + 3 * Math.sin(scene.time.now / 260)).setFlipX(!player.flipX).setAlpha(player.alpha));
    scene.physics.add.collider(player, solid);

    coins = scene.physics.add.staticGroup();
    if (onCoin) coinsOn(path).forEach(([x, y]) => coins.add(scene.add.image(x, y, "coin").setDisplaySize(44, 44)));
    scene.physics.add.overlap(player, coins, (_, c) => { c.disableBody ? c.disableBody(true, true) : (c.body.enable = false, c.setVisible(false)); onCoin(); });

    const cam = scene.cameras.main;
    // the slow layers start at the left edge at any zoom
    const slow = scene.children.list.filter((o) => o.scrollFactorX < 1).map((o) => [o, o.x]);
    const fit = () => {
      cam.setZoom(scene.scale.height / H);
      slow.forEach(([o, x]) => (o.x = x + ((cam.width - cam.width / cam.zoom) / 2) * (1 - o.scrollFactorX)));
    };
    fit();
    scene.scale.on("resize", fit);
    cam.setBounds(0, 0, W, H).startFollow(player, true, 0.12, 0.12);
    scene.input.on("pointerdown", tap);
    ready();
  }

  const me = () => ({ x: player.x, feet: player.body.bottom });
  const standing = () => player.body.blocked.down;
  const jump = () => { if (standing()) { const from = ledges[standingOn(me(), ledges)]; player.setVelocityY(-jumpFrom(from)); play("jump"); if (!from?.[3]) onDid("jump"); } };
  // the wind over a gap holds him up, and catches him if he falls
  const winds = path.ledges.filter(([, , , move]) => move?.lift);
  const inWind = () => winds.find(([x, top, w]) => Math.abs(x - player.x) < w / 2 && player.body.bottom > top - 8);
  const inReach = (m) => !m.out && Math.abs(m.x - player.x) < 200 && Math.abs(m.top - player.body.bottom) < 130;
  const stop = () => { goal = held = landing = null; };

  function tap(p) {
    if (paused) return;
    held = p;
    goal = tapGoal(p.positionToCamera(game.scene.scenes[0].cameras.main), me(), monsters.map((m) => ({ x: m.x, top: m.top, alive: !m.out })), ledges);
    const from = standing() ? standingOn(me(), ledges) : -1;
    if (!goal.jump || from < 0) return;
    // up and towards the finger, but not off the edge
    const [x, , w] = ledges[from], most = w / 2 - 35;
    landing = route().land || { ledge: from, dx: Math.min(Math.max(ledges[goal.ledge][0] + goal.dx - x, -most), most) };
    jump();
  }

  const route = () => nextMove(goal, me(), ledges, ledgesAt(path, clock + 650), rest);

  const DIRS = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
  function onKey(e) {
    if (e.type === "keyup") return keys.delete(e.code);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (DIRS[e.code] && !e.repeat) keys.add(e.code); // a repeat would undo the letting go after a fall
    if (paused) return;
    // a button reached with Tab keeps its own Space and Enter
    const onButton = document.activeElement?.tagName === "BUTTON";
    const space = e.code === "Space" && !onButton, hit = near !== null; // Space hits what is in reach, else jumps
    if (e.code === "ArrowUp" || e.code === "KeyW" || (space && !hit)) { e.preventDefault(); jump(); }
    else if (space || (e.code === "Enter" && !onButton)) { e.preventDefault(); if (!e.repeat) onAttack(); }
  }
  const dropKeys = () => keys.clear(); // keyup is lost when the window loses focus

  function update(time, delta) {
    if (pet) follow(time, delta);
    drift(Math.min(delta, 34));
    const on = standing() ? standingOn(me(), ledges) : -1;
    if (on >= 0 && !movers.some((m) => m.i === on)) { const [x, feet, w] = ledges[on]; safe = { x: Math.min(Math.max(player.x, x - w / 2 + 50), x + w / 2 - 50), feet }; }
    monsters.forEach((m) => m.way && !m.out && stir(m, time, delta));
    const close = monsters.findIndex(inReach), now = close < 0 ? null : close;
    if (near !== now) onNear?.((near = now));
    const view = this.cameras.main.worldView, left = monsters.slice(0, foes.length).filter((m) => !m.out).sort((a, b) => Math.abs(a.x - player.x) - Math.abs(b.x - player.x));
    const side = !left.length || left.some((m) => m.x > view.x && m.x < view.right) ? 0 : Math.sign(left[0].x - player.x);
    if (way !== side) onWay?.((way = side));
    if (player.body.bottom > GROUND + 60) fell();
    if (!standing()) airborne ||= time;
    else { if (airborne && time - airborne > 150) play("land"); airborne = 0; }
    if (!held?.isDown) held = null;
    const dir = paused ? 0 : Math.sign([...keys].reduce((sum, k) => sum + DIRS[k], 0));
    if (dir) stop();
    // a held finger keeps steering as the camera scrolls, unless it was a tap on a ledge or monster
    if (held && (!goal?.picked || held.getDistance() > 24)) goal = steer(held.positionToCamera(this.cameras.main), me(), ledges);

    if (goal?.foe >= 0 && standing() && inReach(monsters[goal.foe])) { stop(); onAttack(); }
    let x = landing ? ledges[landing.ledge][0] + landing.dx : player.x, wait = false;
    if (standing() && player.body.velocity.y >= 0) {
      landing = null;
      x = player.x;
      if (goal) {
        if (goal.foe >= 0) goal.dx = monsters[goal.foe].x - ledges[goal.ledge][0];
        const move = route();
        ({ x, wait } = move);
        landing = move.land || null;
        if (move.jump && !ledges[on]?.[3]) jump();
      }
    }
    if (!paused && standing() && ledges[on]?.[3]) { // a mushroom or a gust throws him up by itself, for as long as he stays on it
      if (goal?.ledge === on) goal = null;
      jump();
      const cap = drawn[on - grounds];
      if (type !== "cloud") this.tweens.add({ targets: cap, scaleY: cap.scaleY * 0.7, y: cap.y + 36, duration: 90, yoyo: true });
    }
    const wind = inWind();
    if (wind && player.body.bottom > wind[1] + 4) player.setVelocityY(-420);
    const dx = dir ? dir * 1000 : x - player.x;
    const moving = Math.abs(dx) > 10;
    if (goal && !moving && standing() && !landing && !wait) goal = null;
    player.setVelocityX(moving ? Math.sign(dx) * SPEED : 0);
    if (moving) player.setFlipX(dx > 0); // scarf trails behind
    if (moving && standing() && Math.abs(player.x - start) > 60) onDid("walk");
    const pose = time < attackUntil ? "attack" : !standing() || wind ? "jump" : moving && !ride ? ["walkA", "idle", "walkB", "idle"][Math.floor(time / 110) % 4] : "idle";
    if (player.texture.key !== pose) player.setTexture(pose);
  }

  // Clouds that move, and him with the one he stands on.
  function drift(ms) {
    if (!movers.length) return;
    const on = standing() ? standingOn(me(), ledges) : -1, was = ledges;
    if (!paused) clock += ms;
    ledges = ledgesAt(path, clock);
    movers.forEach(({ i, parts, body }) => {
      const dx = ledges[i][0] - was[i][0], dy = ledges[i][1] - was[i][1];
      for (const thing of i === on ? [...parts, player] : parts) { thing.x += dx; thing.y += dy; }
      body.updateFromGameObject();
    });
  }
  // Into the water or through the clouds: a heart lost, and back to where he last stood on something that keeps still.
  // Keys let go, and no second heart straight after, so one slip never costs two.
  function fell() {
    play("splash");
    const s = scene();
    keys.clear();
    if (s.time.now > sparedUntil) { sparedUntil = s.time.now + 2500; onFall?.(); }
    if (type === "flower") { const drops = s.add.image(player.x, GROUND + 26, "splash").setOrigin(0.5, 0.9).setDisplaySize(180, 100); s.tweens.add({ targets: drops, alpha: 0, y: GROUND - 10, duration: 700, onComplete: () => drops.destroy() }); }
    stop();
    player.setPosition(safe.x, safe.feet - 60).setVelocity(0, 0);
    s.tweens.add({ targets: player, alpha: { from: 0.2, to: 1 }, duration: 250, repeat: 2 });
  }
  // How each monster moves on its spot.
  function stir(m, time, delta) {
    if (m.way === "hop") { const t = time + m.nth * 400, k = Math.min(1, (t % 1300) / 500), d = Math.floor(t / 1300) % 2 ? 1 : -1; m.x = m.home + 40 * d * (2 * k - 1); m.y = m.top - 240 * k * (1 - k); }
    else if (m.way === "float") { m.x = m.home + 60 * Math.sin(time / 900); m.y = m.top - 24 + 10 * Math.sin(time / 420); }
    else if (m.way === "hide") { // up from behind the bush when he comes near
      const near = Math.abs(m.x - player.x) < 320 && Math.abs(m.top - player.body.bottom) < 200;
      m.down += ((near ? 0 : HIDE) - m.down) * (1 - Math.exp(-delta / 90));
      m.y = m.top + m.down;
      m.setCrop(0, 0, 480, 600 * (0.953 - m.down / 220) + 12);
    } else m.y = m.top - 7 + 7 * Math.sin(time / 300 + m.nth);
  }

  // The pet trots behind him, never past the edge of what he stands on.
  function follow(time, delta) {
    if (standing()) petFeet = player.body.bottom;
    const gap = petFeet < GROUND - 4 ? 55 : 100, side = player.flipX ? -1 : 1, on = standing() ? ledges[standingOn(me(), ledges)] : null;
    const x = on ? Math.min(Math.max(player.x + side * gap, on[0] - on[2] / 2 + 30), on[0] + on[2] / 2 - 30) : player.x + side * gap, far = x - pet.x;
    const k = 1 - Math.exp(-delta / 130), moving = Math.abs(far) > 12;
    pet.x += far * k;
    pet.feet = (pet.feet ?? GROUND) + (petFeet - (pet.feet ?? GROUND)) * k;
    const cheering = time < cheerUntil;
    pet.y = pet.feet - (moving || cheering ? Math.abs(Math.sin(time / 95)) * (cheering ? 26 : 12) : 0);
    pet.setTexture(cheering ? "pethappy" : "petidle");
  }
  const cheer = () => { cheerUntil = scene().time.now + 1300; };

  const game = new Phaser.Game({
    type: Phaser.AUTO, parent, transparent: true,
    audio: { noAudio: true }, // sound.js plays everything
    input: { activePointers: 4 }, // a thumb resting on the iPad must not block his taps
    scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
    physics: { default: "arcade", arcade: { gravity: { y: GRAVITY } } },
    scene: { create, update },
  });
  await whenReady;
  // Phaser's own check stays one turn behind when a phone is turned
  const sized = new ResizeObserver(() => { const { width, height } = parent.getBoundingClientRect(); if (width && height) game.scale.setParentSize(width, height); });
  sized.observe(parent);
  window.addEventListener("keydown", onKey);
  window.addEventListener("keyup", onKey);
  window.addEventListener("blur", dropKeys);
  const scene = () => game.scene.scenes[0];

  return {
    setPaused(v) { paused = v; stop(); },
    // index of a living monster within reach, else null (after a swing at thin air)
    attack() {
      const i = monsters.findIndex(inReach);
      if (i >= 0) player.setFlipX(monsters[i].x > player.x);
      attackUntil = scene().time.now + 260;
      return i >= 0 ? i : null;
    },
    defeat(i) {
      cheer();
      const m = monsters[i], next = relay && i + 1 < foes.length && monsters[i + 1], s = scene();
      m.out = true;
      if (m.bush) s.tweens.add({ targets: m.bush, alpha: 0, duration: 500 });
      if (foes[i]?.free) { m.setTexture("free" + i).setOrigin(0.5, 0.953).setDisplaySize(176, 220); s.tweens.add({ targets: m, y: m.y - 40, duration: 260, yoyo: true, repeat: 5 }); }
      else if (next) {
        // the thief runs for it and waits further on
        s.tweens.add({ targets: m, x: m.x + 900, y: m.y - 60, duration: 1100, ease: "Quad.easeIn", onComplete: () => { m.setVisible(false); next.out = false; next.setVisible(true); } });
      } else s.tweens.add({ targets: m, alpha: 0, angle: 60, duration: 500, onComplete: () => m.setVisible(false) });
    },
    // characters to find, one per spot, in place of the last ones
    deal(characters, spots) {
      stop();
      monsters.forEach((m) => { scene().tweens.killTweensOf(m); m.destroy(); });
      monsters = characters.map((hanzi, i) => {
        const card = scene().add.rectangle(0, -76, 112, 112, 0xfff9e8).setStrokeStyle(5, 0x43262b).setRounded(24);
        const text = scene().add.text(0, -76, hanzi, { fontFamily: '"LXGW WenKai", "Kaiti SC", KaiTi, sans-serif', fontStyle: "bold", fontSize: 80, color: "#43262b", resolution: 2 }).setOrigin(0.5);
        return bob(Object.assign(scene().add.container(...spots[i], [card, text]), { top: spots[i][1] }), i);
      });
      scene().children.bringToTop(player);
    },
    mark: (i, right) => { if (right) cheer(); monsters[i].first.setFillStyle(right ? 0x9fdcae : 0xf0a08f); },
    reset() {
      stop();
      player.setPosition(start, GROUND - 100).setVelocity(0, 0).setFlipX(true);
    },
    destroy() {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", dropKeys);
      sized.disconnect(); game.destroy(true);
    },
  };
}
