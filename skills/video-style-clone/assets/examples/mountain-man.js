// EXAMPLE: every advanced feature in 13 s (Dashrath Manjhi). To run it: copy it over video/story.js and set data-duration="13".
import { ease, range, lerp } from "./kit.js";

const DASHRATH = { height: 2.3, top: "kurta", shirt: "#fbf6ea", bottom: "dhoti", gamchha: "#c8452f", beard: 0.35, moustache: true, hair: "#1d1613", skin: "#e2ad7c" };
// one hammer blow every `beat` seconds: arm rises slowly, drops fast, lands at the end of the beat
const swing = (t, beat) => { const p = (t % beat) / beat; return p < 0.72 ? lerp(62, 160, ease(p / 0.72)) : lerp(160, 62, ((p - 0.72) / 0.28) ** 2); };

// the same village and hill in every outdoor shot
function land(k, scene, { gap = 3.2 } = {}) {
  scene.add(k.mesh(new k.THREE.PlaneGeometry(200, 200), k.paint("soil", { repeat: [30, 30] }), [0, 0, 0], { ink: 0 }).rotateX(-Math.PI / 2));
  const hill = k.hill({ w: 46, h: 15, d: 12, gap }); hill.position.z = -13; scene.add(hill);
  [[-4.2, -5.6, 0.8], [4.6, -5.2, 1], [3.1, -3.6, 0.45], [-3.3, -3.4, 0.4], [-5.6, -2.2, 0.6]].forEach(([x, z, r], i) => { const q = k.rock(r, i + 1); q.position.x = x; q.position.z = z; scene.add(q); });
  return hill;
}
const year = (label, at, age, cut) => ({
  at, label, dissolve: 0.35, sky: at < 8 ? "noon" : "morning", hits: [0.55, 1.1],
  cam: [{ t: 0, pos: [0, 2.3, 8], look: [0, 1.1, -7] }],
  build(k, scene) {
    const hill = land(k, scene), man = k.stickman(DASHRATH), chips = k.burst({ seed: at }); man.position.set(-0.7, 0, -1.2); scene.add(man, chips); chips.position.set(0.5, 1.35, -1.15);
    const target = k.rock(1.15, 7); target.position.set(1.15, 0.5, -1.7); scene.add(target);
    return (t) => { hill.cut(lerp(cut[0], cut[1], range(t, 0, 1.4))); man.pose({ age, armR: swing(t, 0.55), armL: 40, hold: "hammer", look: 0.7, face: "angry" }); chips.at(t < 0.55 ? -1 : (t % 0.55)); };
  },
});

export const STORY = {
  duration: 13,
  look: "toon",
  captions: [[0.2, 1.4, "Ek aadmi"], [1.4, 3, "poora PAHAAD", "#ffd23e"], [3.5, 5.8, "Ilaaj nahi mila"], [6.2, 9, "Woh ruke nahi", "#ffd23e"], [9.5, 11, "22 saal baad"], [11, 12.8, "RAASTA!", "#ffd23e"]],
  shots: [
    { at: 0, sky: "noon", hits: [2],
      cam: [{ t: 0, pos: [0, 4, 31], look: [0, 3.2, -13] }, { t: 1.8, pos: [0, 2, 8.5], look: [0, 1.2, -6] }],
      build(k, scene) {
        land(k, scene); const man = k.stickman(DASHRATH), chips = k.burst({ n: 20 }); scene.add(man, chips); chips.position.set(0.95, 1.5, -1.2);
        return (t) => { man.position.z = lerp(1.5, -1, ease(range(t, 0, 1.3))); man.pose(t < 1.3 ? { walk: t * 2.4, back: true, hold: "hammer" } : { back: true, hold: "hammer", armR: t < 2 ? lerp(20, 165, ease(range(t, 1.3, 1.85))) : 70, armL: 25 }); chips.at(t - 2); };
      } },
    { at: 3, sky: "sunset", dissolve: 0.6,
      cam: [{ t: 0, pos: [1.6, 2.4, 13], look: [0.2, 1.5, -1] }, { t: 3, pos: [0.9, 2, 10], look: [0.1, 0.95, -1] }],
      build(k, scene) {
        scene.add(k.mesh(new k.THREE.PlaneGeometry(200, 200), k.paint("soil", { repeat: [30, 30] }), [0, 0, 0], { ink: 0 }).rotateX(-Math.PI / 2));
        const hut = k.hut(); hut.position.set(-1.1, 0, -4); hut.rotation.y = 0.25; const tree = k.tree({ h: 5 }); tree.position.set(3.6, 0, -5); const cot = k.cot(); cot.position.set(0.95, 0, -0.9); cot.rotation.y = -0.25;
        const man = k.stickman(DASHRATH), goat = k.goat(); man.position.set(-0.75, 0, 0.5); goat.position.set(1.9, 0, -2.8); goat.rotation.y = 2.6; scene.add(hut, tree, cot, man, goat);
        return (t) => { man.pose({ sit: true, face: "sad", tilt: lerp(0, 9, ease(range(t, 0.3, 1.6))), armL: 24, armR: 24, blink: t > 1.8 && t < 1.95 }); goat.pose({ head: 40 + Math.sin(t * 3) * 8 }); };
      } },
    year("1960", 6, 0, [0.02, 0.2]), year("1970", 7.2, 0.5, [0.35, 0.55]), year("1982", 8.4, 1, [0.7, 0.93]),
    { at: 9.5, sky: "golden",
      cam: [{ t: 0, pos: [0, 2.6, 12], look: [0, 0.9, -10] }, { t: 3.2, pos: [0, 2.2, 10.5], look: [0, 1.1, -8] }],
      build(k, scene) {
        const hill = land(k, scene, { gap: 4 }).cut(1), man = k.stickman({ ...DASHRATH, beard: 0.7 }), bike = k.bicycle(), kid = k.stickman({ height: 1.65, shirt: "#2f9e8f", hair: "#1d1613", skin: "#d99f6c" }), wife = k.stickman({ height: 2.05, sari: "#d0432f", skin: "#dca877", hair: "#1d1613" }), goat = k.goat();
        man.position.set(-1.1, 0, 0.8); wife.position.set(1.35, 0, -3.4); goat.position.set(1.95, 0, -2.2); goat.rotation.y = -2.2; bike.rotation.y = -Math.PI / 2 + 0.35; scene.add(man, bike, kid, wife, goat);
        return (t) => { const z = lerp(-9, -1.6, range(t, 0, 3.4)); bike.position.set(0.25, 0, z); bike.roll(z + 9); kid.position.set(0.85, 0, z + 0.05); kid.pose({ walk: t * 2.2, face: "happy", armL: 38 }); wife.pose({ walk: t * 1.6, face: "happy" }); wife.position.z = -4.6 + t * 0.5; goat.pose({ walk: t * 0.5, head: 10 }); man.pose({ age: 1, face: "happy", look: 0.55, armR: 20, armL: 14 }); };
      } },
  ],
};
