// The 17 styles. A style = how colours are remapped + which material + a finishing shader + how often it moves (fps).
// Use the name on a shot or on STORY: look: "chalkboard". RULE: no Math.random() or clocks; the shader gets the shot's stepped time.
import * as THREE from "three";

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), SR = THREE.SRGBColorSpace;
const hsl = (c) => new THREE.Color(c).getHSL({ h: 0, s: 0, l: 0 }, SR);
const hex = (h, s, l) => "#" + new THREE.Color().setHSL(h, cl(s), cl(l), SR).getHexString();
const lum = (c) => { const k = new THREE.Color(c).getHexString(); const v = [0, 2, 4].map((i) => parseInt(k.slice(i, i + 2), 16) / 255); return v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11; };

const LIT = { fog: [40, 150], sun: "#fff2dc", sunI: 2.9, fill: "#cfd6ee", fillI: 2.3, ink: 0, bands: 0, pixel: 1 };
const LINE = { ...LIT, mat: "basic", plain: true, noSky: true, noShadow: true, fog: [900, 1000] };
export const STYLES = {
  blueprint: { ...LINE, sky: "#1a56a6", ink: 0.026, inkColor: "#eef7ff", cardInk: "#eef7ff", fx: "BLUEPRINT",
    map: (c) => hex(0.59, 0.68, 0.33 + 0.13 * lum(c)), ground: () => "#1a56a6" },
  papercut: { ...LIT, sky: "#a9d6de", ink: 0.03, inkColor: "#fdf8ec", bands: 2, sunI: 2.1, fillI: 3.0, fill: "#ffffff", noShadow: true, fx: "PAPER", fps: 12,
    map: (c) => { const k = hsl(c); return hex(k.h, k.s * 0.82, 0.16 + k.l * 0.72); } },
  chalkboard: { ...LINE, sky: "#000000", ink: 0.028, inkColor: "#ffffff", cardInk: "#ffffff", fx: "CHALK", fps: 12,
    map: (c) => { const k = hsl(c); return k.s < 0.18 || k.l < 0.16 || k.l > 0.9 ? hex(0, 0, 0.3 + 0.32 * k.l) : hex(k.h, 0.62, 0.62); }, ground: () => "#000000" },
  comic: { ...LIT, sky: "#4fb7ee", ink: 0.055, inkColor: "#0b0a10", cardInk: "#0b0a10", bands: 3, sunI: 3.4, fillI: 1.7, fx: "COMIC", fps: 12,
    map: (c) => { const k = hsl(c); return hex(k.h, k.s < 0.12 ? k.s : Math.min(0.85, k.s * 1.3), k.h > 0.17 && k.h < 0.4 ? k.l * 0.85 : k.l); } },
  stainedglass: { ...LIT, mat: "basic", plain: true, noShadow: true, fog: [900, 1000], sky: "#2a62c9", ink: 0.05, inkColor: "#08070b", cardInk: "#08070b", fx: "GLASS",
    map: (c) => { const k = hsl(c); return k.s < 0.12 ? hex(0.11, 0.55, cl(k.l, 0.12, 0.8)) : hex(k.h, k.h > 0.17 && k.h < 0.45 ? 0.62 : Math.max(0.74, k.s), cl(k.l * 0.92, 0.18, 0.5)); } },
  claymation: { ...LIT, mat: "clay", figure: "3d", round: true, sky: "#e9c9a0", sun: "#ffe3bd", sunI: 3.1, fill: "#ffeedd", fillI: 2.2, fx: "CLAY", fps: 12,
    map: (c) => { const k = hsl(c); return hex(k.h, k.s * 0.92, cl(k.l, 0.1, 0.86)); } },
  hologram: { ...LINE, mat: "holo", figure: "3d", sky: "#01060d", fx: "HOLO", map: (c) => c, ground: () => "#04161f" },
  popup: { ...LIT, sky: "#3b2417", ink: 0.028, inkColor: "#fffaf0", bands: 2, sunI: 2.4, fillI: 2.7, fill: "#ffffff", book: true, noSky: true, fx: "PAPER", fps: 24,
    map: (c) => { const k = hsl(c); return hex(k.h, k.s * 0.85, 0.16 + k.l * 0.72); } },
  artdeco: { ...LINE, sky: "#0b0e11", ink: 0.024, inkColor: "#e0b65c", cardInk: "#0b0e11", fx: "DECO", ground: () => "#0f1a1a",
    map: (c) => { const k = hsl(c); if (k.l > 0.66 || (k.s < 0.15 && k.l > 0.5)) return "#f0e3bf"; if (k.l < 0.16 || k.s < 0.15) return "#12181b"; if (k.h < 0.035 || k.h > 0.86) return "#7c2030"; if (k.h < 0.18) return k.l > 0.36 ? "#c1943e" : "#5b4420"; return k.h < 0.5 ? "#175046" : "#1c3f58"; } },
  oneline: { ...LINE, sky: "#1f7f93", ink: 0.03, inkColor: "#ffffff", cardInk: "#ffffff", fx: "LINE", map: () => "#1f7f93", ground: () => "#1f7f93" },
  silentfilm: { ...LIT, sky: "#b9c3cc", ink: 0.024, inkColor: "#0c0c0c", bands: 3, sunI: 3.3, fillI: 1.5, fx: "SILENT", fps: 15 },
  flatvector: { ...LIT, bands: 2, figure: "3d", sky: "#ffb37a", sun: "#fff3e0", sunI: 2.5, fill: "#d9c8ff", fillI: 2.6, defaultSky: { stops: ["#4b2a86", "#a13f8e", "#ff7d6b", "#ffc56e"], disc: ["#fff1b8", 9, 8], clouds: 5, cloud: "#ff9d86" },
    map: (c) => { const k = hsl(c); return hex(k.h, k.s < 0.1 ? k.s : Math.min(k.h > 0.17 && k.h < 0.45 ? 0.5 : 0.82, k.s * 1.2 + 0.08), k.l * 0.9 + 0.03); } },
  watercolour: { ...LIT, sky: "#e8eee6", ink: 0.016, inkColor: "#6b5648", cardInk: "#5a463c", bands: 2, sunI: 2.0, fillI: 3.0, fill: "#ffffff", fx: "WATER", fps: 8,
    map: (c) => { const k = hsl(c); return hex(k.h, k.s * 0.85, 0.27 + k.l * 0.67); } },
};
// plain base for drawn 2D styles: exact colours, no light, no outlines. Used by custom styles with k.sheet()
STYLES.drawn = { ...LINE, exact: true, sky: "#ffffff" };
// a cleaner 3D explainer: glossy plastic people and objects on a one-colour studio background
STYLES.explainer = { ...LIT, sky: "#2fb4c6", figure: "3d", round: true, sun: "#ffffff", sunI: 3.2, fill: "#d9f3f7", fillI: 1.7, fog: [30, 120] };
export const ALIASES = { rick: "toon", stickman: "toon", town: "blocky", inthistown: "blocky", "3dexplainer": "explainer", pixelart: "pixel", chalk: "chalkboard", comicbook: "comic", clay: "claymation", paperpopup: "popup", deco: "artdeco", silent: "silentfilm", flat: "flatvector", watercolor: "watercolour", glass: "stainedglass" };
export const styleName = (n) => { const k = String(n).toLowerCase().replace(/[\s_-]+/g, ""); return ALIASES[k] || k; };

