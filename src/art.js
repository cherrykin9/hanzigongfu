// Character art as SVG strings (240x300, feet at y=285). Used by the design sheet now, game sprites later.
const INK = "#3A2430";
const P = (d, fill, w = 2.2) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L = (d, color = INK, w = 2.2, o = 1) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round"/>`;
const F = (d, fill = "#2A1030", o = 0.16) => `<path d="${d}" fill="${fill}" opacity="${o}"/>`; // shade / highlight
const E = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const O = (cx, cy, rx, ry, fill, w = 2.2) => E(cx, cy, rx, ry, fill, `stroke="${INK}" stroke-width="${w}"`);
const mirror = (s) => `<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
const both = (s) => s + mirror(s);
const wrap = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300">${E(120, 286, 58, 7, "#000", 'opacity=".15"')}${body}</svg>`;

const legs = (pants, boot) => both(
  P("M97 196 C92 222 96 240 99 266 L113 266 C114 240 120 222 121 204 Z", pants) + L("M103 230 Q108 236 113 232", INK, 1.6, 0.5) +
  P("M98 258 C99 270 96 274 88 278 C82 284 90 287 100 286 L114 285 C117 278 114 268 114 258 Z", boot) + L("M98 263 Q106 267 114 263", "#F5C242", 3)
);
// one left arm (sleeve + hand); mirrored for the right
const sleeve = (fill, cuff) => P("M100 118 C82 121 74 140 66 157 C59 171 57 182 57 190 L75 195 C77 184 82 172 87 165 C94 153 101 146 104 136 Z", fill) + L("M70 162 Q77 163 84 169", INK, 1.6, 0.5) + L("M58 188 L75 193", cuff, 5);
const hand = (skin) => P("M60 193 C54 200 54 212 61 216 C68 220 74 213 74 207 C76 210 81 210 80 205 C79 199 76 196 73 194 Z", skin) + L("M61 208 L66 214 M66 205 L70 212", INK, 1.2, 0.6);
const arms = (fill, cuff, skin) => both(sleeve(fill, cuff) + hand(skin));
const tunic = (fill, trim, hem = 222) =>
  P(`M100 116 Q120 110 140 116 C154 122 150 140 143 156 C140 166 141 174 143 180 C148 192 156 208 160 ${hem} Q138 ${hem + 9} 120 ${hem - 2} Q102 ${hem + 9} 80 ${hem} C84 208 92 192 97 180 C99 174 100 166 97 156 C90 140 86 122 100 116 Z`, fill) +
  F(`M133 118 C148 128 144 144 141 156 C138 170 148 192 158 ${hem - 2} Q146 ${hem + 4} 134 ${hem} C140 196 126 170 133 118 Z`) +
  L("M105 190 Q102 204 96 216 M135 188 Q139 202 138 214", INK, 1.6, 0.5) +
  L("M107 115 Q116 136 135 160 M133 115 Q128 130 120 139", trim, 6);
const neck = (skin) => P("M110 96 L110 116 Q120 126 130 116 L130 96 Z", skin) + F("M110 102 Q120 114 130 102 L130 110 Q120 118 110 110 Z");
const ear = (skin, pointed) => both(pointed ? P("M91 66 L68 52 Q76 76 92 86 Z", skin) : O(89, 77, 6, 9, skin));
const face = (skin) => P("M89 68 C88 86 98 100 112 107 Q120 110 128 107 C142 100 152 86 151 68 C152 42 138 32 120 32 C102 32 88 42 89 68 Z", skin) + F("M140 48 C152 66 148 92 128 106 C142 90 144 70 140 48 Z", "#8A2A30", 0.14);
const eyes = (iris = "#4A2A20", y = 76) => both(
  `<path d="M98 ${y} Q106 ${y - 8} 115 ${y} Q107 ${y + 6} 98 ${y} Z" fill="#fff"/>` + E(107, y - 0.5, 4.6, 5.4, iris) + E(108.6, y - 2.5, 1.6, 1.6, "#fff") + L(`M97 ${y} Q106 ${y - 9} 116 ${y - 1}`, INK, 2.6)
);
const brows = (tilt, color = INK, y = 64) => both(L(`M97 ${y - tilt} Q106 ${y - 3} 115 ${y + tilt}`, color, 3.2));
const nose = L("M121 82 Q124 88 119 89", INK, 1.6, 0.6);
const smile = L("M110 95 Q120 103 131 94", INK, 2.4);
const frown = L("M111 99 Q120 93 129 99", INK, 2.4);
const fangs = P("M112 97 L114.5 104 L117 98 Z", "#fff", 1.2) + P("M123 98 L125.5 104 L128 97 Z", "#fff", 1.2);
const blush = both(E(100, 88, 7, 4, "#F0807A", 'opacity=".45"'));

