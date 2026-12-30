// Painted textures, rock hill and ready-made props. Used through ctx in story.js: k.paint(), k.hill(), k.hut() ...
// RULE: seeded rand() only, never Math.random().
import * as THREE from "three";

const rand = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const shade = (hex, f) => { const c = new THREE.Color(hex); const o = { h: 0, s: 0, l: 0 }; c.getHSL(o); return "#" + c.setHSL(o.h, o.s, clamp(o.l * f)).getHexString(); };

// ---------- painted textures ----------
const PAINT = {
  mud(c, S, col) {
    for (let i = 0; i < 260; i++) { c.globalAlpha = 0.16; c.fillStyle = shade(col, 0.8 + rand(i) * 0.45); c.beginPath(); c.ellipse(rand(i + 1e3) * S, rand(i + 2e3) * S, 20 + rand(i + 3e3) * 70, 8 + rand(i + 4e3) * 18, 0, 0, 7); c.fill(); }
    c.globalAlpha = 0.75; c.strokeStyle = shade(col, 0.5); c.lineCap = "round";
    for (let i = 0; i < 9; i++) { let x = rand(i + 50) * S, y = rand(i + 60) * S, a = rand(i + 70) * 6.3; c.lineWidth = 3 + rand(i) * 2; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 6; j++) { a += (rand(i * 9 + j) - 0.5) * 1.6; x += Math.cos(a) * 26; y += Math.sin(a) * 26; c.lineTo(x, y); } c.stroke(); }
  },
  thatch(c, S, col) {
    c.lineCap = "round";
    for (let r = 0; r < 7; r++) { c.globalAlpha = 0.5; c.fillStyle = shade(col, 0.5); c.fillRect(0, (r + 0.82) * S / 7, S, S / 34);
      for (let i = 0; i < 90; i++) { const x = rand(r * 97 + i) * S, y = (r + rand(i + r * 31) * 0.3) * S / 7; c.globalAlpha = 0.8; c.strokeStyle = shade(col, 0.68 + rand(i * 3 + r) * 0.6); c.lineWidth = 3 + rand(i) * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rand(i + 7) - 0.5) * 16, y + S / 8.5); c.stroke(); } }
  },
  soil(c, S, col) {
    for (let i = 0; i < 420; i++) { c.globalAlpha = 0.3; c.fillStyle = shade(col, 0.76 + rand(i) * 0.46); c.beginPath(); c.ellipse(rand(i + 11) * S, rand(i + 5e3) * S, 4 + rand(i + 21) * 26, 3 + rand(i + 31) * 9, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 26; i++) { const x = rand(i + 81) * S, y = rand(i + 91) * S, w = 5 + rand(i) * 9; c.globalAlpha = 0.9; c.fillStyle = shade(col, 0.55); c.beginPath(); c.ellipse(x, y + 3, w, w * 0.7, 0, 0, 7); c.fill(); c.fillStyle = shade(col, 1.15); c.beginPath(); c.ellipse(x, y, w, w * 0.65, 0, 0, 7); c.fill(); }
  },
  wood(c, S, col) {
    for (let i = 0; i < 60; i++) { const x = (i + rand(i)) * S / 60; c.globalAlpha = 0.45; c.strokeStyle = shade(col, 0.62 + rand(i + 5) * 0.6); c.lineWidth = 2 + rand(i + 9) * 6; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 12 * (rand(i + 2) - 0.5), S * 0.3, x + 24 * (rand(i + 3) - 0.5), S * 0.7, x, S); c.stroke(); }
    c.globalAlpha = 0.85; c.fillStyle = shade(col, 0.42); for (let i = 1; i < 4; i++) c.fillRect(i * S / 4 - 3, 0, 6, S);
  },
  grass(c, S, col) {
    c.lineCap = "round"; for (let i = 0; i < 900; i++) { const x = rand(i) * S, y = rand(i + 3e3) * S; c.globalAlpha = 0.55; c.strokeStyle = shade(col, 0.72 + rand(i + 7) * 0.55); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rand(i + 9) - 0.5) * 10, y - 8 - rand(i + 4) * 12); c.stroke(); }
  },
  brick(c, S, col) {
    c.fillStyle = shade(col, 0.55); c.fillRect(0, 0, S, S); c.globalAlpha = 1; const h = S / 8, w = S / 4;
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { c.fillStyle = shade(col, 0.85 + rand(r * 9 + ((i + 4) % 4)) * 0.35); c.fillRect((i + (r % 2) / 2) * w + 4, r * h + 4, w - 8, h - 8); }
  },
};
const BASE = { mud: "#b8804f", thatch: "#c99a4b", soil: "#c08d5a", wood: "#8a5a34", grass: "#8aa552", brick: "#b5573c" };
const texCache = {};
function paintTex(kind, color, repeat) {
  if (!PAINT[kind]) throw new Error(`k.paint: no texture "${kind}". Use ${Object.keys(PAINT).join(", ")}`);
  const col = color || BASE[kind], key = [kind, col, repeat].join();
  if (!texCache[key]) {
    const S = 512, cv = Object.assign(document.createElement("canvas"), { width: S, height: S }), c = cv.getContext("2d");
    c.fillStyle = col; c.fillRect(0, 0, S, S); PAINT[kind](c, S, col);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8; texCache[key] = t;
  }
  return texCache[key];
}