// every colour set on this 2D context goes through the style's palette
export function hookCtx(c, look) {
  if (!look.map && !look.cardInk) return c;
  const P = CanvasRenderingContext2D.prototype, seen = {};
  const f = (v) => { if (typeof v !== "string") return v; return (seen[v] ??= (v === "#241726" || v === "#1b1512") ? look.cardInk || v : look.map ? look.map(v) : v); };
  for (const k of ["fillStyle", "strokeStyle"]) { const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(c, k, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, f(v)); } }); }
  return c;
}

// ---------- materials ----------
export const boil = { value: 0 }; // changes with every stepped frame: clay and paint "breathe"
const N3 = `float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
export function clayMat(color, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...o });
  m.onBeforeCompile = (s) => {
    s.uniforms.boil = boil;
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nvarying vec3 vObj; uniform float boil;\n${N3}`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position; transformed += normal * (n3(position * 5. + mod(boil, 3.) * 7.) - .5) * .022;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vObj; uniform float boil;\n${N3}
      float clayH(vec3 p){ vec3 c = floor(p * 1.6 + .5) / 1.6; float d = length(p - c - (h3(c) - .5) * .3); return n3(p * 6. + mod(boil, 3.) * 3.) * .7 + n3(p * 17.) * .3 + sin(d * 150. + n3(p * 9.) * 4.) * .055 * smoothstep(.3, .1, d) * step(1e-4, abs(p.z)); }`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { float e = .012; float b = clayH(vObj); vec3 g = vec3(clayH(vObj + vec3(e,0,0)) - b, clayH(vObj + vec3(0,e,0)) - b, clayH(vObj + vec3(0,0,e)) - b) / e; normal = normalize(normal - (viewMatrix * vec4(g, 0.)).xyz * .045); }`);
  };
  m.customProgramCacheKey = () => "clay"; return m;
}
export function holoMat(color, o = {}) {
  const t = o.map || null;
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: !t, uniforms: { floorOn: { value: 0 }, c: { value: new THREE.Color(color) }, boil, tx: { value: t }, has: { value: t ? 1 : 0 } },
    vertexShader: "varying vec3 vN, vV, vW; varying vec2 vU; void main(){ vec4 w = modelMatrix * vec4(position,1.); vec4 v = viewMatrix * w; vW = w.xyz; vN = normalMatrix * normal; vV = -v.xyz; vU = uv; gl_Position = projectionMatrix * v; }",
    fragmentShader: `uniform vec3 c; uniform float boil, has, floorOn; uniform sampler2D tx; varying vec3 vN, vV, vW; varying vec2 vU;
      void main(){ if (has > .5) { vec4 q = texture2D(tx, vU); gl_FragColor = vec4(vec3(.5, 1.5, 1.8), q.a); return; }
        if (floorOn > .5) { vec2 g = abs(fract(vW.xz) - .5), w = fwidth(vW.xz) * 1.3; float k = max(smoothstep(.5 - w.x, .5, g.x), smoothstep(.5 - w.y, .5, g.y)) * smoothstep(16., 3., length(vW.xz + vec2(0., 2.))); float d = length(vW.xz + vec2(0., 1.5)); gl_FragColor = vec4(vec3(.004, .03, .05) + vec3(.05, .5, .7) * (k * .7 + .9 * smoothstep(.06, .0, abs(d - 4.4)) + .16 * smoothstep(4.4, 0., d)), 1.); return; }
        float f = pow(1. - abs(dot(normalize(vN), normalize(vV))), 1.7), l = dot(c, vec3(.3,.59,.11)), s = .72 + .28 * sin(vW.y * 46. - boil * .5);
        vec3 k = mix(vec3(.03, .42, .62), vec3(.12, .85, 1.), l) + c * .12; gl_FragColor = vec4(k * (.1 + l * .34 + f * .95) * s, .86); }` });
}

