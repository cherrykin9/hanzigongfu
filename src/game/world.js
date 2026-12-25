// The Phaser side: scenery, hero movement, monsters, coins. Questions and HUD live in Adventure.jsx.
// World units match the 820-high design stage.
import Phaser from "phaser";
import { hero, HERO_POSES, jiangshi, hairGhost, heiWuchang, baiWuchang, niuTou, maMian, lanternGhost, foxSpirit, stoneLion, nian } from "../art/chars.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { play } from "./sound.js";
import { GROUND, LEDGES, tapGoal, nextMove } from "./moves.js";
import { hiddenChest, HIDDEN_SIZE } from "../art/chest.js";
import { farLayer, nearLayer, groundTile, ledgeArt, coinArt, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../art/scenes.js";

const W = 3200, H = 820, RES = 1.4;
const SPOTS = [[880, GROUND], [1540, 415], [2760, GROUND]];
const CHEST_AT = [1840, GROUND]; // out of sight from the start
const COINS = [[480, 650], [560, 650], [640, 650], [1120, 490], [1180, 490], [1240, 490], [2000, 490], [2060, 490], [2120, 490], [2360, 650], [2440, 650]];
// the three monsters met in an area, first to last
const FOES = { home: [jiangshi, hairGhost, baiWuchang], bamboo: [jiangshi, niuTou, heiWuchang], flower: [hairGhost, maMian, baiWuchang], cloud: [niuTou, maMian, heiWuchang] };
const P2_FOES = { home: [lanternGhost, stoneLion, hairGhost], bamboo: [foxSpirit, heiWuchang, stoneLion], flower: [lanternGhost, foxSpirit, maMian], cloud: [stoneLion, niuTou, nian] };
export const foesIn = (area) => (area.p2 ? P2_FOES : FOES)[area.type].map((draw) => draw());

const loadImage = (svg, w, h) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  // Safari needs explicit pixel sizes on the svg
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", `<svg width="${w}" height="${h}" `));
});
const layer = (svg, [w, h]) => loadImage(svg, Math.round(w * RES), Math.round(h * RES));

// extra space around the hero so a long weapon is not cut off
const roomy = (svg) => svg.replace('viewBox="0 0 240 300"', 'viewBox="-130 -20 500 320"');

