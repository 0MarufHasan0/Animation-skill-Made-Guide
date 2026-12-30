// 3D figure, one-line drawings, title cards, speech bubbles, impact words, dimension lines and the pop-up book.
import * as THREE from "three";
import { hookCtx } from "./styles.js";
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const texOf = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const mixHex = (a, b, k) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

// ---------- the same character as k.stickman, modelled in 3D (clay, hologram, flat vector and explainer looks) ----------
export function figure({ mesh, mat, look, props }, { height = 2, shirt = "#e8b52c", hair = "#5b3420", hat = null, skin = "#fffdf6", top, bottom, bottomColor, pants = "#3d4c7c", sari, gamchha, beard = 0, moustache } = {}) {
  const g = new THREE.Group(), u = height / 900, at = (py) => (880 - py) * u, limb = skin === "#fffdf6" ? "#4a4458" : skin;
  const cap = (r, len, col) => mesh(new THREE.CapsuleGeometry(r * u, len * u, 8, 18), col, [0, (-len / 2) * u, 0]);
  const cyl = (r1, r2, y1, y2, col) => mesh(new THREE.CylinderGeometry(r1 * u, r2 * u, (y2 - y1) * u, 32), col, [0, at((y1 + y2) / 2), 0]);
  const joint = (x, y, parent, z = 0) => { const p = new THREE.Group(); p.position.set(x, y, z); parent.add(p); return p; };
  g.isActor = true; const spin = new THREE.Group(), body = new THREE.Group(); g.add(spin); spin.add(body);
  const legs = [-1, 1].map((s) => { const hip = joint(s * 32 * u, at(640), body); hip.add(cap(20, 105, limb)); const knee = joint(0, -112 * u, hip); knee.add(cap(20, 95, limb)); const ft = mesh(new THREE.SphereGeometry(27 * u, 20, 14), limb, [0, -106 * u, 12 * u]); ft.scale.set(1, 0.72, 1.45); knee.add(ft); return { hip, knee }; });
  const tor = mesh(new THREE.CapsuleGeometry(66 * u, 120 * u, 10, 28), sari ? mixHex(sari, "#ffffff", 0.3) : shirt, [0, at(535), 0]); body.add(tor);
  if (top === "kurta") body.add(cyl(68, 96, 470, 705, shirt));
  if (!bottom && !sari && skin !== "#fffdf6") for (const l of legs) { l.hip.add(cap(29, 105, bottomColor || pants)); l.knee.add(cap(27, 66, bottomColor || pants)); }
  if (bottom === "dhoti") { bottomColor ??= "#f4ecdb"; for (const l of legs) { const d = mesh(new THREE.CylinderGeometry(50 * u, 42 * u, 118 * u, 24), bottomColor, [0, -52 * u, 0]); l.hip.add(d); const e = mesh(new THREE.CylinderGeometry(42 * u, 33 * u, 60 * u, 24), bottomColor, [0, -24 * u, 0]); l.knee.add(e); } }
  if (sari) { body.add(cyl(70, 116, 560, 850, sari)); const s = mesh(new THREE.TorusGeometry(74 * u, 17 * u, 12, 36), sari, [0, at(505), 0]); s.rotation.set(Math.PI / 2, 0.55, 0); body.add(s); }
  if (gamchha) { const s = mesh(new THREE.TorusGeometry(56 * u, 19 * u, 12, 32), gamchha, [0, at(432), 0]); s.rotation.x = Math.PI / 2; body.add(s); const e = mesh(new THREE.CapsuleGeometry(21 * u, 120 * u, 6, 14), gamchha, [-38 * u, at(520), 66 * u]); e.scale.z = 0.5; body.add(e); }
  const sleeve = top === "kurta" ? shirt : sari ? mixHex(sari, "#ffffff", 0.3) : null, plainLimb = skin === "#fffdf6", items = { hammer: [props.hammer, 150], chisel: [props.chisel, 110] };
  const arms = [-1, 1].map((s) => { const sh = joint(s * 74 * u, at(452), body); sh.add(cap(sleeve ? 27 : 19, 105, sleeve || limb)); if (!sleeve && !plainLimb) sh.add(cap(27, 48, shirt)); const el = joint(0, -110 * u, sh); el.add(cap(18, 85, limb)); el.add(mesh(new THREE.SphereGeometry(26 * u, 20, 14), limb, [0, -98 * u, 0]));
    const hold = {}; for (const k in items) { const it = items[k][0](); it.scale.setScalar(items[k][1] * u); it.position.set(0, -98 * u, 14 * u); it.rotation.z = (-s * Math.PI) / 2; it.visible = false; el.add(it); hold[k] = it; }
    const pot = mesh(new THREE.SphereGeometry(40 * u, 24, 16), "#d9a441", [0, -140 * u, 0]); pot.visible = false; el.add(pot); hold.lota = pot; return { s, sh, el, hold }; });
  const head = joint(0, at(405), body), R = 162 * u, hc = joint(0, 165 * u, head); const skull = mesh(new THREE.SphereGeometry(R, 48, 32), skin); skull.scale.y = 1.06; hc.add(skull);
  const cv = canvas(512, 512), tex = texOf(cv), face = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 40, 30, Math.PI / 2 - 0.95, 1.9, Math.PI / 2 - 0.95, 1.9), look.mat === "holo" ? mat("#ffffff", { map: tex }) : new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); face.scale.y = 1.06; hc.add(face);
  const ctx = hookCtx(cv.getContext("2d"), look), tint = [], add = (geo, pos, scale, rx = 0) => { const m = mesh(geo, hair || skin, pos); m.scale.set(...scale); m.rotation.x = rx; hc.add(m); tint.push(m); return m; };
  if (hair) { add(new THREE.SphereGeometry(R * 1.07, 40, 20, 0, Math.PI * 2, 0, 1.22), [0, 0, 0], [1, 1.06, 1], -0.42); }
  if (beard) { const b = add(new THREE.SphereGeometry(R * 0.74, 32, 20), [0, -R * (0.58 + beard * 0.25), R * 0.36], [1.05, 0.72 + beard * 0.7, 0.8]); b.userData.b = 1; }
  if (moustache || beard) for (const s of [-1, 1]) { const m = add(new THREE.CapsuleGeometry(R * 0.085, R * 0.26, 6, 12), [s * R * 0.2, -R * 0.2, R * 1.0], [1, 1, 0.8]); m.rotation.set(0, s * 0.25, s * 1.25); }
  if (hat) { hc.add(mesh(new THREE.CylinderGeometry(R * 0.68, R * 0.72, R * 0.7, 32), hat, [0, R * 1.2, 0]), mesh(new THREE.CylinderGeometry(R * 1.12, R * 1.12, R * 0.12, 36), hat, [0, R * 0.86, 0])); }
  if (sari) { const v = mesh(new THREE.SphereGeometry(R * 1.16, 40, 24, 0, Math.PI * 2, 0, 1.95), sari, [0, 0, -R * 0.06], { side: THREE.DoubleSide }); v.rotation.x = -0.95; v.scale.y = 1.05; hc.add(v); }
  const rad = Math.PI / 180;
  g.pose = ({ face: f = "calm", armL = 14, armR = 14, walk = 0, lean = 0, talk = 0, blink = false, age = 0, sit = false, back = false, look: lk = 0, tilt = 0, hold = null, holdL = null } = {}) => {
    const sw = Math.sin(walk * Math.PI), INK = "#241726"; body.position.y = sit ? -128 * u : Math.abs(sw) * 10 * u; spin.rotation.set(0, back ? Math.PI : 0, -lean * rad);
    legs.forEach((l, i) => { const k = i ? -1 : 1; l.hip.rotation.set(sit ? -1.45 : k * sw * 0.55, 0, 0); l.knee.rotation.x = sit ? 1.45 : Math.max(0, -k * sw) * 0.5; });
    arms.forEach((a) => { const d = (a.s < 0 ? armL : armR) * rad, item = a.s < 0 ? holdL : hold; a.sh.rotation.set(walk ? a.s * sw * 0.35 : 0, 0, a.s * d); a.el.rotation.z = a.s * d * 0.25; for (const k in a.hold) a.hold[k].visible = k === item; });
    head.rotation.set(age > 0.5 ? (age - 0.5) * 0.35 : 0, lk * 0.5, -tilt * rad);
    if (hair) { const h = age > 0 ? (age < 0.5 ? mixHex(hair, "#8f8b8a", age * 2) : mixHex("#8f8b8a", "#f3f0ea", age * 2 - 1)) : hair; if (g.userData.h !== h) { g.userData.h = h; for (const m of tint) { const col = new THREE.Color(look.map ? look.map(h) : h); (m.material.uniforms ? m.material.uniforms.c.value : m.material.color).copy(col); } } }
    const c = ctx, key = [f, blink, Math.round(talk * 12), age > 0.5].join(); if (g.userData.k === key) return g; g.userData.k = key;
    c.clearRect(0, 0, 512, 512); c.lineCap = "round"; c.strokeStyle = c.fillStyle = INK; const big = f === "shock" ? 1.3 : 1;
    for (const x of [172, 340]) { const d = x < 256 ? 1 : -1; if (blink || f === "happy") { c.lineWidth = 19; c.beginPath(); c.arc(x, 236, 32, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { c.beginPath(); c.ellipse(x, 218, 24 * big, 36 * big, 0, 0, 7); c.fill(); if (look.mat !== "holo") { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x + 8, 205, 8, 0, 7); c.fill(); c.fillStyle = INK; } }
      const y = f === "shock" ? 118 : 146, k = f === "angry" ? 24 : f === "sad" ? -22 : 0; c.lineWidth = 17; c.beginPath(); c.moveTo(x - d * 38, y - k); c.lineTo(x + d * 38, y + k); c.stroke(); }
    const my = beard || moustache ? 400 : 356, open = Math.max(talk, f === "shock" ? 0.9 : 0); c.lineWidth = 17; c.beginPath();
    if (open > 0.1) { c.fillStyle = "#6b1f2a"; c.ellipse(256, my, 38 + 10 * open, 8 + 40 * open, 0, 0, 7); c.fill(); c.stroke(); } else { if (f === "sad" || f === "angry") c.arc(256, my + 48, 58, Math.PI * 1.2, Math.PI * 1.8); else c.arc(256, my - 48, 62, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
    if (age > 0.5) { c.globalAlpha = 0.4; c.lineWidth = 8; c.beginPath(); c.moveTo(200, 80); c.lineTo(312, 80); c.stroke(); c.globalAlpha = 1; }
    tex.needsUpdate = true; return g;
  };
  return g.pose();
}

// ---------- one line ----------
// Every drawing starts and ends on the ground line, so a row of them is a single unbroken stroke. y is up in the result; about 300 = a man.
const LINES = {
  gap: ({ w = 80 }) => `h${w}`,
  man: ({ walk = 0, arm = 20, mouth = 0, sad = 0 }) => { const s = Math.sin(walk * Math.PI) * 46, a = (arm * Math.PI) / 180, hx = 150 + Math.sin(a) * 105, hy = -205 + Math.cos(a) * 105, m = mouth * 14;
    return `H${58 - s} C${60 - s} -40 ${74 - s * 0.4} -80 78 -118 C70 -160 72 -205 92 -238 C96 -246 100 -250 106 -254 C58 -262 50 -345 108 -356 C156 -362 176 -330 170 -308 C186 -304 196 -296 190 -286 C184 -278 172 -280 166 -276 L${178} ${-268 - m} L${164} ${-262 + sad * 6} L${176 - sad * 6} ${-256 + m} C160 -246 148 -248 138 -246 C146 -236 150 -222 150 -212 L${hx} ${hy} l9 9 l-14 5 L150 -176 C152 -150 148 -130 142 -116 C${140 + s * 0.4} -80 ${128 + s} -40 ${130 + s} 0 h26 H230`; },
  house: () => "h20 V-150 H-6 L60 -205 V-262 h28 v34 L120 -254 L246 -150 H220 V0 H142 V-92 H96 V0 H260",
  mountain: ({ cut = 0 }) => cut ? `C40 -60 70 -150 120 -170 L170 -250 L${270 - cut * 40} -340 L${275 - cut * 40} 0 H${345 + cut * 40} L${350 + cut * 40} -330 L430 -240 L470 -170 C520 -130 560 -60 600 0` : "C40 -60 70 -150 120 -170 L170 -250 L215 -262 L262 -352 L310 -398 L356 -348 L392 -352 L430 -240 L470 -170 C520 -130 560 -60 600 0",
  tree: () => "h70 C82 -50 80 -90 74 -120 C20 -110 -4 -170 34 -200 C10 -250 60 -296 96 -276 C120 -320 186 -300 180 -258 C226 -240 214 -176 172 -176 C170 -130 126 -112 104 -122 C100 -80 100 -40 112 0 h60",
  bicycle: () => "H62 a52 52 0 1 1 1 0 L62 -52 L108 -128 L92 -140 h36 l-20 12 L144 -56 L62 -52 L144 -56 L196 -132 L108 -128 L196 -132 L190 -156 h-22 h30 L196 -132 L222 -52 L222 0 a52 52 0 1 1 1 0 H300",
  goat: () => "H52 V-70 C36 -96 40 -128 58 -134 L44 -156 L70 -138 C110 -150 150 -146 172 -140 L196 -196 L176 -226 L200 -212 L204 -236 L216 -208 C232 -204 250 -190 250 -180 C246 -168 230 -168 224 -170 L226 -146 L214 -166 C206 -130 206 -100 194 -78 V0 h-14 V-74 H72 V0 H280",
  car: () => "H40 a30 30 0 1 1 60 0 a30 30 0 1 1 -60 0 a30 30 0 1 1 60 0 H190 a30 30 0 1 1 60 0 a30 30 0 1 1 -60 0 a30 30 0 1 1 60 0 h34 V-56 C270 -76 240 -78 222 -80 L186 -132 H92 L62 -82 C30 -80 8 -70 8 -40 V0 H310",
  sun: () => "C40 0 90 -60 96 -190 a58 58 0 1 1 1 0 C100 -60 150 0 200 0",
  heart: () => "C60 0 96 -30 100 -90 C40 -140 20 -190 50 -214 C76 -232 98 -212 100 -190 C104 -212 128 -232 152 -214 C180 -190 158 -140 100 -90 C104 -30 140 0 200 0",
  bulb: () => "H72 V-60 C70 -92 28 -110 30 -166 C32 -214 68 -232 100 -232 C134 -232 168 -212 170 -166 C172 -110 130 -92 128 -60 H72 H128 V-30 H72 H128 V0 H200",
  rocket: () => "H64 L40 0 L66 -70 V-170 C68 -220 86 -250 104 -270 C122 -250 140 -220 142 -170 V-70 L168 0 L128 -34 H82 L64 -10 L82 -34 H128 L150 -8 V0 H210",
};
const svg = typeof document === "undefined" ? null : document.createElementNS("http://www.w3.org/2000/svg", "path");
// k.linePath([["mountain", 1], ["gap", 1, { w: 60 }], ["man", 1, { walk: 0.3 }]]) -> points of one stroke across the frame. `zoom` scales everything, `y` lifts the ground.
export function linePath(items, { zoom = 1, y = 0, n = 900 } = {}) {
  const segs = []; let x = 0;
  for (const [name, scale = 1, o = {}] of items) { if (!LINES[name]) throw new Error(`k.linePath: no drawing "${name}". Use ${Object.keys(LINES).join(", ")}`); svg.setAttribute("d", "M0 0 " + LINES[name](o)); const L = svg.getTotalLength(), m = Math.max(2, Math.round(L / 5)), pts = []; for (let i = 0; i <= m; i++) { const p = svg.getPointAtLength((L * i) / m); pts.push([x + p.x * scale, -p.y * scale]); } x = pts[pts.length - 1][0]; segs.push(pts); }
  const all = [[-900 / zoom, 0], ...segs.flat().map(([a, b]) => [a - x / 2, b]), [900 / zoom, 0]], acc = [0]; for (let i = 1; i < all.length; i++) acc.push(acc[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const out = []; let j = 1; for (let i = 0; i <= n; i++) { const d = (acc[acc.length - 1] * i) / n; while (j < acc.length - 1 && acc[j] < d) j++; const k = cl((d - acc[j - 1]) / (acc[j] - acc[j - 1] || 1)); out.push([mix(all[j - 1][0], all[j][0], k) * zoom, mix(all[j - 1][1], all[j][1], k) * zoom + y]); }
  return out;
}
export const morph = (a, b, k) => a.map((p, i) => [mix(p[0], b[i][0], k), mix(p[1], b[i][1], k)]);
// a sheet that fills the frame with cam pos [0, 0, 26.4], look [0, 0, 0]. show(points, 0..1 drawn)
export function oneLine({ look }, { width = 13, color = look.inkColor || "#ffffff", pen = true, ground = -130 } = {}) {
  const cv = canvas(1080, 1920), tex = texOf(cv), m = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 19.2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })), c = cv.getContext("2d");
  m.show = (pts, p = 1) => { c.clearRect(0, 0, 1080, 1920); c.lineJoin = c.lineCap = "round"; c.strokeStyle = c.fillStyle = color; c.lineWidth = width; c.beginPath(); const e = Math.max(1, Math.round((pts.length - 1) * cl(p))), X = (q) => 540 + q[0], Y = (q) => 960 - ground - q[1]; c.moveTo(X(pts[0]), Y(pts[0])); for (let i = 1; i <= e; i++) c.lineTo(X(pts[i]), Y(pts[i])); c.stroke(); if (pen && p < 1) { c.beginPath(); c.arc(X(pts[e]), Y(pts[e]), width * 1.15, 0, 7); c.fill(); } tex.needsUpdate = true; return m; };
  return m;
}

// ---------- words in the picture ----------
const plane = (cv, h, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry((h * cv.width) / cv.height, h), new THREE.MeshBasicMaterial({ map: texOf(cv), transparent: true, alphaTest: 0.35, ...o })); return m; };
const actor = (m) => { const g = new THREE.Group(); g.isActor = true; g.add(m); return g; };
export function words({ look }) {
  const font = (px, w = 900) => `${w} ${px}px ${look.font || "Montserrat"}, "Kohinoor Devanagari", "Noto Sans Devanagari", sans-serif`;
  return {
    // comic impact word on a star: k.pow("THAK!")
    pow: (text, { height = 1.6, color = "#ffd21f", edge = "#e8262b", ink = "#0b0a10", seed = 1 } = {}) => { const cv = canvas(900, 640), c = cv.getContext("2d"), star = (k, f) => { c.beginPath(); for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, r = (i % 2 ? 0.66 : 0.9 + 0.1 * Math.sin(i * 7.3 + seed)) * k; c.lineTo(450 + Math.cos(a) * 430 * r, 320 + Math.sin(a) * 300 * r); } c.closePath(); c.fillStyle = f; c.fill(); c.lineWidth = 13; c.strokeStyle = ink; c.lineJoin = "round"; c.stroke(); }; star(1, edge); star(0.82, color); let px = 190; do { c.font = font((px -= 8)); } while (c.measureText(text).width > 560); c.translate(450, 330); c.rotate(-0.09); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 26; c.strokeText(text, 0, 0); c.fillStyle = "#ffffff"; c.fillText(text, 0, 0); return actor(plane(cv, height, { depthTest: true })); },
    // speech bubble, tail at the bottom left (side: -1) or right (1)
    bubble: (text, { height = 1.3, side = -1, fill = "#ffffff", ink = "#0b0a10" } = {}) => { const L = text.split("\n"), t = canvas(8, 8).getContext("2d"); t.font = font(84); const w = Math.max(...L.map((x) => t.measureText(x).width)) + 130, h = L.length * 98 + 90, cv = canvas(Math.ceil(w + 24), Math.ceil(h + 100)), c = cv.getContext("2d"), cx = 12 + w / 2 + side * w * 0.22; c.fillStyle = fill; c.strokeStyle = ink; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath(); c.roundRect(12, 12, w, h, 60); c.fill(); c.stroke(); c.beginPath(); c.moveTo(cx - 34, 8 + h); c.lineTo(cx + side * 60, h + 86); c.lineTo(cx + 34, 8 + h); c.fill(); c.stroke(); c.fillRect(cx - 28, h - 6, 56, 14); c.fillStyle = ink; c.font = font(84); c.textAlign = "center"; c.textBaseline = "middle"; L.forEach((x, i) => c.fillText(x, 12 + w / 2, 12 + 45 + 49 + i * 98)); return actor(plane(cv, height)); },
    // measured line with end ticks: k.dim([0, 0, 0], [0, 2.4, 0], "2.4 m")
    dim: (a, b, text, { height = 0.34, color = look.inkColor || "#ffffff", off = 0.35 } = {}) => { const g = new THREE.Group(), A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), M = new THREE.MeshBasicMaterial({ color }), bar = (p, q, r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, p.distanceTo(q), 8), M); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); g.add(m); }; bar(A, B, 0.016); const s = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(0.16); for (const p of [A, B]) bar(p.clone().add(s), p.clone().sub(s), 0.016);
      const t = canvas(8, 8).getContext("2d"); t.font = font(90, 700); const cv = canvas(Math.ceil(t.measureText(text).width + 40), 120), c = cv.getContext("2d"); c.font = font(90, 700); c.fillStyle = color; c.textBaseline = "middle"; c.fillText(text, 20, 62); const m = actor(plane(cv, height)); m.position.copy(A).add(B).multiplyScalar(0.5).addScaledVector(s.clone().normalize(), -off - (Math.abs(d.y) > Math.abs(d.x) ? (height * cv.width) / 240 : 0)); g.add(m); return g; },
  };
}

