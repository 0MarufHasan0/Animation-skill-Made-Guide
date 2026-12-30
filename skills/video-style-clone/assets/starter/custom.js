// Builds a NEW style from a description, for references that match none of the 17. Put it in STORY.styles; see references/new-style.md.
// styles: { mine: { base, sky, ink, inkColor, ..., colors: {...}, finish: {...}, caption: {...}, shader } }
import * as THREE from "three";
import { STYLES, styleName, addFinish } from "./styles.js";

const SR = THREE.SRGBColorSpace, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rgb = (c) => { const h = new THREE.Color(c).getHexString(); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
const dist = (a, b) => { const p = rgb(a), q = rgb(b); return (p[0] - q[0]) ** 2 * 0.9 + (p[1] - q[1]) ** 2 * 1.4 + (p[2] - q[2]) ** 2 * 0.7; };

// colors: { sat: 1, light: [0, 1], hue: 0, snap: ["#..."], swap: { "#from": "#to" } }
function mapper(c) {
  const seen = {};
  return (v) => (seen[v] ??= (() => {
    if (c.swap?.[v]) return c.swap[v];
    const k = new THREE.Color(v).getHSL({ h: 0, s: 0, l: 0 }, SR), [a, b] = c.light || [0, 1];
    const x = "#" + new THREE.Color().setHSL((k.h + (c.hue || 0) + 1) % 1, cl(k.s * (c.sat ?? 1)), cl(a + k.l * (b - a)), SR).getHexString();
    return c.snap ? c.snap.reduce((m, q) => (dist(q, x) < dist(m, x) ? q : m)) : x;
  })());
}

// finish: every part is optional, sizes are px in a 1080x1920 frame, strengths are 0..1
const PARTS = ["wobble", "pixel", "split", "soft", "glow", "steps", "sat", "contrast", "bright", "hatch", "hatchSize", "halftone", "halftoneSize", "halftoneBase", "speck", "line", "halo", "shadow", "paper", "grain", "scan", "scratch", "vignette", "flicker", "grid", "gridSize", "frame", "frameLine", "frameRound", "snap"];
const COLS = { tint: "#ffffff", hatchColor: "#1a1a1a", halftoneColor: "#1a1a1a", lineColor: "#111111", haloColor: "#ffffff", gridColor: "#ffffff", frameColor: "#ffffff", frameLineColor: "#111111" };
const START = { sat: 1, contrast: 1, bright: 1, hatchSize: 14, halftoneSize: 14, gridSize: 60 };
const GLSL = `vec2 q = p; if (wobble > 0.) q += (vec2(n(p * .02 + floor(t * 8.) * 7.), n(p * .02 + 40. + floor(t * 8.) * 7.)) - .5) * wobble * 2.;
  if (pixel > 1.) q = (floor(q / pixel) + .5) * pixel;
  vec3 c = split > 0. ? vec3(C(q + vec2(split, split * .4)).r, C(q).g, C(q - vec2(split, split * .4)).b) : C(q);
  if (soft > 0.) { vec3 s = c; for (int i = 0; i < 12; i++) { float a = float(i) * 2.4, r = sqrt(float(i + 1) / 12.) * soft; s += C(q + vec2(cos(a), sin(a)) * r); } c = s / 13.; }
  if (glow > 0.) { vec3 s = vec3(0.); for (int i = 0; i < 20; i++) { float a = float(i) * 2.4, r = 4. + float(i) * 2.6; vec3 k = C(q + vec2(cos(a), sin(a)) * r); s += k * smoothstep(.35, .9, max(k.r, max(k.g, k.b))); } c += s / 20. * glow * 1.6; }
  float w0 = who(q); c = (mix(vec3(lu(c)), c, sat) - .5) * contrast + .5; c = clamp(c * bright * tint, 0., 1.);
  if (toneN > 1) { float l = lu(c) * float(toneN - 1); vec3 g = tone[0]; for (int i = 0; i < 5; i++) if (i < toneN - 1) g = mix(g, tone[i + 1], clamp(l - float(i), 0., 1.)); c = g; }
  if (steps > 1.) c = floor(c * steps + .5) / steps;
  if (snapN > 0) { float bd = 9.; vec3 bc = c; for (int i = 0; i < 8; i++) if (i < snapN) { vec3 d = c - pal[i]; float k = dot(d * d, vec3(.9, 1.4, .7)); if (k < bd) { bd = k; bc = pal[i]; } } c = mix(c, bc, snap > 0. ? snap : 1.); }
  float dark = smoothstep(.75, .15, lu(c)), z = Z(q);
  if (haloW > 0.) c = mix(c, haloColor, halo_(q, haloW));
  if (shadow > 0.) { float s = 0.; for (int i = 0; i < 16; i++) { float a = float(i) * 2.4, r = sqrt(float(i) / 16.) * 15.; s += smoothstep(.04, .3, z - Z(q + vec2(-13., 17.) + vec2(cos(a), sin(a)) * r)); } c *= 1. - shadow * .6 * s / 16.; }
  if (hatch > 0.) { vec2 d = mat2(.707, -.707, .707, .707) * p; float k = smoothstep(.5 - dark * .55, .56 - dark * .55, abs(fract(d.x / hatchSize + n(p * .02) * .6) - .5)); c = mix(c, hatchColor, k * step(.08, dark) * hatch * (.7 + .3 * n(p * .4))); }
  if (halftone > 0.) { vec2 d = mat2(.707, -.707, .707, .707) * p / halftoneSize; float r = length(fract(d) - .5), k = max(dark, halftoneBase * smoothstep(.93, .82, lu(c)) * smoothstep(.2, .34, lu(c))) * .66; if (halftoneBase > 0. && lu(c) < .3) k = 0.; c = mix(c, halftoneColor, (1. - smoothstep(k - .06, k + .06, r)) * step(.06, k) * halftone); }
  if (line > 0.) c = mix(c, lineColor, edge(q, line) * (1. - w0));
  if (grid > 0.) { vec2 g = abs(fract(p / gridSize - .5) - .5) * gridSize; c = mix(c, gridColor, grid * (1. - smoothstep(.7, 1.9, min(g.x, g.y)))); }
  if (paper > 0.) { float f = fbm(p * .012) * .5 + n(p * vec2(.5, .12)) * .25 + n(p * vec2(.1, .6)) * .25; c *= 1. + paper * (f - .47) * .8; c += paper * .12 * (n(p * .22) - n(p * .22 + vec2(.35, -.35))); }
  EXTRA
  if (scan > 0.) c *= 1. - scan * (.5 + .5 * sin(p.y * 1.57));
  if (scratch > 0.) for (int i = 0; i < 3; i++) { float f = floor(t * 3.) + float(i) * 9.; c += scratch * .5 * ln(p.x - h(vec2(f, 7.)) * 1080. - sin(p.y * .004) * 5., .9) * step(.45, h(vec2(f, 2.))); }
  if (grain > 0.) c += (h(p + floor(t * 24.) * 17.) - .5) * grain * .5; if (speck > 0.) c = mix(c, vec3(.95, .92, .85), step(1. - speck * .06, h(floor(p / 2.) + 71.)) * .4);
  if (flicker > 0.) c *= 1. + flicker * .3 * (h(vec2(floor(t * 15.), 5.)) - .5);
  if (vignette > 0.) c *= 1. - vignette * pow(length(uv - .5) * 1.3, 2.2);
  if (frame > 0.) { vec2 k = abs(p - R * .5) - (R * .5 - frame - frameRound); float d = length(max(k, 0.)) + min(max(k.x, k.y), 0.) - frameRound; c = mix(c, frameColor, smoothstep(-1., 1., d)); if (frameLine > 0.) c = mix(c, frameLineColor, 1. - smoothstep(frameLine * .5 - 1., frameLine * .5 + 1., abs(d))); }`;

const OK = new Set(["base", "exact", "mat", "plain", "noSky", "noShadow", "figure", "round", "book", "sky", "fog", "sun", "sunI", "fill", "fillI", "ink", "inkColor", "cardInk", "bands", "pixel", "fps", "defaultSky", "ground", "map", "colors", "finish", "shader", "caption"]);
export function defineStyles(list = {}, LOOKS) {
  for (const [raw, d] of Object.entries(list)) {
    const name = styleName(raw), bad = Object.keys(d).filter((k) => !OK.has(k)); if (bad.length) throw new Error(`Style "${raw}": unknown setting ${bad.join(", ")}. Use ${[...OK].join(", ")}`);
    if (LOOKS[name]) throw new Error(`Style "${raw}" has the name of a built-in look. Pick a new name.`);
    const b = LOOKS[styleName(d.base || "toon")]; if (!b) throw new Error(`Style "${raw}": unknown base "${d.base}"`);
    const { base, colors, finish, shader, caption = {}, ground, ...rest } = d, look = { ...b, ...rest };
    if (colors) look.map = mapper(colors);
    if (ground) look.ground = typeof ground === "function" ? ground : () => ground;
    if (finish || shader) {
      const f = { ...START, ...finish }, u = {}, known = new Set([...PARTS, ...Object.keys(COLS), "tones", "palette"]), wrong = Object.keys(finish || {}).filter((k) => !known.has(k)); if (wrong.length) throw new Error(`Style "${raw}": unknown finish ${wrong.join(", ")}. Use ${[...known].join(", ")}`);
      for (const k of PARTS) u[k === "halo" ? "haloW" : k] = { value: +f[k] || 0 };
      for (const k in COLS) u[k] = { value: new THREE.Vector3(...rgb(f[k] || COLS[k])) };
      const vecs = (a, n) => Array.from({ length: n }, (_, i) => new THREE.Vector3(...rgb(a[Math.min(i, a.length - 1)] || "#000000")));
      const tones = f.tones || [], pal = (f.palette || []).slice(0, 8); u.tone = { value: vecs(tones, 6) }; u.toneN = { value: Math.min(6, tones.length) }; u.pal = { value: vecs(pal, 8) }; u.snapN = { value: pal.length };
      const decl = `uniform float ${PARTS.map((k) => (k === "halo" ? "haloW" : k)).join(", ")}; uniform vec3 ${Object.keys(COLS).join(", ")}, tone[6], pal[8]; uniform int toneN, snapN;\nfloat halo_(vec2 p, float r){ return max(halo(p, r), halo(p, r * .5)); }\n`;
      look.fx = "X_" + name; addFinish(look.fx, GLSL.replace("EXTRA", shader || ""), decl, u);
    }
    // caption: { font, weight, size, color, stroke, strokeWidth, top, align, upper, box, boxPad, boxRound, spacing, shadow, appear, labelSize, labelTop }
    const c = { font: "Montserrat", weight: 900, color: "#ffffff", ...caption }, st = document.createElement("style"), css = (p) => `font-family:"${c.font}","Kohinoor Devanagari","Noto Sans Devanagari",sans-serif;font-weight:${c.weight};color:${c.color};-webkit-text-stroke:${c.strokeWidth ?? (c.stroke ? 12 : 0)}px ${c.stroke || "transparent"};` + (c.upper ? "text-transform:uppercase;" : "") + (c.spacing ? `letter-spacing:${c.spacing}px;` : "") + (c.align ? `text-align:${c.align};` : "") + (c.shadow ? `text-shadow:${c.shadow};` : "") + p;
    st.textContent = `#root #caption.t-${name}{${css((c.size ? `font-size:${c.size}px;` : "") + (c.top ? `top:${c.top}px;` : ""))}} #root #label.t-${name}{${css((c.labelSize ? `font-size:${c.labelSize}px;` : "") + (c.labelTop ? `top:${c.labelTop}px;` : ""))}}` + (c.box ? ` #root .t-${name} span{background:${c.box};padding:${c.boxPad || "0.08em 0.3em"};border-radius:${c.boxRound || 0}px;-webkit-box-decoration-break:clone;box-decoration-break:clone}` : "");
    document.head.append(st); look.caption = c; look.fontName = c.font; look.fontWeight = c.weight;
    LOOKS[name] = look;
  }
}

// ---------- flat 2D drawing: for references that are drawn, not modelled ----------
// const s = k.sheet({ z: 0 }); scene.add(s); return (t) => s.draw((c) => { c.fillStyle = "#e8553a"; c.fillRect(...) });
// Canvas is 1080 x 1920 px and fills the frame at z 0 with cam pos [0, 0, 26.4], look [0, 0, 0]. Several sheets at different z give depth.
export function sheet({ z = 0, w = 1080, h = 1920, solid = true } = {}) {
  const cv = Object.assign(document.createElement("canvas"), { width: w, height: h }), tex = new THREE.CanvasTexture(cv), c = cv.getContext("2d"); tex.colorSpace = SR; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w / 100, h / 100), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: solid ? 0.5 : 0, depthWrite: solid, toneMapped: false })), k = (26.4 - z) / 26.4;
  m.position.z = z; m.scale.setScalar(k); m.renderOrder = z; m.userData.keep = true;
  m.draw = (fn) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, w, h); c.lineCap = c.lineJoin = "round"; c.save(); fn(c); c.restore(); tex.needsUpdate = true; return m; };
  return m;
}