export function hero({ tunic: cloth = "#F2A93B", belt = "#FFD23F", weapon = "staff", armour = false, cape = false } = {}) {
  const skin = "#F5CBA0", hair = "#2B1D22";
  return wrap(
    (cape ? P("M100 118 C70 150 62 210 34 258 C58 250 70 262 86 256 C100 266 140 262 156 250 C170 262 188 250 204 254 C176 210 170 150 140 118 Z", "#7C4DCC") + L("M80 170 Q72 215 58 246 M162 172 Q170 214 186 244", INK, 1.6, 0.45) : "") +
    P("M136 112 C172 104 178 150 222 130 C214 150 206 154 196 156 C206 160 218 158 228 154 C206 188 168 168 142 128 Z", "#E8402F") +
    legs("#3E5C76", "#3A2430") + neck(skin) + tunic(cloth, "#FFF3D6") +
    (armour ? P("M101 122 Q120 116 139 122 C146 140 142 158 138 170 Q120 182 102 170 C98 158 94 140 101 122 Z", "#C9D2DC") + L("M100 144 Q120 154 140 144 M102 158 Q120 169 138 158", INK, 1.6) + O(120, 134, 7, 7, "#F5C242") + both(P("M104 114 C86 112 76 126 78 142 C88 134 98 134 106 134 Z", "#C9D2DC")) : "") +
    P("M97 172 Q120 184 143 172 L145 186 Q120 198 95 186 Z", belt) + P("M103 188 C100 204 94 214 91 224 L103 227 C108 214 112 202 113 191 Z", belt) + P("M108 191 C112 204 112 212 114 220 L124 217 C120 206 119 198 118 192 Z", belt) + O(108, 187, 6, 5, belt) +
    ear(skin) + face(skin) +
    // tousled short hair, no topknot
    P("M88 76 C78 56 80 34 96 24 C98 16 108 12 116 17 C126 8 142 12 146 22 C158 22 166 36 160 46 C168 58 160 70 153 80 C153 70 150 62 145 57 C146 62 143 64 140 63 C134 56 130 52 128 46 C124 56 112 62 100 62 C103 59 104 57 104 54 C96 58 92 66 88 76 Z", hair) +
    L("M100 30 Q112 20 128 24 M134 22 Q148 28 152 40", "#7A5A66", 3, 0.8) +
    P("M91 52 Q120 37 151 52 L151 60 Q120 47 91 60 Z", "#E8402F", 1.8) +
    brows(2.5, hair) + eyes() + nose + blush + P("M109 95 Q120 109 132 94 Q120 98 109 95 Z", "#fff", 2) +
    (weapon === "staff" ? P("M178 56 L184 57 L172 280 L165 279 Z", "#A8663A") + L("M180.5 62 L179.6 80 M169.5 252 L168.5 272", "#F5C242", 6) : "") +
    (weapon === "sword" ? P("M167 196 C172 150 178 100 196 54 C198 80 190 130 179 198 Z", "#E8EEF2") + L("M176 188 Q182 130 193 72", "#9AA8B6", 1.6) + P("M158 194 Q172 204 188 198 L187 204 Q172 211 158 201 Z", "#F5C242") + P("M167 204 L177 205 L173 230 L164 228 Z", "#7A3E24") : "") +
    sleeve(cloth, "#FFF3D6") + hand(skin) + mirror(sleeve(cloth, "#FFF3D6") + hand(skin))
  );
}

// 黑无常 / 白无常 share one body
function wuchang(dark) {
  const skin = "#BFE3E0", cloth = dark ? "#2F2A3D" : "#F7F4EC", trim = dark ? "#F7F4EC" : "#2F2A3D", hair = dark ? "#3D4A66" : "#D9DCE6";
  return wrap(
    both(P("M95 56 C68 90 82 130 62 168 C78 164 84 160 90 152 C88 164 86 168 82 176 C104 164 108 130 106 100 Z", hair)) +
    legs(cloth, "#2F2A3D") + neck(skin) + tunic(cloth, trim, 248) + P("M98 170 Q120 182 142 170 L144 181 Q120 193 96 181 Z", "#D9483B") +
    P("M106 184 C104 204 98 216 100 232 L110 230 C110 214 114 200 115 188 Z", "#D9483B") + arms(cloth, trim, skin) +
    ear(skin, true) + face(skin) +
    P("M92 50 C96 24 104 4 120 4 C136 4 144 24 148 50 Z", dark ? "#2F2A3D" : "#F7F4EC") + P("M88 46 Q120 34 152 46 L152 58 Q120 46 88 58 Z", trim) +
    O(120, 24, 11, 11, "#FFF3D6", 1.8) + `<text x="120" y="29" font-size="14" font-weight="700" text-anchor="middle" fill="${INK}">${dark ? "黑" : "白"}</text>` +
    eyes("#2A2438") + brows(dark ? 3.5 : -2) + nose + blush + (dark ? frown : smile) + fangs
  );
}
export const heiWuchang = () => wuchang(true);
export const baiWuchang = () => wuchang(false);