// full-frame title card drawn in the style's own colours. Used by `card:` on a shot
const CARD = { silentfilm: ["#0d0c0b", "#f2ead6"], artdeco: ["#0b0e11", "#e0b65c"], blueprint: ["#1a56a6", "#eef7ff"], chalkboard: ["#000000", "#ffffff"], oneline: ["#1f7f93", "#ffffff"], hologram: ["#01060d", "#7eefff"], comic: ["#ffd21f", "#0b0a10"], watercolour: ["#f7f0e2", "#5a463c"], papercut: ["#e8574a", "#fdf8ec"], popup: ["#c9443a", "#fff7e6"], stainedglass: ["#7a1f2b", "#ffe9a8"], claymation: ["#e08a4a", "#fff4e2"], flatvector: ["#4b2a86", "#ffd98a"] };
export function cardScene(text, look, name) {
  const [bg, fg] = CARD[name] || ["#17171c", "#ffffff"], cv = canvas(1080, 1920), c = cv.getContext("2d"), scene = new THREE.Scene(); scene.background = new THREE.Color(bg);
  c.strokeStyle = c.fillStyle = fg; c.lineCap = c.lineJoin = "round"; if (name === "silentfilm" || name === "artdeco") { const sil = name === "silentfilm";
    if (sil) { c.lineWidth = 7; c.strokeRect(96, 300, 888, 1320); c.lineWidth = 2.5; c.strokeRect(116, 320, 848, 1280); for (const [x, y, sx, sy] of [[116, 320, 1, 1], [964, 320, -1, 1], [116, 1600, 1, -1], [964, 1600, -1, -1]]) { c.save(); c.translate(x, y); c.scale(sx, sy); c.lineWidth = 5; c.beginPath(); c.moveTo(0, 120); c.bezierCurveTo(20, 60, 60, 20, 120, 0); c.moveTo(24, 96); c.bezierCurveTo(70, 104, 96, 70, 74, 50); c.bezierCurveTo(56, 38, 40, 58, 54, 70); c.moveTo(96, 24); c.bezierCurveTo(104, 70, 70, 96, 50, 74); c.stroke(); c.restore(); } }
    for (const y of [560, 1360]) { c.lineWidth = 4; c.beginPath(); c.moveTo(270, y); c.lineTo(490, y); c.moveTo(590, y); c.lineTo(810, y); c.stroke(); c.beginPath(); c.moveTo(540, y - 26); c.lineTo(566, y); c.lineTo(540, y + 26); c.lineTo(514, y); c.closePath(); c.fill(); } }
  const L = text.split("\n"); let px = 150; const f = () => (c.font = `${name === "silentfilm" || name === "artdeco" ? 400 : 900} ${px}px ${look.font || "Montserrat"}, "Kohinoor Devanagari", "Noto Sans Devanagari", serif`); do { px -= 4; f(); } while (Math.max(...L.map((x) => c.measureText(x).width)) > 740 || px * 1.25 * L.length > 700);
  c.textAlign = "center"; c.textBaseline = "middle"; L.forEach((x, i) => c.fillText(x, 540, 960 + (i - (L.length - 1) / 2) * px * 1.25));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 19.2), new THREE.MeshBasicMaterial({ map: texOf(cv), transparent: true, depthWrite: false, toneMapped: false })); scene.add(m); return { scene, sheet: m, cam: [{ t: 0, pos: [0, 0, 26.4], look: [0, 0, 0] }] };
}

