// Style kit: looks, characters, camera and captions. Edit story.js for the video; edit this only to add a new look.
// RULE: everything on screen is a pure function of t. No Math.random(), Date.now() or requestAnimationFrame.
import * as THREE from "three";
import { propKit, roundBox } from "./props.js";
import { STYLES, styleName, hookCtx, clayMat, holoMat, boil, Finish } from "./styles.js";
import { defineStyles, sheet } from "./custom.js";
import { figure, linePath, morph, oneLine, words, cardScene, book } from "./extras.js";
export { THREE };

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = (k) => { k = clamp(k); return k * k * k * (k * (k * 6 - 15) + 10); };
export const pop = (k) => { k = clamp(k); return k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; };
export const range = (t, a, b) => clamp((t - a) / (b - a));
export const rand = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- looks ----------
export const LOOKS = {
  toon:   { sky: "#6fb2ee", fog: [30, 110], sun: "#fff0d0", sunI: 3.0, fill: "#8fa8e8", fillI: 2.4, ink: 0.035, bands: 3, pixel: 1 },
  blocky: { sky: "#8fd0ff", fog: [40, 140], sun: "#fff6e0", sunI: 2.9, fill: "#d6e4ff", fillI: 2.6, ink: 0,     bands: 0, pixel: 1 },
  pixel:  { sky: "#141a4a", fog: [40, 160], sun: "#ffd9a0", sunI: 3.2, fill: "#5a63c8", fillI: 1.6, ink: 0.03,  bands: 3, pixel: 5 },
  studio: { sky: "#27b3c4", fog: [30, 120], sun: "#ffffff", sunI: 3.0, fill: "#bfe9f0", fillI: 1.3, ink: 0,     bands: 0, pixel: 1 },
  ...STYLES, // the rest of the 17 styles
};

// Skies: colours from high to horizon, plus the light that belongs to them. Use sky: "sunset" on a shot, or your own object.
export const SKIES = {
  morning: { stops: ["#5fa4dd", "#9fcbe6", "#f3dcb4", "#ffd9a3"], sun: "#ffe2b4", sunI: 2.9, fill: "#c4d4f0", fillI: 2.2, from: [-10, 7, 8], disc: ["#fff3cf", 7, -26], clouds: 5 },
  noon:    { stops: ["#2f86d6", "#63abe6", "#a8d3ee", "#dfeee6"], sun: "#fff4d8", sunI: 3.3, fill: "#b9d0f5", fillI: 2.2, from: [-5, 13, 9], clouds: 7 },
  sunset:  { stops: ["#3d3a78", "#a4527f", "#f0805a", "#ffc873"], sun: "#ffa560", sunI: 2.7, fill: "#8d7ac0", fillI: 2.3, from: [-11, 5, 6], disc: ["#fff0b8", 5, 14], clouds: 5, cloud: "#f3a58c" },
  golden:  { stops: ["#5b9bd0", "#a9c3c4", "#ffd48a", "#ffe9b0"], sun: "#ffd284", sunI: 3.3, fill: "#c9c3e6", fillI: 2.2, from: [-9, 7, 9], disc: ["#fffbe0", 8, 0], clouds: 5, cloud: "#fff0d2" },
  night:   { stops: ["#0b1030", "#17224f", "#2b3a72", "#4a5590"], sun: "#a9bdf5", sunI: 1.5, fill: "#5566a8", fillI: 1.9, from: [-6, 11, 8], disc: ["#f3f1dc", 17, 14], clouds: 3, cloud: "#33427a" },
};
function addSky(scene, sky, tint = (c) => c) {
  const cv = Object.assign(document.createElement("canvas"), { width: 4, height: 1024 }), c = cv.getContext("2d"), g = c.createLinearGradient(0, 0, 0, 1024), n = sky.stops.length;
  sky.stops.forEach((s, i) => g.addColorStop(0.35 + (i / (n - 1)) * 0.6, tint(s))); c.fillStyle = g; c.fillRect(0, 0, 4, 1024);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const flat = { fog: false, toneMapped: false, depthWrite: false };
  const dome = new THREE.Group(); // follows the camera; the picture covers 50 degrees above the horizon to 3 below
  const ball = new THREE.Mesh(new THREE.SphereGeometry(350, 48, 24, 0, Math.PI * 2, (40 * Math.PI) / 180, (53 * Math.PI) / 180), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, ...flat })); ball.renderOrder = -10; dome.add(ball);
  const put = (m, az, el, dist) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; m.position.set(Math.sin(a) * Math.cos(e) * dist, Math.sin(e) * dist, -Math.cos(a) * Math.cos(e) * dist); m.lookAt(0, 0, 0); dome.add(m); };
  if (sky.disc) for (const [r, o] of [[26, 0.16], [17, 0.25], [10, 1]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: tint(sky.disc[0]), transparent: true, opacity: o, ...flat })); m.renderOrder = -9; put(m, sky.disc[2], sky.disc[1], 330); }
  for (let i = 0; i < (sky.clouds || 0); i++) {
    const m = new THREE.Group(), col = new THREE.Color(tint(sky.cloud || "#ffffff"));
    for (let j = 0; j < 5; j++) { const p = new THREE.Mesh(new THREE.CircleGeometry(5 + rand(i * 7 + j) * 5, 32), new THREE.MeshBasicMaterial({ color: col, ...flat })); p.position.set((j - 2) * 7, rand(i * 3 + j) * 4 + (2 - Math.abs(j - 2)) * 2, 0); p.scale.y = 0.75; p.renderOrder = -8; m.add(p); }
    put(m, (i / sky.clouds - 0.5) * 110 + rand(i + 5) * 12, 13 + rand(i + 9) * 13, 300); m.scale.setScalar(0.6 + rand(i) * 0.5);
  }
  scene.add(dome); return dome;
}