export function jiangshi() {
  const skin = "#B9DDD6", cloth = "#2E3A6B";
  // arms held straight forward and out, the hopping pose
  const arm = P("M102 118 C86 116 64 124 46 130 L49 150 C66 148 86 146 104 142 Z", cloth) + L("M47 130 L50 149", "#5BA8E0", 6) +
    P("M46 132 C36 132 30 140 32 150 L35 158 L39 148 L41 161 L45 149 L49 157 L50 146 Z", skin);
  return wrap(
    legs(cloth, "#2F2A3D") + neck(skin) + tunic(cloth, "#5BA8E0", 250) + O(120, 172, 13, 13, "#F5C242") + L("M114 172 H126 M120 166 V178", "#C8372D", 2.4) + both(arm) +
    ear(skin, true) + face(skin) +
    P("M86 58 Q88 30 120 30 Q152 30 154 58 Q120 42 86 58 Z", "#2F2A3D") + P("M100 34 C104 14 114 8 120 8 C126 8 136 14 140 34 Q120 28 100 34 Z", "#C8372D") + O(120, 8, 5, 5, "#F5C242") +
    eyes("#2A2438") + brows(1) + blush + nose + smile + fangs +
    P("M112 36 L130 38 L127 72 L109 70 Z", "#FFD94A", 1.8) + L("M121 42 L118 66 M115 48 L126 49 M115 58 Q121 52 125 62", "#C8372D", 2)
  );
}

function beast(kind) {
  const ox = kind === "ox";
  const skin = ox ? "#8FCB8A" : "#E8907A", dark = ox ? "#5FA66A" : "#B4624F", cloth = ox ? "#C9A36B" : "#8D6CB0";
  return wrap(
    (ox ? "" : P("M146 40 C176 50 170 90 188 108 C170 108 162 100 158 90 C160 108 150 118 142 120 Z", "#6B3A2E")) +
    legs("#6B4A3A", "#3A2430") + tunic(cloth, "#FFF3D6") + P("M97 172 Q120 184 143 172 L145 186 Q120 198 95 186 Z", "#5B3A2E") + arms(cloth, "#FFF3D6", skin) +
    (ox
      ? both(P("M98 40 C78 38 62 30 62 6 C74 22 88 22 106 28 Z", "#E3CDA2") + P("M92 62 C76 54 62 56 54 62 C66 76 80 76 94 72 Z", skin))
      : both(P("M94 46 C86 28 86 12 90 2 C104 12 110 24 112 36 Z", skin) + F("M96 40 C92 26 92 18 93 12 C101 20 104 28 106 36 Z", "#8A2A30", 0.35))) +
    P("M92 50 C94 28 146 28 148 50 C154 70 142 84 142 96 C146 110 138 122 120 122 C102 122 94 110 98 96 C98 84 86 70 92 50 Z", skin) +
    P("M97 98 C100 88 140 88 143 98 C148 114 136 124 120 124 C104 124 92 114 97 98 Z", dark) + both(E(109, 104, 4, 6, INK, 'transform="rotate(20 109 104)"')) + L("M108 116 Q120 121 132 116") +
    (ox ? L("M112 112 C108 134 132 134 128 112", "#F5C242", 4) : "") +
    P(ox ? "M102 36 C106 16 134 16 138 36 C132 44 128 48 124 40 C120 50 114 46 112 40 C108 46 104 42 102 36 Z" : "M100 38 C104 18 140 20 142 40 C136 36 132 40 132 56 C126 44 122 42 118 58 C114 44 108 38 100 38 Z", ox ? "#2F6B4F" : "#6B3A2E") +
    eyes(ox ? "#8A2A22" : "#4A2A20", 70) + brows(4.5, INK, 57) +
    P("M98 118 Q120 134 142 118 C136 138 126 146 120 156 C114 146 104 138 98 118 Z", ox ? "#3C97D6" : "#2F9E68")
  );
}
export const niuTou = () => beast("ox");
export const maMian = () => beast("horse");