// box with soft edges; its smooth normals also give an unbroken outline
export function roundBox(w, h, d, r = 0.06) {
  const g = new THREE.BoxGeometry(1, 1, 1, 6, 6, 6), p = g.attributes.position, n = g.attributes.normal, half = [w / 2, h / 2, d / 2];
  r = Math.min(r, ...half.map((x) => x * 0.95));
  const line = (u, H) => [-H, -H + r * 0.3, -H + r, 0, H - r, H - r * 0.3, H][Math.round((u + 0.5) * 6)], v = new THREE.Vector3(), q = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(line(p.getX(i), half[0]), line(p.getY(i), half[1]), line(p.getZ(i), half[2]));
    q.set(...["x", "y", "z"].map((a, j) => clamp(v[a], -(half[j] - r), half[j] - r))); v.sub(q).normalize();
    n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, q.x + v.x * r, q.y + v.y * r, q.z + v.z * r);
  }
  return g;
}

const hash2 = (x, y) => rand(x * 17.13 + y * 71.7);
function noise(x, y) { const a = Math.floor(x), b = Math.floor(y), u = smooth(0, 1, x - a), v = smooth(0, 1, y - b); const m = (p, q, k) => p + (q - p) * k; return m(m(hash2(a, b), hash2(a + 1, b), u), m(hash2(a, b + 1), hash2(a + 1, b + 1), u), v); }

// layered rock colour, drawn in the shader so tall cut walls get layers too
function strata(mat) {
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vRock;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRock = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vRock;\nfloat rh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }")
      .replace("#include <color_fragment>", `#include <color_fragment>
        float ry = vRock.y * 1.15 + sin(vRock.x * .55 + vRock.z * .4) * .45 + sin(vRock.x * 1.9 - vRock.z) * .12; float id = floor(ry), fy = fract(ry);
        float cx = (vRock.x + vRock.z) * .55 + rh(vec2(id, 3.)) * 7. + sin(vRock.y * 3.) * .06; float cr = fract(cx), on = step(.45, rh(vec2(id, floor(cx))));
        diffuseColor.rgb *= mix(.80, 1.12, rh(vec2(id, 9.))) * mix(.62, 1., smoothstep(.0, .07, fy)) * mix(1., mix(.66, 1., smoothstep(.0, .035, cr)), on);`);
  };
  mat.customProgramCacheKey = () => "strata"; return mat;
}