const ramps = {};
function ramp(n) {
  if (!ramps[n]) {
    const d = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) d.set([1, 1, 1].map((v) => Math.round(v * lerp(150, 255, i / (n - 1)))).concat(255), i * 4);
    const x = new THREE.DataTexture(d, n, 1); x.minFilter = x.magFilter = THREE.NearestFilter; x.needsUpdate = true; ramps[n] = x;
  }
  return ramps[n];
}

// ctx is handed to every shot's build(): it makes meshes already dressed in the shot's look.
function makeCtx(look, models) {
  const tone = (c, o) => (look.map && !o.map ? look.map(c) : c);
  const mat = (color, o = {}) => look.mat === "basic" ? new THREE.MeshBasicMaterial({ color: tone(color, o), ...o })
    : look.mat === "clay" ? clayMat(tone(color, o), o) : look.mat === "holo" ? holoMat(color, o) : look.bands
    ? new THREE.MeshToonMaterial({ color: tone(color, o), gradientMap: ramp(look.bands), ...o })
    : new THREE.MeshStandardMaterial({ color: tone(color, o), roughness: 0.55, ...o });
  const mesh = (geo, color, pos = [0, 0, 0], o = {}) => {
    const { ink = look.ink, ...m } = o;
    const g = new THREE.Mesh(geo, color.isMaterial ? color : mat(color, m));
    if (look.ground && geo.type === "PlaneGeometry" && !g.material.map) { const c = new THREE.Color(look.ground()); (g.material.uniforms ? g.material.uniforms.c.value : g.material.color).copy(c); if (g.material.uniforms) g.material.uniforms.floorOn.value = 1; }
    g.position.set(...pos); g.castShadow = g.receiveShadow = !look.noShadow;
    if (ink) { // outline = back faces pushed out along the normal
      const om = new THREE.MeshBasicMaterial({ color: look.inkColor || "#14101c", side: THREE.BackSide });
      om.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", `vec3 transformed = position + normal * ${ink.toFixed(4)};`); };
      om.customProgramCacheKey = () => "ink" + ink;
      const oMesh = new THREE.Mesh(geo, om); oMesh.raycast = () => {}; g.add(oMesh);
    }
    return g;
  };
  const props = propKit({ mat, mesh, look });
  const box = (w, h, d, color, pos, o) => mesh(look.round ? roundBox(w, h, d, 0.12) : new THREE.BoxGeometry(w, h, d), color, pos, o);
  return {
    ...props, ...words({ look }), THREE, look, mat, mesh, linePath, morph, sheet, oneLine: (o) => oneLine({ look }, o), book: (o) => book({ mesh, mat }, o),
    // a .glb named in STORY.models, scaled to `height`, feet on the ground
    model: (name, { height = 1 } = {}) => {
      const src = models[name]; if (!src) throw new Error(`k.model: "${name}" is not in STORY.models`);
      const m = src.clone(true), b = new THREE.Box3().setFromObject(m), s = height / (b.max.y - b.min.y); m.scale.multiplyScalar(s); m.position.y -= b.min.y * s;
      m.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); const g = new THREE.Group(); g.add(m); return g;
    },
    box,
    cone: (r, h, color, pos, { sides = 40, ...o } = {}) => mesh(new THREE.ConeGeometry(r, h, sides), color, pos, o),
    ball: (r, color, pos, o) => mesh(new THREE.SphereGeometry(r, 40, 28), color, pos, o),
    rod: (r1, r2, h, color, pos, o) => mesh(new THREE.CylinderGeometry(r1, r2, h, 40), color, pos, o),
    ground: (color = "#8fb45a", size = 300) => { if (look.book) return book({ mesh, mat }); const g = mesh(new THREE.PlaneGeometry(size, size), color, [0, 0, 0], { ink: 0 }); g.rotation.x = -Math.PI / 2; return g; },
    gear: (r, teeth, depth, color, pos, o) => mesh(gearGeo(r, teeth, depth), color, pos, o),
    glass: (geo, color, pos) => { const g = new THREE.Mesh(geo, look.mat === "holo" ? holoMat(color) : new THREE.MeshStandardMaterial({ color: tone(color, {}), transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false })); g.position.set(...pos); return g; },
    stickman: (o) => look.figure === "3d" ? figure({ mesh, mat, look, props }, o) : new Stickman(o, look), blocky: (o) => blockyPerson({ mesh, look }, o),
  };
}

