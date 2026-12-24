// Character art as SVG strings (240x300, feet at y=285). Used by the design sheet now, game sprites later.
const INK = "#3A2430";
const s = (w = 3.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill, w) => `<path d="${d}" fill="${fill}" ${s(w)}/>`;
const L = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const limb = (d, color, w = 20) => L(d, INK, w + 7) + L(d, color, w);
const C = (cx, cy, r, fill, w) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${s(w)}/>`;
const E = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const wrap = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">${E(120, 286, 62, 9, "#000", 'opacity=".15"')}${body}</svg>`;
const blush = (y = 128) => E(88, y, 10, 6, "#F0807A", 'opacity=".55"') + E(152, y, 10, 6, "#F0807A", 'opacity=".55"');
const eyes = (y = 112, color = INK) => [100, 140].map((x) => E(x, y, 7, 9, color) + E(x + 2.5, y - 3.5, 2.6, 2.6, "#fff")).join("");
const brows = (tilt, color = INK, y = 96) => L(`M88 ${y - tilt} L110 ${y + tilt} M152 ${y - tilt} L130 ${y + tilt}`, color, 5);
const smile = L("M108 134 Q120 145 132 134", INK, 4);
const frown = L("M108 140 Q120 130 132 140", INK, 4);
const fangs = P("M108 136 L112 145 L116 138 Z", "#fff", 2) + P("M124 138 L128 145 L132 136 Z", "#fff", 2);
const ears = (skin) => P("M70 104 L46 88 L68 128 Z", skin) + P("M170 104 L194 88 L172 128 Z", skin);
const head = (skin) => E(120, 105, 54, 52, skin, s());
const legs = (pants, shoe) => limb("M103 232 L98 272", pants, 22) + limb("M137 232 L142 272", pants, 22) + E(94, 278, 19, 10, shoe, s()) + E(146, 278, 19, 10, shoe, s());
const robe = (fill, trim) => P("M90 152 Q120 140 150 152 L170 246 Q120 262 70 246 Z", fill) + L("M102 150 L132 196 M138 150 L122 172", trim, 8);
const arm = (d, sleeve, hand, skin) => limb(d, sleeve, 24) + C(hand[0], hand[1], 12, skin);
const cloud = (y, c) => P(`M40 ${y} q-18 -2 -10 -16 q10 -10 22 0 q6 -16 24 -8 q14 8 2 20 Z`, c, 2.5);

export function hero({ tunic = "#F2A93B", belt = "#FFD23F", weapon = "staff", armour = false, cape = false } = {}) {
  const skin = "#F6CFA3", hair = "#2B1D22";
  return wrap(
    (cape ? P("M94 150 Q40 190 34 262 Q62 244 92 252 Q100 200 120 160 Z", "#7C4DCC") : "") +
    // flowing red scarf
    P("M148 150 C190 140 196 186 232 168 C214 206 180 178 154 172 Z", "#E8402F") +
    legs("#3E5C76", "#3A2430") + robe(tunic, "#FFF3D6") +
    (armour ? P("M94 154 Q120 146 146 154 L152 204 Q120 216 88 204 Z", "#C9D2DC") + L("M94 170 Q120 178 148 170 M92 188 Q120 198 150 188", INK, 2.5) + C(120, 170, 10, "#F5C242", 3) + E(86, 158, 17, 12, "#C9D2DC", s()) + E(154, 158, 17, 12, "#C9D2DC", s()) : "") +
    P("M80 205 Q120 220 160 205 L163 222 Q120 238 77 222 Z", belt) + P("M96 222 L88 256 L103 257 L108 227 Z", belt) +
    arm("M90 165 L66 192 L60 210", tunic, [60, 212], skin) +
    C(68, 114, 11, skin) + C(172, 114, 11, skin) + head(skin) +
    P("M66 108 C58 56 92 44 120 46 C152 44 184 58 174 110 C166 92 160 82 150 76 C146 90 132 88 126 76 C116 92 98 90 94 78 C84 86 72 94 66 108 Z", hair) +
    C(120, 40, 18, hair) + L("M104 48 Q120 56 136 48", "#E8402F", 7) +
    P("M68 82 Q120 62 172 82 L170 93 Q120 75 70 93 Z", "#E8402F", 3) +
    brows(4, hair, 94) + eyes(112) + blush() + L("M106 132 Q120 150 136 131", INK, 4) +
    (weapon === "staff" ? limb("M184 70 L170 262", "#A8663A", 9) + L("M183 80 L181.5 96 M172.5 238 L171 254", "#F5C242", 10) : "") +
    (weapon === "sword" ? P("M172 190 L178 78 L188 62 L194 82 L188 192 Z", "#E8EEF2") + L("M164 192 L198 194", "#F5C242", 10) + limb("M180 196 L178 222", "#7A3E24", 9) : "") +
    arm("M150 165 L170 184 L178 194", tunic, [179, 196], skin)
  );
}

