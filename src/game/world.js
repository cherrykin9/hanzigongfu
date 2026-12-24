// The Phaser side: scenery, hero movement, monsters, coins. Questions and HUD live in Adventure.jsx.
// World units match the 820-high design stage.
import Phaser from "phaser";
import { hero, HERO_POSES, jiangshi, hairGhost, heiWuchang, baiWuchang, niuTou, maMian } from "../art/chars.js";
import { farLayer, nearLayer, groundTile, ledgeArt, coinArt, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../art/scenes.js";

const W = 3200, H = 820, GROUND = 700, RES = 1.4;
const LEDGES = [[1180, 545, 230], [1520, 415, 330], [2060, 545, 230]]; // centre x, top, width
const SPOTS = [[880, GROUND], [1540, 415], [2760, GROUND]];
const COINS = [[480, 650], [560, 650], [640, 650], [1120, 490], [1180, 490], [1240, 490], [2000, 490], [2060, 490], [2120, 490], [2360, 650], [2440, 650]];
export const FOES = { home: [jiangshi, hairGhost, baiWuchang], bamboo: [jiangshi, niuTou, heiWuchang], flower: [hairGhost, maMian, baiWuchang], cloud: [niuTou, maMian, heiWuchang] };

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

export async function createWorld(parent, { look, type, onCoin }) {
  const names = ["far", "near", "ground", "coin", "ledge230", "ledge330", "m0", "m1", "m2", ...HERO_POSES];
  const images = await Promise.all([
    layer(farLayer(), FAR_SIZE), layer(nearLayer(type), NEAR_SIZE), layer(groundTile(), GROUND_SIZE), loadImage(coinArt(), 88, 88),
    loadImage(ledgeArt(230), 460, 168), loadImage(ledgeArt(330), 660, 168),
    ...FOES[type].map((art) => loadImage(art(), 480, 600)), ...HERO_POSES.map((pose) => loadImage(roomy(hero({ ...look, pose })), 1000, 640)),
  ]);
  let player, coins, targetX = null, held = null, paused = false, attackUntil = 0, monsters = [], ready;
  const whenReady = new Promise((r) => (ready = r));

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

    monsters = SPOTS.map(([x, top], i) => {
      const m = scene.add.image(x, top, "m" + i).setOrigin(0.5, 0.953).setDisplaySize(176, 220);
      scene.tweens.add({ targets: m, y: top - 14, duration: 600 + i * 90, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      return m;
    });

    player = scene.physics.add.sprite(200, GROUND - 100, "idle").setOrigin(0.5, 0.956).setDisplaySize(367, 235).setFlipX(true); // faces the way he will walk
    player.body.setSize(180, 440).setOffset(410, 172);
    player.setCollideWorldBounds(true);
    scene.physics.add.collider(player, solid);

    coins = scene.physics.add.staticGroup();
    COINS.forEach(([x, y]) => coins.add(scene.add.image(x, y, "coin").setDisplaySize(44, 44)));
    scene.physics.add.overlap(player, coins, (_, c) => { c.disableBody ? c.disableBody(true, true) : (c.body.enable = false, c.setVisible(false)); onCoin(); });

    const cam = scene.cameras.main;
    const fit = () => cam.setZoom(scene.scale.height / H);
    fit();
    scene.scale.on("resize", fit);
    cam.setBounds(0, 0, W, H).startFollow(player, true, 0.12, 0.12);
    scene.input.on("pointerdown", (p) => { held = p; });
    ready();
  }

  function update(time) {
    // a held finger keeps steering as the camera scrolls; a tap leaves the target behind
    if (held && !paused) targetX = held.positionToCamera(this.cameras.main).x;
    if (!held?.isDown) held = null;
    const dx = targetX === null || paused ? 0 : targetX - player.x;
    const moving = Math.abs(dx) > 10;
    if (!moving) targetX = null;
    player.setVelocityX(moving ? Math.sign(dx) * 350 : 0);
    if (moving) player.setFlipX(dx > 0); // scarf trails behind
    const pose = time < attackUntil ? "attack" : !player.body.blocked.down ? "jump" : moving ? ["walkA", "idle", "walkB", "idle"][Math.floor(time / 110) % 4] : "idle";
    if (player.texture.key !== pose) player.setTexture(pose);
  }

  const game = new Phaser.Game({
    type: Phaser.AUTO, parent, transparent: true,
    scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
    physics: { default: "arcade", arcade: { gravity: { y: 1900 } } },
    scene: { create, update },
  });
  await whenReady;
  const scene = () => game.scene.scenes[0];

  return {
    jump() { if (!paused && player.body.blocked.down) player.setVelocityY(-880); },
    setPaused(v) { paused = v; targetX = held = null; },
    // index of a living monster within reach, else null (after a swing at thin air)
    attack() {
      const i = monsters.findIndex((m) => m.visible && Math.abs(m.x - player.x) < 200 && Math.abs(m.y - player.y) < 130);
      if (i >= 0) player.setFlipX(monsters[i].x > player.x);
      attackUntil = scene().time.now + 260;
      return i >= 0 ? i : null;
    },
    defeat(i) {
      const m = monsters[i];
      scene().tweens.add({ targets: m, alpha: 0, angle: 60, duration: 500, onComplete: () => m.setVisible(false) });
    },
    reset() {
      targetX = held = null;
      player.setPosition(200, GROUND - 100).setVelocity(0, 0).setFlipX(true);
      monsters.forEach((m) => m.setVisible(true).setAlpha(1).setAngle(0));
    },
    destroy() { game.destroy(true); },
  };
}