// ---------- pop-up book ----------
// Floor page from z = 3.6 back to the spine at z = -6, and a painted back page that swings up as the book opens.
export function book({ mesh, mat }, { w = 9.4, front = 3.6, spine = -6, tall = 9.6, sky = ["#8fcbe0", "#d6ecdf", "#fbe6bd"], land = "#b9cf8a" } = {}) {
  const g = new THREE.Group(), d = front - spine, mz = (front + spine) / 2, P = (geo, col, pos, to = g) => { const m = mesh(geo, col, pos, { ink: 0 }); to.add(m); return m; };
  P(new THREE.BoxGeometry(200, 0.2, 200), "#7a4c2c", [0, -0.75, 0]); P(new THREE.BoxGeometry(w + 0.7, 0.16, d + 0.5), "#b02a30", [0, -0.55, mz]);
  for (let i = 0; i < 5; i++) P(new THREE.BoxGeometry(w - i * 0.09, 0.075, d - i * 0.05), i % 2 ? "#dccda6" : "#f6ecd2", [0, -0.42 + i * 0.08, mz]);
  const sheet = (draw) => { const cv = canvas(1024, 1024), c = cv.getContext("2d"); draw(c); return mat("#ffffff", { map: texOf(cv) }); }, back = new THREE.Group(); back.position.set(0, -0.05, spine); g.add(back);
  P(new THREE.BoxGeometry(w + 0.7, tall + 0.5, 0.16), "#b02a30", [0, tall / 2 + 0.05, -0.32], back); for (let i = 0; i < 4; i++) P(new THREE.BoxGeometry(w - i * 0.09, tall - i * 0.05, 0.06), i % 2 ? "#dccda6" : "#f6ecd2", [0, tall / 2, -0.2 + i * 0.05], back);
  P(new THREE.PlaneGeometry(w - 0.35, tall - 0.2), sheet((c) => { const q = c.createLinearGradient(0, 0, 0, 1024); sky.forEach((s, i) => q.addColorStop(i / (sky.length - 1), s)); c.fillStyle = q; c.fillRect(0, 0, 1024, 1024); c.fillStyle = "#fff3c4"; c.beginPath(); c.arc(790, 250, 84, 0, 7); c.fill(); c.fillStyle = "#ffffff"; for (const [x, y, r] of [[210, 210, 1], [500, 340, 0.75]]) for (const [a, b, z] of [[-70, 12, 42], [-15, -16, 60], [50, 8, 46], [0, 22, 48]]) { c.beginPath(); c.arc(x + a * r, y + b * r, z * r, 0, 7); c.fill(); }
    [["#a9c7b0", 760, 70, 0], ["#8db58a", 850, 60, 2]].forEach(([f, y, h, k]) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 1024); for (let x = 0; x <= 1024; x += 16) c.lineTo(x, y - Math.sin(x * 0.007 + k) * h - Math.sin(x * 0.017 + k) * h * 0.3); c.lineTo(1024, 1024); c.fill(); }); c.strokeStyle = "#fbf3df"; c.lineWidth = 34; c.strokeRect(0, 0, 1024, 1024); }), [0, tall / 2, 0.0], back).position.z = 0.02;
  P(new THREE.PlaneGeometry(w - 0.35, d - 0.1), sheet((c) => { c.fillStyle = land; c.fillRect(0, 0, 1024, 1024); const q = c.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "rgba(70,60,30,.45)"); q.addColorStop(0.12, "rgba(70,60,30,0)"); c.fillStyle = q; c.fillRect(0, 0, 1024, 1024); c.strokeStyle = "#fbf3df"; c.lineWidth = 34; c.strokeRect(0, 0, 1024, 1024); }), [0, -0.005, mz]).rotation.x = -Math.PI / 2;
  g.isFloor = true; g.open = (k) => { back.rotation.x = 1.5 * (1 - k) - 0.1 * k; }; g.open(1); return g;
}