// ---------- everything handed to build() ----------
export function propKit({ mat, mesh, look }) {
  const G = (...parts) => { const g = new THREE.Group(); g.add(...parts); return g; };
  const paint = (kind, { color, repeat = [1, 1] } = {}) => { if (look.plain) return mat(color || BASE[kind]); const c = color || BASE[kind]; return mat("#ffffff", { map: paintTex(kind, look.map ? look.map(c) : c, repeat) }); };
  const ink = look.ink, thin = { ink: ink * 0.45 };
  const rbox = (w, h, d, color, pos, o = {}) => mesh(roundBox(w, h, d, o.r ?? 0.06), color, pos, (({ r, ...rest }) => rest)(o));
  const rod = (a, b, r, color, o = thin) => { // round bar from point a to point b
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 14), color, [0, 0, 0], o);
    m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return m;
  };
  const rock = (r = 0.5, seed = 1, color = "#a5774d") => {
    const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const f = 0.78 + noise(p.getX(i) / r * 1.7 + seed * 9, p.getY(i) / r * 1.7 + p.getZ(i) / r * 2.3 + seed * 5) * 0.45; p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * 0.8, p.getZ(i) * f); }
    g.computeVertexNormals(); const m = mesh(g, color, [0, r * 0.45, 0], { ink: 0 });
    m.add(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), new THREE.MeshBasicMaterial({ color: look.inkColor || "#14101c", side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 4, polygonOffsetUnits: 200 })));
    m.children[0].geometry.attributes.position.array.set(p.array); m.children[0].scale.setScalar(1 + (ink * 1.2) / r); m.children[0].visible = !!ink; m.receiveShadow = false; return m;
  };

  // Rock hill. hill.cut(0..1) digs a path of width `gap` from the front (+z) to the back.
  const hill = ({ w = 40, h = 12, d = 14, gap = 3, color = "#a97a4e", seed = 1 } = {}) => {
    const X = 96, Z = 44, N = (X + 1) * (Z + 1), pos = new Float32Array(N * 3), idx = [];
    for (let j = 0; j < Z; j++) for (let i = 0; i < X; i++) { const a = j * (X + 1) + i, b = a + 1, c = a + X + 1, e = c + 1; idx.push(a, c, b, b, c, e); }
    const smoothG = new THREE.BufferGeometry(); smoothG.setAttribute("position", new THREE.BufferAttribute(pos, 3)); smoothG.setIndex(idx);
    const facet = new THREE.BufferGeometry(), fp = new Float32Array(idx.length * 3); facet.setAttribute("position", new THREE.BufferAttribute(fp, 3));
    const base = new Float32Array(N);
    for (let j = 0; j <= Z; j++) for (let i = 0; i <= X; i++) {
      const u = (i / X) * 2 - 1, x = Math.sign(u) * Math.abs(u) ** 1.7 * w / 2, z = (j / Z - 0.5) * d, n = j * (X + 1) + i, nx = x / (w / 2), nz = z / (d / 2);
      let y = h * (1 - Math.abs(nx) ** 2.2) * (1 - Math.abs(nz) ** 3.2) ** 0.75 * (0.62 + 0.55 * noise(x * 0.22 + seed * 13, z * 0.25 + seed * 7)) + (noise(x * 0.9 + seed, z * 0.9) - 0.5) * 1.1 * (1 - Math.abs(nx) ** 4) * (1 - nz ** 4);
      const st = h / 9; y = Math.max(0, y); y = Math.floor(y / st) * st + st * smooth(0.45, 1, (y / st) % 1); base[n] = y; pos.set([x, y, z], n * 3);
    }
    const g = new THREE.Group(), m = mesh(facet, strata(mat(color)), [0, 0, 0], { ink: 0 }); m.material.side = THREE.DoubleSide; g.add(m);
    if (ink) { const o = mesh(smoothG, "#000", [0, 0, 0], { ink: ink * 3 }); const hull = o.children[0]; Object.assign(hull.material, { polygonOffset: true, polygonOffsetFactor: 6, polygonOffsetUnits: 400 }); g.add(hull); }
    g.add(mesh(new THREE.PlaneGeometry(gap * 1.5, d), paint("soil", { repeat: [1, 4] }), [0, 0.02, 0], { ink: 0 }).rotateX(-Math.PI / 2));
    let last = -1;
    g.cut = (v) => {
      v = clamp(v); if (v === last) return g; last = v;
      const end = d / 2 - v * (d + 1);
      for (let n = 0; n < N; n++) {
        const x = pos[n * 3], z = pos[n * 3 + 2], wob = (noise(z * 1.1 + seed * 3, x > 0 ? 4 : 9) - 0.5) * 0.7;
        const side = smooth(gap / 2, gap / 2 + 0.5, Math.abs(x) + wob), back = v <= 0 ? 1 : 1 - smooth(end - 0.7, end, z);
        pos[n * 3 + 1] = base[n] * Math.max(side, back) - (Math.max(side, back) < 0.01 ? 0.05 : 0);
      }
      for (let k = 0; k < idx.length; k++) { const a = idx[k] * 3; fp[k * 3] = pos[a]; fp[k * 3 + 1] = pos[a + 1]; fp[k * 3 + 2] = pos[a + 2]; }
      for (const q of [facet, smoothG]) { q.attributes.position.needsUpdate = true; q.computeVertexNormals(); q.computeBoundingSphere(); } return g;
    };
    return g.cut(0);
  };

  const hut = ({ w = 4, h = 2.3, d = 3.2, wall, roof } = {}) => {
    const g = G(rbox(w, h, d, paint("mud", { color: wall, repeat: [2, 1] }), [0, h / 2, 0], { r: 0.14 }), rbox(w + 0.3, 0.3, d + 0.3, paint("mud", { color: "#8f5f3a" }), [0, 0.15, 0], { r: 0.1 }));
    for (const s of [-1, 1]) { const r = rbox(w + 1.1, 0.24, d * 0.78, paint("thatch", { color: roof, repeat: [2, 1] }), [0, h + 0.52, s * d * 0.33], { r: 0.1 }); r.rotation.x = s * 0.5; g.add(r); }
    const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, 0.95); const gable = new THREE.ExtrudeGeometry(tri, { depth: w - 0.3, bevelEnabled: false }); gable.translate(0, 0, -(w - 0.3) / 2);
    g.add(mesh(gable, wall || BASE.mud, [0, h - 0.05, 0], { ink: 0 }).rotateY(Math.PI / 2));
    g.add(rod([-w / 2 - 0.6, h + 1.02, 0], [w / 2 + 0.6, h + 1.02, 0], 0.12, "#7a5230", { ink }));
    g.add(rbox(1, 1.65, 0.12, "#2c1c18", [-w * 0.2, 0.85, d / 2 + 0.01]), rbox(0.13, 1.8, 0.2, paint("wood"), [-w * 0.2 - 0.55, 0.9, d / 2 + 0.05]), rbox(0.13, 1.8, 0.2, paint("wood"), [-w * 0.2 + 0.55, 0.9, d / 2 + 0.05]), rbox(1.3, 0.15, 0.22, paint("wood"), [-w * 0.2, 1.8, d / 2 + 0.05]));
    g.add(rbox(0.7, 0.6, 0.1, "#2c1c18", [w * 0.25, 1.35, d / 2 + 0.02])); for (const x of [-0.17, 0.17]) g.add(rod([w * 0.25 + x, 1.05, d / 2 + 0.1], [w * 0.25 + x, 1.65, d / 2 + 0.1], 0.035, "#8a5a34"));
    return g;
  };

  // goat faces +x. pose: walk = steps, head = degrees down (60 = grazing)
  const goat = ({ color = "#f1e6d2", patch = "#7a4a2c" } = {}) => {
    const g = new THREE.Group(), body = mesh(new THREE.CapsuleGeometry(0.3, 0.62, 8, 20), color, [0, 0.82, 0]); body.rotation.z = Math.PI / 2; g.add(body);
    g.add(mesh(new THREE.SphereGeometry(0.31, 20, 14), patch, [-0.22, 0.87, 0], { ink: 0 })); const tail = rod([-0.6, 0.95, 0], [-0.76, 1.12, 0], 0.05, patch); g.add(tail);
    const legs = [[0.32, 0.15], [0.32, -0.15], [-0.34, 0.15], [-0.34, -0.15]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0.68, z); p.add(rod([0, 0, 0], [0, -0.58, 0], 0.065, color), rbox(0.15, 0.12, 0.14, "#3b2a22", [0.01, -0.62, 0], { r: 0.03, ...thin })); g.add(p); return p; });
    const neck = new THREE.Group(); neck.position.set(0.44, 0.98, 0); neck.add(rod([0, -0.1, 0], [0.24, 0.36, 0], 0.13, color));
    const hd = new THREE.Group(); hd.position.set(0.3, 0.44, 0); const skull = mesh(new THREE.CapsuleGeometry(0.13, 0.22, 6, 16), color, [0.1, -0.02, 0], thin); skull.rotation.z = Math.PI / 2 - 0.35; hd.add(skull);
    for (const z of [-1, 1]) { hd.add(rod([-0.04, 0.1, z * 0.07], [-0.17, 0.29, z * 0.1], 0.02, "#5b4636")); const ear = mesh(new THREE.SphereGeometry(0.11, 14, 10), patch, [-0.07, 0, z * 0.19], thin); ear.scale.set(0.55, 1.1, 0.4); hd.add(ear); hd.add(mesh(new THREE.SphereGeometry(0.032, 10, 8), "#17110f", [0.11, 0.05, z * 0.125], { ink: 0 })); }
    hd.add(rod([0.2, -0.16, 0], [0.17, -0.34, 0], 0.035, "#cdbda4")); neck.add(hd); g.add(neck);
    g.pose = ({ walk = 0, head = 0 } = {}) => { const s = Math.sin(walk * Math.PI) * 0.45; legs.forEach((l, i) => (l.rotation.z = i === 0 || i === 3 ? s : -s)); neck.rotation.z = (-head * Math.PI) / 180; hd.rotation.z = (-head * Math.PI) / 360; return g; };
    return g.pose();
  };

  // bicycle faces +x. bike.roll(metres) turns the wheels and pedals
  const bicycle = ({ color = "#23623f" } = {}) => {
    const g = new THREE.Group(), R = 0.36, bar = (a, b, r = 0.024, c = color) => g.add(rod(a, b, r, c));
    const wheel = (x) => { const w = new THREE.Group(); w.position.set(x, R, 0); w.add(mesh(new THREE.TorusGeometry(R - 0.03, 0.03, 10, 40), "#26222b", [0, 0, 0], thin)); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 6; w.add(rod([Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0], [-Math.cos(a) * 0.32, -Math.sin(a) * 0.32, 0], 0.007, "#c9ccd6", { ink: 0 })); } g.add(w); return w; };
    const wb = wheel(-0.52), wf = wheel(0.56), bb = [-0.08, 0.32, 0], seat = [-0.22, 0.82, 0], hb = [0.36, 0.82, 0];
    bar([-0.52, R, 0], bb); bar([-0.52, R, 0], seat); bar(bb, seat); bar(bb, hb); bar(seat, hb); bar([0.56, R, 0], [0.33, 1.02, 0]);
    bar([0.33, 1.02, -0.25], [0.33, 1.02, 0.25], 0.02, "#c9ccd6"); for (const z of [-0.25, 0.25]) bar([0.33, 1.02, z], [0.2, 1.0, z], 0.026, "#2b2024"); bar(seat, [-0.24, 0.92, 0], 0.02, "#c9ccd6");
    g.add(rbox(0.26, 0.07, 0.15, "#3a2018", [-0.25, 0.95, 0], { r: 0.03, ...thin }), rbox(0.36, 0.03, 0.16, "#2b2830", [-0.56, 0.78, 0], { r: 0.01, ...thin }));
    const crank = new THREE.Group(); crank.position.set(...bb); crank.add(rod([0, 0, 0.06], [0, 0.17, 0.06], 0.015, "#c9ccd6"), rod([0, 0, -0.06], [0, -0.17, -0.06], 0.015, "#c9ccd6"), rbox(0.1, 0.03, 0.08, "#26222b", [0, 0.17, 0.11], { r: 0.01, ...thin }), rbox(0.1, 0.03, 0.08, "#26222b", [0, -0.17, -0.11], { r: 0.01, ...thin })); g.add(crank);
    g.roll = (m) => { wb.rotation.z = wf.rotation.z = -m / R; crank.rotation.z = -m / R / 2.4; return g; }; return g;
  };

  // hammer stands on its handle, head at the top; chisel points down. Both about 1 unit tall: scale them.
  const hammer = () => { const hd = mesh(roundBox(0.46, 0.24, 0.24, 0.05), "#59606f", [0, 0.92, 0], thin); return G(rod([0, 0, 0], [0, 0.98, 0], 0.05, paint("wood", { color: "#a06a38" })), hd, rbox(0.07, 0.28, 0.28, "#8b93a5", [0.24, 0.92, 0], { r: 0.03, ...thin }), rbox(0.07, 0.28, 0.28, "#8b93a5", [-0.24, 0.92, 0], { r: 0.03, ...thin })); };
  const chisel = () => { const tip = mesh(new THREE.CylinderGeometry(0.06, 0.012, 0.24, 6), "#aab2c4", [0, 0.12, 0], thin); return G(rod([0, 0.24, 0], [0, 0.9, 0], 0.06, "#6a7284"), mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.1, 14), "#8b93a5", [0, 0.94, 0], thin), tip); };
  // cot (charpai), 2 long on x
  const cot = () => { const g = new THREE.Group(), W = () => paint("wood"); for (const x of [-0.95, 0.95]) for (const z of [-0.45, 0.45]) g.add(rod([x, 0, z], [x, 0.58, z], 0.065, W())); for (const z of [-0.45, 0.45]) g.add(rod([-1, 0.45, z], [1, 0.45, z], 0.05, W())); for (const x of [-0.95, 0.95]) g.add(rod([x, 0.45, -0.45], [x, 0.45, 0.45], 0.05, W())); for (let i = 0; i < 13; i++) g.add(rod([-0.85 + i * 0.142, 0.46, -0.44], [-0.85 + i * 0.142, 0.46, 0.44], 0.022, "#e3cfa0", { ink: 0 })); for (let i = 0; i < 6; i++) g.add(rod([-0.93, 0.475, -0.36 + i * 0.145], [0.93, 0.475, -0.36 + i * 0.145], 0.018, "#d0b680", { ink: 0 })); return g; };
  const tree = ({ h = 4, leaf = "#6f8f3c", seed = 1 } = {}) => { const g = G(rod([0, 0, 0], [0.12, h * 0.5, 0], 0.15, paint("wood"), { ink }), rod([0.1, h * 0.42, 0], [0.75, h * 0.68, 0.1], 0.08, paint("wood"), { ink }), rod([0.1, h * 0.46, 0], [-0.6, h * 0.7, -0.1], 0.08, paint("wood"), { ink })); for (let i = 0; i < 8; i++) { const a = rand(i + seed * 9) * 6.28, q = rand(i + seed * 5) * h * 0.24, b = mesh(new THREE.SphereGeometry(h * (0.14 + rand(i + seed) * 0.08), 18, 12), shade(leaf, 0.85 + rand(i + 3) * 0.35), [Math.cos(a) * q, h * (0.7 + rand(i + 40) * 0.18), Math.sin(a) * q], { ink: 0 }); b.scale.y = 0.75; if (ink) { const o = new THREE.Mesh(b.geometry, new THREE.MeshBasicMaterial({ color: look.inkColor || "#14101c", side: THREE.BackSide })); o.scale.setScalar(1.07); b.add(o); } g.add(b); } return g; };
  // rock chips and dust: burst.at(seconds since the hit); hidden before 0 and after 0.9
  const burst = ({ n = 14, color = "#a97a4e", size = 0.09, power = 3.2, seed = 1 } = {}) => {
    const g = new THREE.Group(); for (let i = 0; i < n; i++) g.add(mesh(new THREE.TetrahedronGeometry(size * (0.6 + rand(i + seed) * 0.9)), color, [0, 0, 0], { ink: 0 }));
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(size * 2.4, 14, 10), new THREE.MeshBasicMaterial({ color: look.map ? look.map("#ecd3ac") : "#ecd3ac", transparent: true, depthWrite: false })); m.userData.dust = 1; g.add(m); }
    g.at = (s) => { g.visible = s >= 0 && s < 0.9; if (g.visible) g.children.forEach((m, i) => { const a = rand(i * 3 + seed) * 6.28, v = power * (0.4 + rand(i * 5 + seed) * 0.6); if (m.userData.dust) { m.position.set(Math.cos(a) * s * 0.9, 0.2 + s * 0.5, Math.sin(a) * s * 0.6 + 0.1); m.scale.setScalar(0.6 + s * 2.2); m.material.opacity = 0.65 * (1 - s / 0.9); } else { m.position.set(Math.cos(a) * v * s, v * 1.1 * s - 4.9 * s * s, (0.3 + Math.abs(Math.sin(a))) * v * s * 0.7); m.rotation.set(s * 9 + i, s * 7, 0); } }); return g; };
    return g.at(-1);
  };
  return { paint, rbox, bar: rod, rock, hill, hut, goat, bicycle, hammer, chisel, cot, tree, burst };
}