// ---------- finishing shaders ----------
const HEAD = `precision highp float; varying vec2 vUv; uniform sampler2D tC; uniform highp sampler2D tD; uniform float t, rv, iris, exact; uniform vec3 bg; const vec2 R = vec2(1080., 1920.);
float h(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13 + p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return n(p)*.5 + n(p*2.03+7.)*.27 + n(p*4.1+3.)*.15 + n(p*8.3)*.08; }
vec3 disp(vec3 c){ c = max(c, 0.); if (exact < .5) { float x = min(c.r, min(c.g, c.b)); c -= x < .08 ? x - 6.25*x*x : .04; float p = max(c.r, max(c.g, c.b)); if (p > .76) { float q = 1. - .0576 / (p + .24 - .76); c *= q / p; c = mix(c, vec3(q), 1. - 1. / (.15 * (p - q) + 1.)); } }
  return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1./2.4)) - .055, step(.0031308, c)); }
vec4 T(vec2 px){ return texture2D(tC, px / R); } vec3 C(vec2 px){ return disp(T(px).rgb); }
float D(vec2 px){ return texture2D(tD, px / R).r; }
float Z(vec2 px){ return .3 / max(1. - D(px), 1e-6); }                     // about metres from the camera
float W(vec2 px){ return 1. - D(px) + 7.5e-4; }                             // flat surfaces are linear in this, so any bend is an edge
float edge(vec2 p, float w){ p = floor(p) + .5; w = floor(w + .5); float c = W(p), a = abs(W(p+vec2(w,0)) + W(p-vec2(w,0)) - 2.*c), b = abs(W(p+vec2(0,w)) + W(p-vec2(0,w)) - 2.*c); return smoothstep(.0014, .004, max(a, b) / c); }
float far(vec2 p){ return step(.9995, D(p)); }
float who(vec2 p){ return 1. - smoothstep(.55, .9, T(p).a); }                // 1 on 2D characters
float halo(vec2 p, float r){ float m = 0.; for (int i = 0; i < 12; i++) { float a = float(i) * .5236; m = max(m, who(p + vec2(cos(a), sin(a)) * r)); } return m * (1. - who(p)); }
float lu(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
float box(vec2 p, float m){ vec2 d = min(p, R - p) - m; return min(d.x, d.y); }   // distance inside a frame m px from the edge
float ln(float d, float w){ return 1. - smoothstep(w - 1., w + 1., abs(d)); }
float shown(vec2 p, float late){ if (rv >= 1.) return 1.; float s = (1. - p.y / R.y) * .72 + n(p * .006) * .22; return smoothstep(0., .05, rv * (1.05 + late) - s - late); }
`;
const BODY = {
  BLUEPRINT: `vec3 ink = vec3(.93, .97, 1.), c = C(p); float e = edge(p, 2.) * (1. - who(p)); float L = max(smoothstep(.72, .9, c.r), e * .85);
    vec3 paper = bg * (.93 + .12 * fbm(p * .004)); c = mix(paper, mix(paper, c, .8), shown(p, .25) * (1. - far(p)));
    vec2 g = abs(fract(p / 36. - .5) - .5) * 36., G = abs(fract(p / 180. - .5) - .5) * 180.; float k = mix(.45, 1., far(p));
    c += (.075 * (1. - smoothstep(.6, 1.6, min(g.x, g.y))) + .13 * (1. - smoothstep(.8, 2., min(G.x, G.y)))) * k;
    c = mix(c, ink, L * shown(p, 0.) * (.82 + .18 * n(p * .35)));
    c = mix(c, ink, max(ln(box(p, 34.), 2.), ln(box(p, 48.), 1.)) * .7); c *= .94 + .1 * n(p * .9); c *= 1. - .28 * pow(length(uv - .5) * 1.25, 2.);`,
  CHALK: `vec2 q = p + (vec2(n(p * .03), n(p * .03 + 40.)) - .5) * 5.; vec3 c = C(q); float e = edge(q, 2.5) * (1. - who(q)), L = max(smoothstep(.82, .95, min(c.r, min(c.g, c.b))), e * .8);
    vec3 b = vec3(.105, .17, .145) * (.86 + .34 * fbm(p * vec2(.0022, .005))) + .035 * smoothstep(.5, .9, n(p * vec2(.0015, .012) + 9.));
    float w = lu(c) * (1. - L); vec2 d = mat2(.82, -.57, .57, .82) * p; float st = smoothstep(.34, .72, n(d * vec2(.011, .17)) * .75 + n(p * .55) * .3), gr = n(p * .62) * .6 + n(p * 1.3) * .4;
    b = mix(b, c * 1.12, smoothstep(.03, .2, w) * (.16 + .62 * st * smoothstep(.2, .55, gr + .15)) * shown(p, .25));
    b = mix(b, vec3(.96, .95, .9), L * smoothstep(.16, .5, gr + .1) * .96 * shown(p, 0.)); c = b * (1. - .3 * pow(length(uv - .5) * 1.2, 2.));
    float f = box(p, 0.); c = mix(c, vec3(.42, .27, .15) * (.75 + .4 * n(p * vec2(.02, .3))), 1. - smoothstep(25., 27., f)); c *= 1. - .5 * smoothstep(12., 0., abs(f - 32.)) * step(26., f);`,
  COMIC: `vec3 c = C(p); c.r = C(p + vec2(2.5, 0.)).r; float e = edge(p, 2.5) * (1. - who(p)), l = lu(c); c = mix(vec3(l), c, 1.18);
    vec2 d = mat2(.707, -.707, .707, .707) * p / 15.; float r = length(fract(d) - .5), k = smoothstep(.72, .3, l) * step(.1, l) * (1. - who(p)); c *= mix(1., .58, (1. - smoothstep(k * .62 - .06, k * .62 + .06, r)) * step(.02, k));
    float s = far(p) * smoothstep(.9, .35, uv.y); c = mix(c, vec3(1., .98, .9), (1. - smoothstep(s * .6 - .06, s * .6 + .06, r)) * step(.02, s));
    c = mix(c, vec3(.04, .035, .06), e); c *= vec3(1., .985, .93) * (.96 + .06 * n(p * .5));
    float f = box(p, 30.); c = mix(c, vec3(.045, .04, .06), 1. - smoothstep(9., 11., f)); c = mix(c, vec3(.985, .97, .92), 1. - smoothstep(-1., 1., f));`,
  GLASS: `vec2 g = p / 165.; vec2 i0 = floor(g), best = vec2(9.), id = vec2(0.), rr = vec2(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), q = i0 + o, r = o + .12 + .76 * vec2(h(q + 3.), h(q + 71.)) - fract(g); float d = dot(r, r); if (d < best.x) { best.x = d; id = q; rr = r; } }
    float lead = 9.; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 o = vec2(float(x), float(y)), q = i0 + o, r = o + .12 + .76 * vec2(h(q + 3.), h(q + 71.)) - fract(g); if (dot(rr - r, rr - r) > 1e-5) lead = min(lead, dot(.5 * (rr + r), normalize(r - rr))); }
    float m = 1. - max(who(p), halo(p, 16.)); vec3 c = C(p), glow = vec3(0.); for (int k = 0; k < 10; k++) { float a = float(k) * .628; glow += C(p + vec2(cos(a), sin(a)) * (14. + 16. * mod(float(k), 2.))); } glow /= 10.;
    float v = h(id + 9.), tex = fbm(p * vec2(.012, .035) + v * 30.); c = pow(c, vec3(1.12)) * mix(1.12, .68 + .66 * v, m) * (.74 + .55 * tex); c.rg *= mix(vec2(1.), vec2(.9 + .22 * h(id + 5.), .9 + .22 * h(id + 6.)), m);
    float sun = 1.25 - .62 * length((uv - vec2(.5, .74)) * vec2(.8, 1.05)); c = c * sun * 1.12 + glow * .2 + .05 * sin(t * 1.4 + uv.x * 5. + uv.y * 3.) * c;
    float L = max(edge(p, 4.) * (1. - who(p)), m * (1. - smoothstep(.018, .034, lead))); c = mix(c, vec3(.045, .04, .05) + .07 * n(p * .2), L);
    vec2 a = vec2(abs(p.x - 540.), p.y); float arch = a.y < 1290. ? 508. - a.x : 1016. - length(vec2(a.x + 508., a.y - 1290.)); arch = min(arch, p.y - 32.);
    c = mix(c, vec3(.05, .045, .055) * (1. + .5 * n(p * .15)), 1. - smoothstep(12., 15., arch)); c = mix(c, vec3(.13, .12, .14) * (.7 + .5 * fbm(p * .02)), 1. - smoothstep(-2., 1., arch));`,
  CLAY: `vec3 c = C(p); float z = Z(p), o = 0.; for (int i = 0; i < 12; i++) { float a = float(i) * .5236 + h(p) * .5, d = (z - Z(p + vec2(cos(a), sin(a)) * (260. / z) * (.4 + .6 * h(p + float(i))))); o += smoothstep(.02, .15, d) * smoothstep(1.4, .5, d); }
    c *= 1.1 - .4 * o / 12.; c = mix(vec3(lu(c)), c, 1.08) * vec3(1.03, 1., .95); c *= 1. - .34 * pow(length(uv - .5) * 1.2, 2.2); c += (h(p + t * 60.) - .5) * .018;`,
  HOLO: `float g = step(.93, h(vec2(floor(t * 11.), 3.))), row = floor(p.y / 34.); vec2 q = p + vec2((h(vec2(row, floor(t * 22.))) - .5) * 90. * g * step(.6, h(vec2(row, 9. + floor(t * 11.)))), 0.);
    vec3 c = vec3(C(q + vec2(3., 0.)).r, C(q).g, C(q - vec2(3., 0.)).b), b = vec3(0.); for (int i = 0; i < 16; i++) { float a = float(i) * 2.4, r = 5. + float(i) * 2.6; b += C(q + vec2(cos(a), sin(a)) * r); }
    c += b / 16. * .85; c += vec3(.25, .9, 1.) * edge(q, 1.6) * .75; vec2 G = abs(fract(p / 90. - .5) - .5) * 90.; c += vec3(.02, .13, .18) * (1. - smoothstep(.5, 1.8, min(G.x, G.y))) * far(p);
    c *= .8 + .2 * sin(p.y * 1.57); c *= .93 + .07 * sin(t * 37.) + .05 * h(vec2(floor(t * 15.), 1.)); c += vec3(.1, .5, .62) * .28 * smoothstep(60., 0., abs(p.y - (1. - fract(t * .28)) * 1920.));
    c += vec3(.01, .06, .085) * smoothstep(.75, 0., length((uv - vec2(.5, .42)) * vec2(1.3, .8))); vec2 K = min(p, R - p); c += vec3(.3, .9, 1.) * .7 * step(K.x, 130.) * step(K.y, 130.) * max(ln(K.x - 46., 2.5) * step(45., K.y), ln(K.y - 46., 2.5) * step(45., K.x));`,
  PAPER: `vec3 c = C(p); float rim = halo(p, 9.) * step(Z(p) * .0 + .5, 1.); c = mix(c, vec3(.99, .97, .92), rim); float z = Z(p), s = 0.; if (rim < .5) for (int i = 0; i < 18; i++) { float a = float(i) * 2.4, r = sqrt(float(i) / 18.) * 15.; vec2 q = p + vec2(-13., 17.) + vec2(cos(a), sin(a)) * r; float d = z - min(Z(q), mix(1e6, Z(q), 1.)); s += smoothstep(.04, .3, d); }
    c *= 1. - .5 * s / 18. * mix(1., .75, far(p)); float f = fbm(p * .012) * .5 + n(p * vec2(.5, .12)) * .25 + n(p * vec2(.1, .6)) * .25; c *= .87 + .24 * f; c += (h(p) - .5) * .035; c += .05 * (n(p * .22) - n(p * .22 + vec2(.35, -.35)));`,
  DECO: `vec3 gold = mix(vec3(.62, .43, .16), vec3(1., .87, .55), .5 + .5 * sin(p.x * .006 + p.y * .004 + t * 1.3)), c = C(p); float e = edge(p, 2.) * (1. - who(p)); vec2 q = p - vec2(540., 1130.); float a = atan(q.x, q.y), r = length(q);
    float ray = a * 28. / 6.28318 + .25, w = abs(fract(ray) - .5); vec3 b = mix(vec3(.035, .05, .055), vec3(.05, .115, .11), step(.25, w)); b = mix(b, gold, (1. - smoothstep(.0, 2.4, abs(w - .25) * r * .224)) * .8 * smoothstep(120., 420., r));
    for (int i = 0; i < 3; i++) b = mix(b, gold, ln(r - 250. - float(i) * 26., 2.2 - .5 * float(i)) * .85); c = mix(c, b, far(p) * (1. - smoothstep(.2, .5, lu(c)))); float G = smoothstep(.12, .3, c.r - c.b) * smoothstep(.3, .5, c.r); c = mix(c, c * (.72 + .55 * lu(gold)), G * .7);
    c = mix(c, gold, max(e * .9, halo(p, 5.))); vec2 k = min(p, R - p); float s1 = min(k.x, k.y), st = min(max(k.x - 40., k.y - 160.), max(k.x - 160., k.y - 40.)); st = min(st, max(k.x - 100., k.y - 100.)); st = max(st, -(s1 - 40.));
    float fr = max(ln(s1 - 24., 2.), ln(st, 3.)); fr = max(fr, ln(st - 14., 1.4)); c = mix(c, vec3(.03, .04, .045), (1. - smoothstep(-1., 1., st)) * .85); c = mix(c, gold, fr); c *= .96 + .06 * n(p * .8);`,
  LINE: `vec3 c = C(p); float L = smoothstep(.25, .8, length(c - bg)); L = max(L, edge(p, 2.) * (1. - who(p)) * .9); c = bg * (1.07 - .3 * pow(length(uv - .5) * 1.15, 2.)) * (.985 + .03 * n(p * .6)); c = mix(c, vec3(1.), L * shown(p, 0.));`,
  SILENT: `float f = floor(t * 15. + .5); vec2 q = p + (vec2(h(vec2(f, 1.)), h(vec2(f, 2.))) - .5) * vec2(3., 6.); float l = lu(C(q)) * .5 + lu(C(q + vec2(2.5, 1.))) * .25 + lu(C(q - vec2(2.5, 1.))) * .25; l = smoothstep(.04, .94, l); l = mix(l, l * l * (3. - 2. * l), .5);
    l += (h(p + f * 17.) - .5) * .15 + (n(p * .3 + f * 9.) - .5) * .09; l *= .9 + .16 * h(vec2(f, 5.)); for (int i = 0; i < 3; i++) { float k = float(i), x = h(vec2(floor(f / 5.) + k, 7.)) * 1080. + sin(p.y * .004 + k) * 5.; l += ln(p.x - x, .8) * (.3 * step(.5, h(vec2(floor(f / 5.), k)))) * (.5 + .5 * n(vec2(p.y * .02, f))); }
    for (int i = 0; i < 3; i++) { float k = float(i); vec2 o = vec2(h(vec2(f, k + 20.)), h(vec2(f, k + 30.))) * R; l = mix(l, step(.5, h(vec2(f, k))) * .95, step(length((p - o) * vec2(1., .7) + 6. * n(p * .12)), 9. * step(.6, h(vec2(f, k + 40.))) * h(vec2(f, k + 50.)))); }
    l *= 1. - .85 * pow(length((uv - .5) * vec2(1.05, 1.)) * 1.22, 3.2); vec2 k = abs(p - R * .5) - (R * .5 - 90.); float fr = length(max(k, 0.)) - 68.; vec3 c = clamp(l, 0., 1.) * vec3(1., .97, .9); c *= 1. - smoothstep(-3., 2., fr);`,
  WATER: `vec2 j = floor(vec2(mod(t * 8. + .5, 3.)) ) * 13.; vec2 q = p + (vec2(fbm(p * .008 + j), fbm(p * .008 + 50. + j)) - .45) * 14. + (vec2(n(p * .06), n(p * .06 + 9.)) - .5) * 3.;
    float bs = 9.; vec3 c = vec3(0.); float ch = who(q), w = ch > .5 ? 1. : 2.4; for (int s = 0; s < 4; s++) { vec2 o = vec2(mod(float(s), 2.) * 2. - 1., float(s / 2) * 2. - 1.); vec3 m = vec3(0.), v = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec3 k = C(q + o * vec2(float(x), float(y)) * w); m += k; v += k * k; } m /= 16.; v = abs(v / 16. - m * m); float d = v.r + v.g + v.b; if (d < bs) { bs = d; c = m; } }
    vec3 a = C(q + vec2(9., 0.)), b = C(q - vec2(9., 0.)), u = C(q + vec2(0., 9.)), d = C(q - vec2(0., 9.)); float e = length(a - b) + length(u - d); float pig = fbm(p * .0045 + 3.) * .6 + fbm(p * .02) * .4; vec3 paper = vec3(.985, .965, .925);
    c = mix(vec3(lu(c)), c, 1.18); c = mix(paper, c, clamp(.5 + .72 * pig + .2 * ch, 0., 1.)); c *= 1. - .24 * smoothstep(.12, .7, e) * (.5 + n(p * .02)); c = mix(c, paper, .38 * (1. - ch) * smoothstep(.62, .8, fbm(p * .006 + 20.))); float gr = n(p * .33) * .6 + n(p * .8) * .4; c *= .93 + .12 * gr;
    float f = box(p, 0.) - 34. - 95. * (fbm(p * .006 + 5.) - .2); c = mix(paper * (.955 + .06 * gr), c, smoothstep(0., 7., f)); c *= 1. - .22 * smoothstep(26., 0., abs(f - 8.)) * smoothstep(0., 7., f);`,
};
const EXTRA = {}; // finishing shaders made by custom.js
export const addFinish = (name, body, decl, uniforms) => { BODY[name] = body; EXTRA[name] = { decl, uniforms }; };
export class Finish {
  constructor(r) {
    this.r = r; this.mats = {}; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene();
    this.rt = new THREE.WebGLRenderTarget(1080, 1920, { samples: 4, type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(1080, 1920, THREE.FloatType) });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
  }
  draw(scene, cam, look, u) {
    const m = (this.mats[look.fx] ??= new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, t: { value: 0 }, rv: { value: 1 }, iris: { value: 1 }, exact: { value: look.exact ? 1 : 0 }, bg: { value: new THREE.Vector3() }, ...(EXTRA[look.fx]?.uniforms || {}) },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",
      fragmentShader: HEAD + (EXTRA[look.fx]?.decl || "") + `void main(){ vec2 uv = vUv, p = uv * R;\n${BODY[look.fx]}\n if (iris < 1.) c *= 1. - smoothstep(-6., 6., length(p - vec2(540., 1080.)) - iris * 1260.); gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }` }));
    m.uniforms.t.value = u.t; m.uniforms.rv.value = u.reveal; m.uniforms.iris.value = u.iris;
    const b = new THREE.Color(look.sky).getHexString(); m.uniforms.bg.value.set(...[0, 2, 4].map((i) => parseInt(b.slice(i, i + 2), 16) / 255));
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam); this.r.setRenderTarget(null); this.quad.material = m; this.r.render(this.scene, this.cam);
  }
}
