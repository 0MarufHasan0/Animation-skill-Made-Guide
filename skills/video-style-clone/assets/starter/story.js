// THE VIDEO. This demo shows the three looks; replace it with your topic.
// Each shot: at (start second), look, cam keys, build(ctx, scene) -> returns update(t, len), t in shot seconds.
import { ease, range, lerp, pop } from "./kit.js";

export const STORY = {
  duration: 9,
  look: "toon",
  // [start, end, text, optional colour] - take the times from the voice transcript
  captions: [
    [0.2, 0.9, "One man"], [0.9, 1.6, "one road"], [1.6, 2.9, "NO WARNING", "#ffd23e"],
    [3.2, 4.2, "In this town"], [4.2, 5.8, "nobody stops", "#ffd23e"],
    [6.2, 7.2, "Small gear"], [7.2, 8.8, "BIG FORCE", "#ffd23e"],
  ],
  shots: [
    { at: 0, look: "toon", hits: [1.6],
      cam: [{ t: 0, pos: [0, 2.2, 9], look: [0, 1.0, 0] }, { t: 1.6, pos: [0, 1.7, 6], look: [0, 0.85, 0] }],
      build(k, scene) {
        scene.add(k.ground("#79b356"));
        const road = k.box(5, 0.04, 80, "#6b6573", [0, 0.02, -20], { ink: 0 }); scene.add(road);
        for (let i = 0; i < 12; i++) scene.add(k.box(0.18, 0.05, 1.4, "#f4efe2", [0, 0.04, 6 - i * 4], { ink: 0 }));
        for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
          const h = 3.6 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 0.6, x = s * 5.2, z = -i * 5 - 1;
          scene.add(k.box(3, h, 3.6, ["#c9684b", "#e2b765", "#d9cdb4", "#a85a4a", "#d59a58"][(i + (s > 0 ? 2 : 0)) % 5], [x, h / 2, z]));
          const roof = k.cone(2.8, 1.6, "#5b4a5e", [x, h + 0.8, z], { sides: 4 }); roof.rotation.y = Math.PI / 4; scene.add(roof);
          for (const dz of [-0.8, 0.8]) scene.add(k.box(0.1, 0.9, 0.7, "#39455f", [x - s * 1.5, 1.9, z + dz]));
        }
        const man = k.stickman({ height: 2.4, shirt: "#e8b52c" }); scene.add(man);
        return (t) => {
          man.position.z = lerp(-4, 0, ease(range(t, 0, 1.5)));
          man.pose(t < 1.5 ? { walk: t * 2.6, face: "happy", armL: 20, armR: 20 } : { face: "shock", armL: 120, armR: 120, lean: -4 });
        };
      } },
    { at: 3, look: "blocky",
      cam: [{ t: 0, pos: [4, 2.8, 11], look: [0, 1.1, 0] }, { t: 2.6, pos: [1.5, 2.3, 9], look: [0.5, 1.2, 0] }],
      build(k, scene) {
        scene.add(k.ground("#5fb04c")); scene.add(k.box(80, 0.05, 5, "#4b5160", [0, 0.02, 0]));
        for (let i = 0; i < 8; i++) { const x = -14 + i * 4; scene.add(k.box(3.2, 4 + (i % 3), 3, ["#f0d7a0", "#e08a6a", "#9fc3e6"][i % 3], [x, (4 + (i % 3)) / 2, -7])); scene.add(k.box(1, 1.6, 0.1, "#6a4630", [x, 0.8, -5.45])); }
        const a = k.blocky({ shirt: "#e2632b" }), b = k.blocky({ shirt: "#2f7fd1", hair: "#e6c14a" }); scene.add(a, b); a.rotation.y = 0.5; b.rotation.y = 0.2;
        return (t) => { a.position.set(-1 + t * 0.25, 0, 0.6); b.position.set(1 + t * 0.25, 0, -0.5); a.pose({ walk: t * 2, face: "happy" }); b.pose({ walk: t * 2 + 0.5, face: t > 1.4 ? "shock" : "calm", turn: -25 }); };
      } },
    { at: 6, look: "pixel", label: "HOW DOES A GEAR WORK?",
      cam: [{ t: 0, pos: [0, 0, 16], look: [0, -0.3, 0] }, { t: 2.4, pos: [3.5, 1.6, 13], look: [0, -0.4, 0] }],
      build(k, scene) {
        const big = k.gear(1.9, 24, 0.6, "#f2b632", [-0.63, -0.3, 0]), small = k.gear(0.633, 8, 0.6, "#e0573d", [1.903, -0.3, 0]); scene.add(big, small);
        scene.add(k.rod(0.45, 0.45, 2, "#8d95b8", [-0.63, -0.3, -0.4]).rotateX(Math.PI / 2), k.rod(0.16, 0.16, 2, "#8d95b8", [1.903, -0.3, -0.4]).rotateX(Math.PI / 2));
        return (t) => { small.rotation.z = Math.PI / 8 - t * 3; big.rotation.z = t * 1; const s = pop(range(t, 0, 0.35)); big.scale.setScalar(s); small.scale.setScalar(s); };
      } },
  ],
};