// 黑无常 / 白无常 share one body
function wuchang(dark) {
  const skin = "#BFE3E0", cloth = dark ? "#2F2A3D" : "#F7F4EC", trim = dark ? "#F7F4EC" : "#2F2A3D", hair = dark ? "#3D4A66" : "#D9DCE6";
  return wrap(
    P("M68 100 Q50 180 72 200 L96 150 Z M172 100 Q190 180 168 200 L144 150 Z", hair) +
    legs(cloth, "#2F2A3D") + robe(cloth, trim) + L("M82 210 Q120 226 158 210", "#D9483B", 9) +
    arm("M90 165 L62 196", cloth, [58, 202], skin) + arm("M150 165 L178 188", cloth, [182, 193], skin) +
    ears(skin) + head(skin) +
    P("M80 70 Q92 4 120 4 Q148 4 160 70 Z", dark ? "#2F2A3D" : "#F7F4EC") + P("M74 66 Q120 52 166 66 L166 80 Q120 66 74 80 Z", trim) +
    C(120, 40, 17, "#FFF3D6", 3) + `<text x="120" y="47" font-size="20" font-weight="700" text-anchor="middle" fill="${INK}">${dark ? "黑" : "白"}</text>` +
    eyes() + blush() + brows(dark ? 4 : -3) + (dark ? frown : smile) + fangs
  );
}
export const heiWuchang = () => wuchang(true);
export const baiWuchang = () => wuchang(false);

export function jiangshi() {
  const skin = "#B9DDD6", cloth = "#2E3A6B";
  return wrap(
    legs(cloth, "#2F2A3D") + robe(cloth, "#5BA8E0") + C(120, 205, 18, "#F5C242", 3) +
    ears(skin) + head(skin) +
    P("M68 90 Q70 50 120 50 Q170 50 172 90 Q120 72 68 90 Z", "#2F2A3D") + P("M88 56 Q120 14 152 56 Z", "#C8372D") + C(120, 32, 7, "#F5C242", 3) +
    eyes() + blush() + smile + fangs +
    P("M108 48 L132 48 L132 98 L108 98 Z", "#FFD94A", 3) + L("M120 55 L120 91 M113 61 L127 61 M114 74 Q120 67 126 78 M113 86 L127 83", "#C8372D", 3) +
    // both arms straight out, the hopping-vampire pose
    arm("M92 168 L58 172", cloth, [44, 172], skin) + arm("M148 168 L182 172", cloth, [196, 172], skin)
  );
}