// Two gears mesh when r1/teeth1 = r2/teeth2, centres are r1 + r2 apart, and one is turned half a tooth (PI / teeth).
function gearGeo(r, teeth, depth) {
  const s = new THREE.Shape(), m = (2 * r) / teeth, p = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) [[-0.26, r - 1.1 * m], [-0.13, r + 0.9 * m], [0.13, r + 0.9 * m], [0.26, r - 1.1 * m]].forEach(([f, q], n) => {
    const a = (i + f) * p; s[i || n ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
  });
  const h = new THREE.Path(); h.absarc(0, 0, r * 0.25, 0, Math.PI * 2); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g;
}

// ---------- 2D character standing in the 3D world ----------
// k.stickman({ height, shirt, hair, hat })                      plain character
//   extra looks: top: "kurta", bottom: "dhoti" (or a colour in bottomColor), sari: "#c0392b", gamchha: "#c8452f",
//                beard: 0..1, moustache: true, skin: "#e9b98a"
// pose: face calm|happy|shock|angry|sad, armL/armR degrees from hanging down (180 = straight up), walk = steps taken,
//   lean, talk 0..1, blink, age 0..1 (black -> grey -> white hair, wrinkles, stoop), sit, back (seen from behind),
//   look -1..1 (face turns left/right), tilt (head degrees), hold: "hammer" | "chisel" | "lota" (right hand), holdL (left hand)
const mixHex = (a, b, k) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
class Stickman extends THREE.Group {
  constructor({ height = 2, shirt = "#e8b52c", hair = "#5b3420", hat = null, skin = "#fffdf6", ...extra } = {}, style = {}) {
    super(); this.isActor = true;
    this.o = { shirt, hair, hat, skin, ...extra };
    this.cv = Object.assign(document.createElement("canvas"), { width: 600, height: 900 });
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.card = new THREE.Mesh(new THREE.PlaneGeometry(height * 0.6667, height), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.4 }));
    if (style.fx) Object.assign(this.card.material, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, opacity: 0.5, alphaTest: 0.2 }); // marks the character for the finishing shader
    hookCtx(this.cv.getContext("2d"), style); this.card.position.y = height / 2; this.add(this.card);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(height * 0.2, 32), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.3, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.015; sh.scale.y = 0.5; if (!style.plain) this.add(sh);
    this.pose({});
  }
  pose({ face = "calm", armL = 14, armR = 14, walk = 0, lean = 0, talk = 0, blink = false, age = 0, sit = false, back = false, look = 0, tilt = 0, hold = null, holdL = null } = {}) {
    const o = this.o, c = this.cv.getContext("2d"), INK = "#241726", sw = Math.sin(walk * Math.PI), bob = Math.abs(sw) * 12, down = sit ? 135 : 0;
    const hair = age > 0 ? (age < 0.5 ? mixHex(o.hair, "#8f8b8a", age * 2) : mixHex("#8f8b8a", "#f3f0ea", age * 2 - 1)) : o.hair;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 600, 900); c.translate(300, 880); c.rotate((lean * Math.PI) / 180); c.translate(-300, -880 - bob);
    c.lineCap = c.lineJoin = "round"; c.strokeStyle = INK;
    const line = (w, ...p) => { c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
    const shape = (fill, w, path) => { c.fillStyle = fill; c.lineWidth = w; c.beginPath(); path(); c.closePath(); c.fill(); c.stroke(); };
    // legs
    if (sit) { line(20, 262, 760, 205, 748, 214, 872); line(20, 338, 760, 395, 748, 386, 872); }
    else { line(20, 272, 640, 272 - sw * 55, 870 + bob); line(20, 328, 640, 328 + sw * 55, 870 + bob); }
    c.translate(0, down);
    const cloth = o.bottomColor || "#f4ecdb";
    if (o.sari) {
      shape(o.sari, 12, () => { c.moveTo(232, 560); c.lineTo(368, 560); c.quadraticCurveTo(400, 720, 408, sit ? 700 : 838); c.quadraticCurveTo(300, sit ? 722 : 860, 192, sit ? 700 : 838); c.quadraticCurveTo(200, 720, 232, 560); });
      c.globalAlpha = 0.35; for (const x of [262, 300, 338]) line(6, x, 600, x + (x - 300) * 0.5, sit ? 690 : 830); c.globalAlpha = 1;
    } else if (o.bottom === "dhoti") {
      if (sit) shape(cloth, 12, () => { c.moveTo(232, 610); c.lineTo(368, 610); c.quadraticCurveTo(432, 612, 420, 672); c.quadraticCurveTo(300, 720, 180, 672); c.quadraticCurveTo(168, 612, 232, 610); });
      else for (const s of [-1, 1]) { const k = s * sw * 40; shape(cloth, 12, () => { c.moveTo(300 - s * 14, 610); c.lineTo(300 + s * 78, 610); c.quadraticCurveTo(300 + s * 96 + k, 730, 300 + s * 62 + k, 806); c.quadraticCurveTo(300 + s * 30 + k, 822, 300 + s * 6 + k, 792); }); c.globalAlpha = 0.45; line(6, 300 + s * 50, 665, 300 + s * 46 + k, 778); line(6, 300 + s * 26, 675, 300 + s * 26 + k, 780); c.globalAlpha = 1; }
    }
    // arms
    const sleeve = o.top === "kurta" || o.sari;
    const arm = (x, s, deg, item) => {
      const a = (deg * Math.PI) / 180, ex = x + s * Math.sin(a) * 110, ey = 450 + Math.cos(a) * 110, b = a * 1.25, hx = ex + s * Math.sin(b) * 95, hy = ey + Math.cos(b) * 95;
      if (item) {
        c.save(); c.translate(hx, hy); c.rotate(s * (Math.PI / 2 - b) + (s > 0 ? 0 : Math.PI)); c.scale(1, 1); // handle leaves the hand at right angles to the forearm
        const dir = -1;
        if (item === "hammer") { line(26, 0, 26, 0, dir * 118); c.strokeStyle = "#a9713e"; line(12, 0, 26, 0, dir * 118); c.strokeStyle = INK; shape("#6b7384", 10, () => c.roundRect(-52, dir * 118 - 30, 104, 50, 8)); }
        if (item === "chisel") { line(24, 0, 34, 0, dir * 78); c.strokeStyle = "#9aa3b5"; line(11, 0, 34, 0, dir * 78); c.strokeStyle = INK; }
        if (item === "lota") { c.rotate(-(s * (Math.PI / 2 - b) + (s > 0 ? 0 : Math.PI))); shape("#d9a441", 10, () => { c.moveTo(-24, 0); c.quadraticCurveTo(-52, 46, -18, 62); c.lineTo(18, 62); c.quadraticCurveTo(52, 46, 24, 0); }); }
        c.restore();
      }
      line(20, x, 450, ex, ey, hx, hy);
      if (sleeve) { line(50, x - s * 4, 448, ex, ey); c.strokeStyle = o.sari ? mixHex(o.sari, "#ffffff", 0.3) : o.shirt; line(28, x - s * 4, 448, ex, ey); c.strokeStyle = INK; }
      if (item || sleeve) { c.fillStyle = o.skin; c.lineWidth = 9; c.beginPath(); c.arc(hx, hy, 15, 0, 7); c.fill(); c.stroke(); }
    };
    arm(232, -1, armL, holdL); arm(368, 1, armR, hold);
    // body
    if (o.top === "kurta") {
      const hem = sit ? 632 : 700;
      shape(o.shirt, 12, () => { c.moveTo(236, 418); c.quadraticCurveTo(300, 394, 364, 418); c.lineTo(390, hem); c.quadraticCurveTo(300, hem + 20, 210, hem); });
      c.globalAlpha = 0.4; line(6, 240, 560, 232, hem - 14); line(6, 360, 560, 368, hem - 14); if (!back) line(6, 300, 420, 300, 505); c.globalAlpha = 1;
      if (!back) { c.fillStyle = INK; for (const y of [440, 466, 492]) { c.beginPath(); c.arc(311, y, 4, 0, 7); c.fill(); } }
    } else shape(o.sari ? mixHex(o.sari, "#ffffff", 0.3) : o.shirt, 12, () => { c.moveTo(238, 420); c.quadraticCurveTo(300, 395, 362, 420); if (o.sari) { c.lineTo(366, 566); c.lineTo(234, 566); } else { c.lineTo(376, 655); c.lineTo(224, 655); } });
    if (o.sari) shape(o.sari, 11, () => { c.moveTo(232, 424); c.lineTo(292, 408); c.lineTo(374, 560); c.lineTo(306, 588); });
    if (o.gamchha) {
      const g = o.gamchha, clothOn = (x, y2) => { shape(g, 10, () => { c.moveTo(x - 26, 408); c.lineTo(x + 26, 402); c.lineTo(x + 30, y2); c.lineTo(x - 28, y2 + 6); }); c.save(); c.strokeStyle = "#fff4e2"; c.globalAlpha = 0.75; for (let y = 440; y < y2 - 8; y += 30) line(5, x - 20, y, x + 22, y - 2); line(5, x, 415, x + 2, y2 - 6); c.restore(); };
      clothOn(250, 590); if (back) clothOn(350, 560);
    }
    // head
    const stoop = age > 0.5 ? (age - 0.5) * 44 : 0;
    c.translate(300, 400 + stoop); c.rotate((tilt * Math.PI) / 180); c.translate(-300, -400);
    if (o.sari) shape(o.sari, 12, () => { c.moveTo(126, 420); c.quadraticCurveTo(100, 30, 300, 22); c.quadraticCurveTo(500, 30, 474, 420); c.quadraticCurveTo(300, 450, 126, 420); });
    c.fillStyle = back ? hair || o.skin : o.skin; c.lineWidth = 14; c.beginPath(); c.ellipse(300, 235, 158, 178, 0, 0, 7); c.fill(); c.stroke();
    if (back) {
      if (hair && !o.sari) { c.strokeStyle = mixHex(hair, "#ffffff", 0.07); for (const x of [-80, -28, 28, 80]) { c.lineWidth = 7; c.beginPath(); c.moveTo(300 + x * 0.4, 90); c.quadraticCurveTo(300 + x * 1.25, 190, 300 + x * 1.1, 330); c.stroke(); } c.strokeStyle = INK; }
      if (o.sari) shape(o.sari, 12, () => c.ellipse(300, 228, 166, 190, 0, 0, 7)); this.tex.needsUpdate = true; return this; }
    const fx = look * 46;
    if (o.beard) { const L = 34 + o.beard * 70; shape(hair, 11, () => { c.moveTo(147, 262); c.quadraticCurveTo(168, 390, 300 + fx * 0.5, 392 + L); c.quadraticCurveTo(432, 390, 453, 262); c.quadraticCurveTo(425, 322, 372 + fx, 318); c.quadraticCurveTo(300 + fx, 290, 228 + fx, 318); c.quadraticCurveTo(175, 322, 147, 262); }); }
    if (hair) { c.fillStyle = hair; c.lineWidth = 12; c.beginPath(); c.moveTo(146, 200); c.quadraticCurveTo(170, 30, 310, 40); c.quadraticCurveTo(450, 45, 454, 200); c.quadraticCurveTo(400, 110, 320, 130); c.quadraticCurveTo(220, 100, 146, 200); c.fill(); c.stroke(); }
    if (o.hat) { c.fillStyle = o.hat; c.lineWidth = 12; c.beginPath(); c.roundRect(190, 5, 220, 110, 18); c.fill(); c.stroke(); c.beginPath(); c.roundRect(135, 105, 330, 32, 16); c.fill(); c.stroke(); }
    if (o.sari) { c.fillStyle = "#c8202f"; c.beginPath(); c.arc(300 + fx, 170, 11, 0, 7); c.fill(); }
    c.translate(fx, 0);
    const big = face === "shock" ? 1.35 : 1, brow = age > 0.4 ? hair : INK;
    for (const x of [240, 360]) {
      if (blink || face === "happy") { c.lineWidth = 12; c.beginPath(); c.arc(x, 252, 22, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      else { c.fillStyle = INK; c.beginPath(); c.ellipse(x, 240, 15 * big, 22 * big, 0, 0, 7); c.fill(); }
      const d = x < 300 ? 1 : -1, y = face === "shock" ? 180 : 196, k = face === "angry" ? 16 : face === "sad" ? -14 : 0;
      if (brow !== INK) line(20, x - d * 26, y - k, x + d * 26, y + k);
      c.strokeStyle = brow; line(11, x - d * 26, y - k, x + d * 26, y + k); c.strokeStyle = INK;
      if (age > 0.5) { c.globalAlpha = 0.55; line(5, x - d * 44, 262, x - d * 58, 272); line(5, x - d * 44, 250, x - d * 60, 252); c.globalAlpha = 1; }
    }
    if (age > 0.5) { c.globalAlpha = 0.45; line(5, 262, 156, 338, 156); c.globalAlpha = 1; }
    const my = o.beard || o.moustache ? 22 : 0;
    if (o.beard) { c.fillStyle = o.skin; c.lineWidth = 6; c.beginPath(); c.ellipse(300, 352, 48, 24, 0, 0, 7); c.fill(); }
    c.lineWidth = my ? 9 : 11; c.beginPath();
    const open = Math.max(talk, face === "shock" ? 0.9 : 0);
    if (open > 0.1) { c.fillStyle = "#6b1f2a"; c.ellipse(300, 335 + my, 26 + 8 * open, my ? 5 + 16 * open : 6 + 30 * open, 0, 0, 7); c.fill(); }
    else if (face === "sad" || face === "angry") c.arc(300, my ? 380 : 362, my ? 32 : 40, Math.PI * 1.2, Math.PI * 1.8);
    else c.arc(300, my ? 326 : 305, my ? 34 : 44, Math.PI * 0.2, Math.PI * 0.8);
    c.stroke();
    if (o.moustache) shape(hair, 9, () => { c.moveTo(300, 304); c.quadraticCurveTo(352, 296, 384, 338); c.quadraticCurveTo(340, 338, 300, 326); c.quadraticCurveTo(260, 338, 216, 338); c.quadraticCurveTo(248, 296, 300, 304); });
    this.tex.needsUpdate = true; return this;
  }
}

// ---------- blocky character ----------
function blockyPerson({ mesh, look }, { shirt = "#e2632b", pants = "#2b4a8f", skin = "#f3c98b", hair = "#3a2418", scale = 1 } = {}) {
  const g = new THREE.Group(), B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cv = Object.assign(document.createElement("canvas"), { width: 256, height: 256 }), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const torso = mesh(B(1, 1, 0.5), shirt, [0, 1.5, 0]); g.add(torso);
  const head = mesh(B(0.62, 0.62, 0.62), skin, [0, 2.33, 0]); g.add(head);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); f.position.z = 0.316; head.add(f);
  if (hair) { head.add(mesh(B(0.7, 0.2, 0.7), hair, [0, 0.3, 0])); head.add(mesh(B(0.7, 0.42, 0.14), hair, [0, 0.12, -0.3])); }
  const limb = (x, y, c) => { const p = new THREE.Group(); p.position.set(x, y, 0); p.add(mesh(B(0.46, 1, 0.48), c, [0, -0.5, 0])); g.add(p); return p; };
  const aL = limb(-0.75, 2, skin), aR = limb(0.75, 2, skin), lL = limb(-0.26, 1, pants), lR = limb(0.26, 1, pants);
  g.scale.setScalar(scale);
  // pose: walk = steps taken, armL/armR = degrees raised forward, face = calm | happy | shock | angry | sad
  g.pose = ({ walk = 0, armL = null, armR = null, face = "calm", nod = 0, turn = 0 } = {}) => {
    const s = Math.sin(walk * Math.PI) * 0.75, r = Math.PI / 180;
    lL.rotation.x = s; lR.rotation.x = -s; aL.rotation.x = armL === null ? -s : -armL * r; aR.rotation.x = armR === null ? s : -armR * r;
    head.rotation.set(nod * r, turn * r, 0);
    const c = cv.getContext("2d"); if (!g.userData.hooked) { hookCtx(c, look); g.userData.hooked = 1; } c.clearRect(0, 0, 256, 256); c.fillStyle = c.strokeStyle = "#1b1512"; c.lineWidth = 11; c.lineCap = "round";
    for (const x of [88, 168]) { c.beginPath(); c.ellipse(x, 118, face === "shock" ? 17 : 12, face === "shock" ? 25 : 18, 0, 0, 7); c.fill();
      const d = x < 128 ? 1 : -1, k = face === "angry" ? 10 : face === "sad" ? -10 : 0, y = face === "shock" ? 68 : 80; c.beginPath(); c.moveTo(x - d * 20, y - k); c.lineTo(x + d * 20, y + k); c.stroke(); }
    c.beginPath();
    if (face === "shock") { c.ellipse(128, 188, 18, 24, 0, 0, 7); c.fill(); }
    else if (face === "sad" || face === "angry") c.arc(128, 212, 32, Math.PI * 1.2, Math.PI * 1.8);
    else c.arc(128, 158, 38, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke(); tex.needsUpdate = true; return g;
  };
  return g.pose();
}

// ---------- player ----------
const LOOK_FONT = { blueprint: "Share Tech Mono", papercut: "Baloo 2", chalkboard: "Cabin Sketch", comic: "Bangers", stainedglass: "Cinzel", claymation: "Fredoka", hologram: "Orbitron", popup: "Baloo 2", artdeco: "Limelight", oneline: "Nunito", silentfilm: "IM Fell English SC", flatvector: "Poppins", watercolour: "Caveat Brush" };
const FONT_WEIGHT = { "Share Tech Mono": 400, "Baloo 2": 800, "Cabin Sketch": 700, Bangers: 400, Fredoka: 700, Limelight: 400, "IM Fell English SC": 400, "Caveat Brush": 400 };
async function loadModels(list = {}) {
  const out = {}; if (!Object.keys(list).length) return out;
  const { GLTFLoader } = await import("./lib/GLTFLoader.js"), L = new GLTFLoader();
  await Promise.all(Object.entries(list).map(async ([n, url]) => { out[n] = (await L.loadAsync(url)).scene; })); return out;
}

export async function startShort(STORY) {
  const models = await loadModels(STORY.models);
  const cv = document.getElementById("gl"), cap = document.getElementById("caption"), lab = document.getElementById("label");
  const W = 1080, H = 1920;
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
  r.debug.onShaderError = (gl, p, vs, fs) => { throw new Error("A shader does not compile, so the picture would be black. Check the style's shader text: " + (gl.getShaderInfoLog(fs) || gl.getShaderInfoLog(vs) || gl.getProgramInfoLog(p))); };
  r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  r.toneMapping = THREE.NeutralToneMapping;
  defineStyles(STORY.styles, LOOKS);
  const fontOf = (n) => LOOKS[n]?.fontName || LOOK_FONT[n] || "Montserrat", fonts = new Set(STORY.shots.map((s) => fontOf(styleName(s.look || STORY.look))));
  for (const l of Object.values(LOOKS)) if (l.fontName) FONT_WEIGHT[l.fontName] = l.fontWeight;
  await Promise.all([...fonts].map((f) => document.fonts.load(`${FONT_WEIGHT[f] || 900} 80px "${f}"`).catch(() => {})));
  let finish = null;
  const shots = STORY.shots.map((s, i) => {
    const name = styleName(s.look || STORY.look); if (!LOOKS[name]) throw new Error(`Unknown look "${s.look || STORY.look}". Use ${Object.keys(LOOKS).join(", ")}`);
    const next = i + 1 < STORY.shots.length ? STORY.shots[i + 1].at : STORY.duration;
    const look = { name, font: `"${fontOf(name)}"`, ...LOOKS[name], ...(STORY.lookEdit || {}), ...(s.lookEdit || {}) };
    if (s.card) { const c = cardScene(s.card, look, name); return { ...s, cam: s.cam || c.cam, i, look, scene: c.scene, dome: null, update: () => {}, end: next }; }
    const named = look.noSky ? null : s.sky || STORY.sky || look.defaultSky, sky = typeof named === "string" ? SKIES[named] : named;
    if (named && !sky) throw new Error(`Unknown sky "${named}". Use ${Object.keys(SKIES).join(", ")}`);
    if (sky) { look.sky = sky.stops[sky.stops.length - 1]; for (const n of ["sun", "sunI", "fill", "fillI"]) if (sky[n] !== undefined) look[n] = sky[n]; }
    const scene = new THREE.Scene(); if (sky && look.map) look.sky = look.map(look.sky); scene.background = new THREE.Color(look.sky); scene.fog = new THREE.Fog(look.sky, ...look.fog);
    const dome = sky ? addSky(scene, sky, look.map) : null;
    scene.add(new THREE.HemisphereLight(look.fill, "#a08c78", look.fillI));
    const sun = new THREE.DirectionalLight(look.sun, look.sunI); sun.position.set(...(sky?.from || [-5, 10, 13])).multiplyScalar(s.sunFar || 1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -(s.shadow || 14), right: s.shadow || 14, top: s.shadow || 14, bottom: -(s.shadow || 14), far: s.shadow ? 120 : 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun);
    const update = s.build(makeCtx(look, models), scene) || (() => {});
    return { ...s, i, look, scene, dome, update, end: next };
  });
  const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 400), look = new THREE.Vector3(), camW = new THREE.Vector3();
  let size = 0;
  // the outgoing shot is copied here during a dissolve and fades out over the incoming one
  const over = Object.assign(document.createElement("canvas"), { width: W, height: H }); over.style.cssText = "position:absolute;inset:0;width:1080px;height:1920px;display:none"; cv.after(over);
  function draw(s, lt) {
    const len = s.end - s.at;
    if (size !== s.look.pixel) { size = s.look.pixel; r.setSize(Math.round(W / size), Math.round(H / size), false); cv.style.imageRendering = size > 1 ? "pixelated" : "auto"; }
    // camera: keys [{ t, pos, look, fov }] in shot seconds, eased between, plus a slow push so no hold is frozen
    const K = s.cam; let j = K.findLastIndex((k) => lt >= (k.t || 0)); j = Math.max(0, j);
    const a = K[j], b = K[j + 1] || a, k = b === a ? 0 : ease(range(lt, a.t || 0, b.t));
    cam.position.set(...a.pos.map((v, n) => lerp(v, b.pos[n], k))); look.set(...a.look.map((v, n) => lerp(v, b.look[n], k)));
    cam.position.lerp(look, 0.05 * (lt / len)); cam.fov = lerp(a.fov || 40, b.fov || a.fov || 40, k);
    const hit = (s.hits || []).filter((h) => lt >= h).pop();
    if (hit !== undefined) { const d = Math.max(0, 1 - (lt - hit) / 0.25), f = Math.round((lt - hit) * 30) % 2 ? -1 : 1; cam.position.y += 0.09 * d * f; cam.position.x += 0.05 * d * -f; }
    cam.lookAt(look); cam.updateProjectionMatrix(); if (s.dome) s.dome.position.copy(cam.position);
    // some styles move in steps, like drawings or clay photographed one frame at a time
    const st = s.look.fps ? Math.floor(lt * s.look.fps + 1e-4) / s.look.fps : lt; boil.value = s.look.fps ? Math.round(st * s.look.fps) : lt * 12;
    s.update(st, len);
    s.scene.traverse((o) => { if (o.isActor) { cam.getWorldPosition(camW); o.rotation.y = Math.atan2(camW.x - o.position.x, camW.z - o.position.z); } });
    // pop-up book: everything standing on the page folds up from it, one after another
    const up = s.pop ?? (s.look.book ? 0.9 : 0);
    if (up && !s.card) { let n = 0; for (const o of s.scene.children) if (o.open) o.open(ease(range(lt, 0, up * 0.6))); else if (!o.isLight && !o.isFloor && o !== s.dome && !o.userData.keep && !(o.isMesh && o.geometry.type === "PlaneGeometry")) {
      const k = pop(range(lt, up * 0.4 + (n++ % 9) * 0.06, up + (n % 9) * 0.06)); o.updateMatrix(); o.matrixAutoUpdate = false;
      if (k !== 1) { const z = o.position.z; o.matrix.premultiply(new THREE.Matrix4().makeTranslation(0, 0, z).multiply(new THREE.Matrix4().makeRotationX(-(1 - k) * 1.5)).multiply(new THREE.Matrix4().makeTranslation(0, 0, -z))); } o.matrixWorldNeedsUpdate = true; } }
    if (!s.look.fx) return r.render(s.scene, cam);
    cam.near = 0.3; cam.updateProjectionMatrix(); finish ??= new Finish(r);
    finish.draw(s.scene, cam, s.look, { t: s.look.fps ? st : lt, reveal: s.reveal ? range(lt, 0, s.reveal) : 1, iris: s.iris ? Math.min(1, ease(range(lt, 0, 0.5)) + 0.02, s.iris === "out" ? ease(range(len - lt, 0, 0.5)) + 0.0001 : 1) : 1 });
    cam.near = 0.05; cam.updateProjectionMatrix();
  }
  function render(t) {
    t = clamp(t, 0, STORY.duration - 1e-4);
    const s = shots.findLast((x) => t >= x.at - 1e-6) || shots[0], lt = t - s.at, prev = shots[s.i - 1], fade = s.dissolve && prev ? 1 - ease(lt / s.dissolve) : 0;
    over.style.display = fade > 0 ? "block" : "none";
    if (fade > 0) { draw(prev, prev.end - prev.at + lt); const c = over.getContext("2d"); c.imageSmoothingEnabled = prev.look.pixel === 1; c.drawImage(cv, 0, 0, W, H); over.style.opacity = fade; }
    draw(s, lt);
    const w = STORY.captions.findLast((c) => t >= c[0]); const show = w && t < w[1];
    const C = s.look.caption || {}; if (C.box) { const sp = document.createElement("span"); sp.textContent = show ? w[2] : ""; cap.replaceChildren(sp); } else cap.textContent = show ? w[2] : ""; cap.className = lab.className = "t-" + s.look.name; cap.style.color = show && w[3] ? w[3] : ""; cap.style.transform = `scale(${show ? lerp(0.8, 1, pop(range(t, w[0], w[0] + 0.12))) : 1})`;
    if (C.appear && C.appear !== "pop") { // fade, slide, type, none
      const a = show ? ease(range(t, w[0], w[0] + 0.2)) : 1; cap.style.transform = C.appear === "slide" ? `translateY(${(1 - a) * 60}px)` : "none"; cap.style.opacity = C.appear === "fade" || C.appear === "slide" ? a : 1;
      if (C.appear === "type" && show) (cap.firstElementChild || cap).textContent = w[2].slice(0, Math.ceil(w[2].length * range(t, w[0], w[0] + Math.min(0.6, (w[1] - w[0]) * 0.6)) + 0.01));
    } else if (s.look.caption) cap.style.opacity = 1;
    lab.textContent = s.label || ""; if (s.card) cap.textContent = "";
  }
  window.addEventListener("hf-seek", (e) => render(e.detail.time));
  render(0);
}