export function hairGhost() {
  const skin = "#CDE9E8", hair = "#24304A", dress = "#D9483B";
  return wrap(
    P("M92 42 C58 66 76 130 52 180 C44 196 34 200 28 200 C44 220 70 214 82 196 C80 214 76 222 68 232 C98 232 112 190 108 150 L134 150 C128 196 146 232 176 232 C166 220 162 212 162 198 C176 214 198 216 214 198 C196 200 184 188 178 168 C164 126 180 66 148 42 Z", hair) +
    neck(skin) +
    P("M100 116 Q120 110 140 116 C152 132 140 160 146 184 C154 212 170 228 176 252 C160 246 154 252 148 262 C140 250 128 256 122 270 C112 254 100 254 92 266 C88 250 76 248 64 256 C74 230 90 210 95 184 C100 160 88 132 100 116 Z", dress) +
    F("M134 120 C146 140 134 164 142 188 C150 212 164 232 170 246 C152 240 144 246 140 252 C142 210 122 180 134 120 Z") +
    L("M107 116 Q122 130 126 150 M108 186 Q104 220 94 250 M130 190 Q132 220 126 252", "#F5C242", 2.4) + arms(dress, "#F5C242", skin) +
    face(skin) + eyes("#2A2438") + brows(-1.5) + nose + blush + smile +
    P("M86 82 C74 44 90 22 122 22 C154 22 168 46 158 92 C154 70 146 56 134 48 C132 72 120 98 92 116 C104 96 106 78 104 62 C96 68 90 74 86 82 Z", hair) +
    L("M98 34 Q116 24 136 30 M130 46 Q126 76 106 100", "#6C7FA8", 2.4, 0.8)
  );
}

export function necromancer() {
  const robe = "#4A2A63", fold = "#5F3A7C", skin = "#AEC0CC";
  const skull = P("M36 34 C36 14 80 14 80 34 C80 46 74 48 72 52 L71 62 Q58 68 45 62 L44 52 C40 48 36 46 36 34 Z", "#EFD9B4") + E(49, 38, 6, 8, INK, 'transform="rotate(-18 49 38)"') + E(67, 38, 6, 8, INK, 'transform="rotate(18 67 38)"') + P("M58 45 L54 52 L62 52 Z", INK, 1) + L("M50 57 V63 M56 58 V65 M62 58 V65 M67 57 V63", INK, 1.6);
  const smoke = (x, y, c) => P(`M${x} ${y} C${x - 18} ${y + 2} ${x - 16} ${y - 20} ${x + 2} ${y - 14} C${x + 6} ${y - 30} ${x + 34} ${y - 24} ${x + 28} ${y - 10} C${x + 48} ${y - 14} ${x + 48} ${y + 4} ${x + 30} ${y} Z`, c, 1.8);
  return wrap(
    P("M54 60 C66 80 52 110 60 140 C68 180 52 230 54 282 L45 282 C40 220 56 180 49 140 C42 110 58 82 46 60 Z", "#7A4B32") + skull +
    P("M98 118 C76 130 84 170 70 206 C62 232 54 254 46 278 C62 272 72 284 86 276 C96 288 110 276 122 284 C136 274 148 288 160 276 C172 284 184 270 198 276 C186 252 178 228 170 204 C158 170 166 130 142 118 Z", robe) +
    F("M140 122 C160 140 152 172 166 206 C174 230 182 252 192 272 C178 268 172 276 162 270 C160 226 134 190 140 122 Z", "#12001F", 0.3) +
    L("M100 170 Q96 222 80 268 M122 184 Q118 232 124 276 M142 172 Q146 224 160 264", INK, 1.8, 0.6) +
    arms(robe, "#B79BE0", skin) +
    P("M82 84 C74 40 96 12 122 10 C152 8 170 40 162 88 C160 112 142 128 120 128 C98 128 84 110 82 84 Z", robe) + F("M140 20 C164 40 168 80 148 112 C158 80 156 46 140 20 Z", "#12001F", 0.35) +
    P("M94 74 C94 44 146 44 146 74 C146 100 132 114 120 114 C108 114 94 100 94 74 Z", skin) + F("M94 74 C96 52 144 52 146 74 C130 62 110 62 94 74 Z", "#12001F", 0.3) +
    both(E(107, 74, 3.5, 4.5, INK)) + brows(5, INK, 63) +
    P("M100 86 Q120 96 140 84 C136 108 104 108 100 86 Z", "#FFF3D6") + L("M103 96 Q120 103 137 95 M110 92 V104 M120 93 V106 M130 92 V104", INK, 1.6) +
    P("M94 112 Q120 136 146 112 L154 126 Q120 160 86 126 Z", fold) +
    smoke(62, 288, "#8E6BC0") + smoke(150, 292, "#B79BE0")
  );
}