function beast(kind) {
  const ox = kind === "ox";
  const skin = ox ? "#8FCB8A" : "#E8907A", scarf = ox ? "#3C97D6" : "#2F9E68";
  return wrap(
    legs("#6B4A3A", "#3A2430") + robe(ox ? "#C9A36B" : "#8D6CB0", "#FFF3D6") +
    arm("M90 165 L64 195", skin, [60, 202], skin) + arm("M150 165 L176 195", skin, [180, 202], skin) +
    (ox
      ? P("M80 68 Q42 60 46 22 Q62 50 96 52 Z M160 68 Q198 60 194 22 Q178 50 144 52 Z", "#D8C39A") + P("M70 92 L32 88 Q46 112 74 108 Z M170 92 L208 88 Q194 112 166 108 Z", skin)
      : P("M76 74 L66 20 L106 56 Z M164 74 L174 20 L134 56 Z", skin)) +
    head(skin) +
    P(ox ? "M96 56 Q120 26 144 56 Q132 82 120 66 Q108 82 96 56 Z" : "M90 58 Q120 24 150 58 Q140 56 136 78 Q126 60 118 80 Q110 60 90 58 Z", ox ? "#2F6B4F" : "#6B3A2E") +
    eyes(104) + brows(6, INK, 88) +
    E(120, 138, 36, 25, ox ? "#5FA66A" : "#A8584C", s()) + E(108, 135, 5, 7, INK) + E(132, 135, 5, 7, INK) + L("M106 152 Q120 158 134 152", INK, 3) +
    (ox ? L("M107 146 Q120 176 133 146", "#F5C242", 6) : "") +
    P("M82 164 Q120 182 158 164 L120 200 Z", scarf)
  );
}
export const niuTou = () => beast("ox");
export const maMian = () => beast("horse");

export function hairGhost() {
  const skin = "#CDE9E8", hair = "#24304A";
  return wrap(
    P("M62 110 C40 190 70 210 48 252 C90 250 96 210 100 170 L140 170 C144 210 150 250 192 252 C170 210 200 190 178 110 Z", hair) +
    P("M92 154 Q120 144 148 154 L164 238 Q150 270 120 252 Q96 274 76 238 Z", "#D9483B") + L("M120 152 Q136 160 138 178", "#F5C242", 4) +
    arm("M92 168 L72 204", "#D9483B", [70, 212], skin) + arm("M148 168 L168 204", "#D9483B", [170, 212], skin) +
    head(skin) + eyes() + blush() + smile +
    P("M64 118 C56 52 96 46 124 48 C160 46 188 70 176 122 C162 88 150 76 132 68 C128 100 110 130 74 160 C82 130 80 110 82 92 C72 98 68 108 64 118 Z", hair)
  );
}

export function necromancer() {
  const robeC = "#4A2A63", skin = "#AEC0CC";
  const skull = E(46, 44, 26, 24, "#EFD9B4", s()) + P("M32 60 L60 60 L56 76 L36 76 Z", "#EFD9B4") + E(36, 46, 7, 9, INK) + E(56, 46, 7, 9, INK) + L("M41 68 L41 74 M46 68 L46 74 M51 68 L51 74", INK, 2.5);
  return wrap(
    cloud(284, "#8E6BC0") + limb("M46 76 Q56 170 44 276", "#7A4B32", 11) + skull +
    E(100, 278, 18, 9, skin, s()) + E(140, 278, 18, 9, skin, s()) +
    P("M86 150 Q120 136 154 150 L188 274 Q120 290 66 274 Z", robeC) +
    P("M58 112 C50 40 92 24 124 26 C170 26 192 60 182 118 C178 150 158 168 120 170 C82 168 62 148 58 112 Z", robeC) +
    E(120, 108, 46, 48, skin, s()) + E(103, 98, 5, 6, INK) + E(139, 98, 5, 6, INK) + brows(7, INK, 82) +
    P("M86 118 Q120 130 156 116 Q146 150 120 150 Q94 148 86 118 Z", "#FFF3D6") + L("M90 130 Q120 140 151 128 M104 123 L104 146 M120 126 L120 149 M137 123 L137 145", INK, 2.5) +
    P("M82 152 Q120 182 158 152 L162 166 Q120 198 78 166 Z", "#5F3A7C") +
    arm("M88 172 L62 182", robeC, [50, 184], skin) + arm("M152 172 L192 188", robeC, [202, 186], skin) +
    cloud(292, "#B79BE0").replace("M40", "M160")
  );
}
