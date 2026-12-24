// The Phaser side: scenery, hero movement, monsters. Questions and HUD live in Adventure.jsx.
import Phaser from "phaser";
import { hero, jiangshi, niuTou, heiWuchang } from "../art.js";

const W = 2600, H = 600, GROUND = 520;
const MONSTERS = [[jiangshi, 850, GROUND], [niuTou, 1480, 330], [heiWuchang, 2250, GROUND]];
const LEDGES = [[1150, 420, 220], [1460, 330, 300]]; // x, top, width

const loadImage = (svg) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  // rasterised at 2x for retina; Safari needs explicit width/height on the svg
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg width="480" height="600" '));
});

function scenery(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0xfff3c4, 0xfff3c4, 0x8fcfc6, 0x8fcfc6).fillRect(-2000, 0, 6000, H);
  const far = scene.add.graphics().setScrollFactor(0.3, 1);
  for (let i = -2; i < 14; i++) {
    const x = i * 190, top = 200 + ((i * 71 + 700) % 130);
    far.fillStyle(i % 2 ? 0x3f7f9e : 0x5fa3a8).fillRoundedRect(x, top, 130, H - top, 60);
    far.fillStyle(0xa9d6b8).fillRoundedRect(x + 18, top + 14, 36, 120, 18);
  }
  const clouds = scene.add.graphics().setScrollFactor(0.6, 1);
  for (let i = 0; i < 12; i++) {
    const x = i * 260 - 100, y = 90 + ((i * 97) % 280);
    clouds.fillStyle(i % 3 ? 0xfbd9c4 : 0xfff6d8, 0.9);
    clouds.fillRoundedRect(x, y, 170, 36, 18).fillCircle(x + 55, y + 4, 26).fillCircle(x + 100, y + 8, 32);
  }
}

export async function createWorld(parent, belt) {
  const [heroImg, ...monsterImgs] = await Promise.all(
    [hero({ outfit: "robe", weapon: "none", belt }), ...MONSTERS.map(([art]) => art())].map(loadImage));
  let player, targetX = null, held = null, paused = false, monsters = [], ready;
  const whenReady = new Promise((r) => (ready = r));

  function create() {
    const scene = this;
    scenery(scene);
    scene.textures.addImage("hero", heroImg);
    scene.physics.world.setBounds(0, 0, W, H);

    const ground = scene.physics.add.staticGroup();
    const block = (x, top, width, height) => {
      const r = scene.add.rectangle(x, top + height / 2, width, height, 0x6fae6a).setStrokeStyle(4, 0x3a2430);
      scene.add.rectangle(x, top + 9, width - 4, 12, 0x9fd18b);
      ground.add(r);
    };
    block(W / 2, GROUND, W, H - GROUND + 10);
    LEDGES.forEach(([x, top, width]) => block(x, top, width, 26));
    // one-way ledges: jump up through them, land on top
    ground.getChildren().slice(1).forEach((r) => Object.assign(r.body.checkCollision, { down: false, left: false, right: false }));

    monsters = MONSTERS.map(([, x, top], i) => {
      scene.textures.addImage("m" + i, monsterImgs[i]);
      const m = scene.add.image(x, top, "m" + i).setOrigin(0.5, 0.95).setDisplaySize(132, 165);
      scene.tweens.add({ targets: m, y: top - 12, duration: 600 + i * 90, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      return m;
    });

    player = scene.physics.add.sprite(200, GROUND - 120, "hero").setOrigin(0.5, 0.95).setDisplaySize(132, 165);
    player.body.setSize(180, 440).setOffset(150, 130);
    player.setCollideWorldBounds(true);
    scene.physics.add.collider(player, ground);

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
    const moving = Math.abs(dx) > 8;
    if (!moving) targetX = null;
    player.setVelocityX(moving ? Math.sign(dx) * 260 : 0);
    if (moving) player.setFlipX(dx > 0); // scarf trails behind
    player.setAngle(moving && player.body.blocked.down ? Math.sin(time / 70) * 5 : 0);
  }

  const game = new Phaser.Game({
    type: Phaser.AUTO, parent, transparent: true,
    scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
    physics: { default: "arcade", arcade: { gravity: { y: 1400 } } },
    scene: { create, update },
  });
  await whenReady;
  const scene = () => game.scene.scenes[0];
  const flash = (obj) => { obj.setTintFill(0xffffff); scene().time.delayedCall(120, () => obj.clearTint()); };

  return {
    jump() { if (!paused && player.body.blocked.down) player.setVelocityY(-640); },
    setPaused(v) { paused = v; targetX = held = null; },
    // index of a living monster within reach, else null (after a swing at thin air)
    attack() {
      const i = monsters.findIndex((m) => m.visible && Math.abs(m.x - player.x) < 150 && Math.abs(m.y - player.y) < 110);
      const dir = i >= 0 ? Math.sign(monsters[i].x - player.x) || 1 : player.flipX ? 1 : -1;
      const slash = scene().add.arc(player.x + dir * 70, player.y - 70, 45, -60, 60, false).setStrokeStyle(10, 0xffffff).setScale(dir, 1);
      scene().tweens.add({ targets: slash, alpha: 0, x: slash.x + dir * 30, duration: 220, onComplete: () => slash.destroy() });
      return i >= 0 ? i : null;
    },
    hit(i, dead) {
      const m = monsters[i];
      flash(m);
      if (dead) scene().tweens.add({ targets: m, alpha: 0, angle: 90, duration: 500, onComplete: () => m.setVisible(false) });
    },
    hurt() { flash(player); scene().cameras.main.shake(180, 0.01); },
    reset() {
      targetX = null;
      player.setPosition(200, GROUND - 120).setVelocity(0, 0);
      monsters.forEach((m) => m.setVisible(true).setAlpha(1).setAngle(0));
    },
    destroy() { game.destroy(true); },
  };
}
