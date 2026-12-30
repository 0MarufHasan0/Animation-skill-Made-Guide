// EXAMPLE: a style that is NOT one of the 17, built from decoded measurements (two-ink print look, boxed captions, 10 pictures a second).
// To run it: copy it over video/story.js and set data-duration="8.4". The topic and character are new; only the look was matched.
import { ease, range, lerp, pop } from "./kit.js";

const PAPER = "#f3e9d4", NAVY = "#26346e", CORAL = "#f0624d", GOLD = "#f6be4a"; // from "Colours by area" in DECODE.md
const cam = [{ pos: [0, 0, 26.4], look: [0, 0, 0] }];
const poly = (c, col, ...p) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill(); };
const disc = (c, col, x, y, r) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const bar = (c, col, w, x1, y1, x2, y2) => { c.lineCap = "butt"; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
// a gardener: half-round body, round head, wide hat. (x, y) = feet
function gardener(c, x, y, s, coat, { arm = 0.4, step = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const k of [-1, 1]) bar(c, NAVY, 30, k * 48, -120, k * 48 + step * k * 34, 0);
  c.fillStyle = coat; c.beginPath(); c.moveTo(-120, -110); c.lineTo(-120, -250); c.arc(0, -300, 120, Math.PI, 0); c.lineTo(120, -110); c.fill();
  bar(c, NAVY, 32, 40, -290, 40 + Math.cos(arm) * 190, -290 - Math.sin(arm) * 190);
  disc(c, NAVY, 0, -490, 84); disc(c, PAPER, 34, -494, 11); poly(c, coat, -150, -540, 150, -540, 60, -640, -60, -640); c.restore();
}
function plant(c, x, y, h, leaf) { if (h < 4) return; bar(c, NAVY, 14, x, y, x, y - h); for (let i = 0; i < 3; i++) { const q = y - h * (0.4 + i * 0.25), r = h * 0.3; for (const s of [-1, 1]) poly(c, leaf, x, q, x + s * r, q - r * 0.75, x + s * r * 0.2, q - r * 0.65); } }
const paint = (fn) => (k, scene) => { const s = k.sheet(); scene.add(s); return (t, len) => s.draw((c) => fn(c, t, len)); };
const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, 1080, 1920); };

export const STORY = {
  duration: 8.4, look: "twoink",
  styles: { twoink: {
    base: "drawn", sky: PAPER, fps: 10,
    finish: { split: 4, halftone: 0.26, halftoneSize: 12.7, halftoneBase: 0.36, halftoneColor: "#5a2a20", grain: 0.2, speck: 0.35 },
    caption: { font: "Nunito", weight: 900, color: NAVY, size: 76, box: PAPER + ";border:6px solid " + NAVY, boxPad: "0.02em 0.3em", align: "left", top: 1118, appear: "none" },
  } },
  captions: [[0, 2.2, "one tiny seed"], [2.2, 4, "drank the rain"], [4, 6.4, "and woke a hill"], [6.4, 8.4, "now birds live here"]],
  shots: [
    { at: 0, cam, build: paint((c, t) => { const p = t * 44; bg(c, PAPER); disc(c, GOLD, 700 - p, 520, 270); poly(c, NAVY, 240 - p, 1280, 760 - p, 760, 1300 - p, 1280); c.fillStyle = CORAL; c.fillRect(0, 1280, 1080, 640); gardener(c, 440 - p * 0.3, 1540, 1.12, GOLD, { arm: -0.3 + Math.sin(t * 9) * 0.35, step: Math.sin(t * 9) }); disc(c, PAPER, 760 - p * 0.3, 1440 - Math.abs(Math.cos(t * 4)) * 90, 20); }) },
    { at: 2.2, cam, build: paint((c, t) => { bg(c, CORAL); for (let i = 0; i < 26; i++) { const x = (i * 173) % 1080, y = ((i * 311 + t * 1500) % 1500) - 100; bar(c, PAPER, 12, x, y, x - 22, y + 90); } c.fillStyle = NAVY; c.fillRect(0, 1380, 1080, 540); disc(c, GOLD, 540, 1560, 90); bar(c, GOLD, 26, 540, 1500, 540, lerp(1500, 1010, ease(range(t, 0.3, 1.5)))); const k = pop(range(t, 1.1, 1.5)); if (k > 0) for (const s of [-1, 1]) poly(c, GOLD, 540, 1040, 540 + s * 230 * k, 1040 - 170 * k, 540 + s * 40 * k, 1040 - 150 * k); }) },
    { at: 4, cam, build: paint((c, t) => { const p = t * 44; bg(c, NAVY); disc(c, PAPER, 780, 360, 120); poly(c, CORAL, -300 - p, 1500, 560 - p, 800, 1500 - p, 1500); c.fillStyle = GOLD; c.fillRect(0, 1480, 1080, 440); for (let i = 0; i < 7; i++) plant(c, 90 + i * 175 - p, 1490, 380 * ease(range(t, i * 0.16, i * 0.16 + 0.6)) * (0.7 + (i % 3) * 0.25), i % 2 ? PAPER : GOLD); gardener(c, 600, 1650, 1.25, PAPER, { arm: 1 + Math.sin(t * 9) * 0.3, step: Math.sin(t * 9) }); }) },
    { at: 6.4, cam, build: paint((c, t) => { bg(c, GOLD); c.fillStyle = CORAL; c.fillRect(0, 1560, 1080, 360); bar(c, NAVY, 70, 740, 1570, 740, 800); disc(c, CORAL, 740, 640, 290); disc(c, NAVY, 560, 760, 170); for (let i = 0; i < 3; i++) { const x = 170 + i * 190, y = 330 + i * 110 + Math.sin(t * 8 + i) * 26, f = Math.sin(t * 16 + i) * 50; poly(c, PAPER, x, y, x - 80, y - 50 - f, x - 20, y + 14); poly(c, PAPER, x, y, x + 80, y - 50 - f, x + 20, y + 14); } gardener(c, 300, 1660, 1.3, PAPER, { arm: 1.1 + Math.sin(t * 10) * 0.3, step: 0.3 }); }) },
  ],
};