// chest: hide the weekly treasure chest, which counts as one more foe after the others; onNear says when he can open it.
// spots: where foes stand. start: where he does. friend: a villager waiting nearby. onCoin: leave out for no coins.
export async function createWorld(parent, { look, type, foes = [], spots = SPOTS, start = 200, friend, friendAt = 420, chest, onNear, onCoin, onAttack, onDid }) {
  const names = ["far", "near", "ground", "coin", "ledge230", "ledge330", ...foes.map((_, i) => "m" + i), ...(friend ? ["friend"] : []), ...HERO_POSES, ...(look.pet ? ["petidle", "pethappy"] : []), ...(chest ? ["chest"] : [])];
  if (chest) spots = [...spots.slice(0, foes.length), CHEST_AT];
  const images = await Promise.all([
    layer(farLayer(), FAR_SIZE), layer(nearLayer(type), NEAR_SIZE), layer(groundTile(), GROUND_SIZE), loadImage(coinArt(), 88, 88),
    loadImage(ledgeArt(230), 460, 168), loadImage(ledgeArt(330), 660, 168),
    ...[...foes, ...(friend ? [friend] : [])].map((art) => loadImage(art, 480, 600)), ...HERO_POSES.map((pose) => loadImage(roomy(hero({ ...look, pose })), 1000, 640)),
    ...(look.pet ? ["idle", "happy"].map((mood) => loadImage(petOf(look.pet).draw(mood).replace('viewBox="0 0 240 300"', 'viewBox="-20 -20 280 350"'), 448, 560)) : []),
    ...(chest ? [loadImage(hiddenChest(), ...HIDDEN_SIZE.map((n) => n * 2))] : []),
  ]);
  const keys = new Set();
  // landing: where the jump he is in should come down
  let player, coins, goal = null, landing = null, held = null, paused = false, attackUntil = 0, airborne = 0, monsters = [], ready, pet, petFeet = GROUND, cheerUntil = 0, near = false;
  const whenReady = new Promise((r) => (ready = r));
  const bob = (m, i) => { m.scene.tweens.add({ targets: m, y: m.y - 14, duration: 600 + i * 90, yoyo: true, repeat: -1, ease: "Sine.easeInOut" }); return m; };

  function create() {
    const scene = this;
    names.forEach((name, i) => scene.textures.addImage(name, images[i]));
    const put = (key, x, y, [w, h], speed) => scene.add.image(x, y, key).setOrigin(0).setDisplaySize(w, h).setScrollFactor(speed, 1);
    put("far", 0, 0, FAR_SIZE, 0.3);
    put("near", 0, 0, NEAR_SIZE, 0.6);
    for (let x = 0; x < W; x += GROUND_SIZE[0]) put("ground", x, GROUND - 14, GROUND_SIZE, 1);
    LEDGES.forEach(([x, top, w]) => put("ledge" + w, x - w / 2, top - 14, [w, 84], 1));

    scene.physics.world.setBounds(0, 0, W, H);
    const solid = scene.physics.add.staticGroup();
    solid.add(scene.add.rectangle(W / 2, GROUND + 60, W, 120));
    // one-way ledges: jump up through them, land on top
    LEDGES.forEach(([x, top, w]) => {
      const r = scene.add.rectangle(x, top + 12, w - 30, 24);
      solid.add(r);
      Object.assign(r.body.checkCollision, { down: false, left: false, right: false });
    });

    if (friend) scene.add.image(friendAt, GROUND, "friend").setOrigin(0.5, 0.953).setDisplaySize(176, 220);
    monsters = foes.map((_, i) => bob(scene.add.image(...spots[i], "m" + i).setOrigin(0.5, 0.953).setDisplaySize(176, 220), i));
    if (chest) monsters.push(scene.add.image(...CHEST_AT, "chest").setOrigin(0.5, 0.943).setDisplaySize(300, 203));

    if (look.pet) { const w = 117 * PET_SCALE[look.pet.size]; pet = scene.add.image(start - 100, GROUND, "petidle").setOrigin(0.5, 0.876).setDisplaySize(w, w * 1.25); }

    player = scene.physics.add.sprite(start, GROUND - 100, "idle").setOrigin(0.5, 0.956).setDisplaySize(367, 235).setFlipX(true); // faces the way he will walk
    player.body.setSize(180, 440).setOffset(410, 172);
    player.setCollideWorldBounds(true);
    scene.physics.add.collider(player, solid);

    coins = scene.physics.add.staticGroup();
    if (onCoin) COINS.forEach(([x, y]) => coins.add(scene.add.image(x, y, "coin").setDisplaySize(44, 44)));
    scene.physics.add.overlap(player, coins, (_, c) => { c.disableBody ? c.disableBody(true, true) : (c.body.enable = false, c.setVisible(false)); onCoin(); });

    const cam = scene.cameras.main;
    const fit = () => cam.setZoom(scene.scale.height / H);
    fit();
    scene.scale.on("resize", fit);
    cam.setBounds(0, 0, W, H).startFollow(player, true, 0.12, 0.12);
    scene.input.on("pointerdown", tap);
    ready();
  }

  const me = () => ({ x: player.x, feet: player.body.bottom });
  const standing = () => player.body.blocked.down;
  const jump = () => { if (standing()) { player.setVelocityY(-880); play("jump"); onDid("jump"); } };
  const inReach = (m) => m.visible && Math.abs(m.x - player.x) < 200 && Math.abs(m.y - player.y) < 130;
  const stop = () => { goal = held = landing = null; };

  function tap(p) {
    if (paused) return;
    held = p;
    goal = tapGoal(p.positionToCamera(game.scene.scenes[0].cameras.main), me(), monsters.map((m, i) => ({ x: spots[i][0], top: spots[i][1], alive: m.visible })));
    if (goal.jump) jump();
  }

  const DIRS = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
  function onKey(e) {
    if (e.type === "keyup") return keys.delete(e.code);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (DIRS[e.code]) keys.add(e.code);
    if (paused) return;
    // a button reached with Tab keeps its own Space and Enter
    const onButton = document.activeElement?.tagName === "BUTTON";
    if (e.code === "ArrowUp" || e.code === "KeyW" || (e.code === "Space" && !onButton)) { e.preventDefault(); jump(); }
    else if (e.code === "Enter" && !onButton && !e.repeat) { e.preventDefault(); onAttack(); }
  }
  const dropKeys = () => keys.clear(); // keyup is lost when the window loses focus

  function update(time, delta) {
    if (pet) follow(time, delta);
    if (chest && near !== inReach(monsters.at(-1))) onNear((near = !near));
    if (!standing()) airborne ||= time;
    else { if (airborne && time - airborne > 150) play("land"); airborne = 0; }
    if (!held?.isDown) held = null;
    const dir = paused ? 0 : Math.sign([...keys].reduce((sum, k) => sum + DIRS[k], 0));
    if (dir) stop();
    // a held finger keeps steering as the camera scrolls, unless it was a tap on a ledge or monster
    if (held && (!(goal?.ledge || goal?.foe >= 0) || held.getDistance() > 24)) goal = { x: held.positionToCamera(this.cameras.main).x };

    if (goal?.foe >= 0 && standing() && inReach(monsters[goal.foe])) { stop(); onAttack(); }
    let x = goal ? landing ?? goal.x : player.x;
    if (goal && standing()) {
      const move = nextMove(goal, me());
      x = move.x;
      landing = move.jump ? x : null;
      if (move.jump) jump();
    }
    const dx = dir ? dir * 1000 : x - player.x;
    const moving = Math.abs(dx) > 10;
    if (goal && !moving && standing() && landing === null) goal = null;
    player.setVelocityX(moving ? Math.sign(dx) * 350 : 0);
    if (moving) player.setFlipX(dx > 0); // scarf trails behind
    if (moving && standing() && Math.abs(player.x - start) > 60) onDid("walk");
    const pose = time < attackUntil ? "attack" : !standing() ? "jump" : moving ? ["walkA", "idle", "walkB", "idle"][Math.floor(time / 110) % 4] : "idle";
    if (player.texture.key !== pose) player.setTexture(pose);
  }

  // The pet trots behind him; closer on a ledge, so it is not left standing on air.
  function follow(time, delta) {
    if (standing()) petFeet = player.body.bottom;
    const gap = petFeet < GROUND - 4 ? 55 : 100, side = player.flipX ? -1 : 1, x = player.x + side * gap, far = x - pet.x;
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
    scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
    physics: { default: "arcade", arcade: { gravity: { y: 1900 } } },
    scene: { create, update },
  });
  await whenReady;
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
      const m = monsters[i];
      scene().tweens.add({ targets: m, alpha: 0, angle: 60, duration: 500, onComplete: () => m.setVisible(false) });
    },
    // characters to find, one per spot, in place of the last ones
    deal(characters) {
      stop();
      monsters.forEach((m) => { scene().tweens.killTweensOf(m); m.destroy(); });
      monsters = characters.map((hanzi, i) => {
        const card = scene().add.rectangle(0, -76, 112, 112, 0xfff9e8).setStrokeStyle(5, 0x43262b).setRounded(24);
        const text = scene().add.text(0, -76, hanzi, { fontFamily: '"LXGW WenKai", "Kaiti SC", KaiTi, sans-serif', fontStyle: "bold", fontSize: 80, color: "#43262b", resolution: 2 }).setOrigin(0.5);
        return bob(scene().add.container(spots[i][0], spots[i][1], [card, text]), i);
      });
      scene().children.bringToTop(player);
    },
    mark: (i, right) => { if (right) cheer(); monsters[i].first.setFillStyle(right ? 0x9fdcae : 0xf0a08f); },
    reset() {
      stop();
      player.setPosition(start, GROUND - 100).setVelocity(0, 0).setFlipX(true);
      monsters.forEach((m) => m.setVisible(true).setAlpha(1).setAngle(0));
    },
    destroy() {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", dropKeys);
      game.destroy(true);
    },
  };
}
