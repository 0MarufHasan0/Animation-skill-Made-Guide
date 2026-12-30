// EXAMPLE: the same little scene in all 17 styles, 2 s each. To run it: copy it over video/story.js and set data-duration="34".
import { ease, range, lerp } from "./kit.js";

const HERO = { height: 2.3, top: "kurta", shirt: "#f7f1e4", bottom: "dhoti", gamchha: "#d2402e", moustache: true, hair: "#231712", skin: "#e2ad7c" };
const cam = [{ t: 0, pos: [0.4, 2.5, 13], look: [0, 1.5, -2] }, { t: 2, pos: [0, 2.2, 11], look: [0, 1.4, -2] }];
function village(k, scene) {
  scene.add(k.ground("#8fb45a"));
  const hut = k.hut({ w: 3.4 }), tree = k.tree({ h: 4.2 }), goat = k.goat(), rock = k.rock(0.6, 3), man = k.stickman(HERO);
  hut.position.set(-1.7, 0, -4.4); hut.rotation.y = 0.3; tree.position.set(2.5, 0, -4.6); goat.position.set(1.55, 0, -0.9); goat.rotation.y = Math.PI + 0.35; rock.position.set(-2.1, 0.15, -0.6);
  man.position.set(-0.6, 0, 0.6); scene.add(hut, tree, goat, rock, man);
  return (t) => { man.pose({ face: "happy", armR: lerp(20, 150, ease(range(t, 0.3, 0.8))) + (t > 0.8 ? Math.sin(t * 14) * 14 : 0), armL: 18 }); goat.pose({ head: 12 + Math.sin(t * 5) * 10 }); };
}
function town(k, scene) {
  scene.add(k.ground("#5fb04c"), k.box(80, 0.05, 5, "#4b5160", [0, 0.02, 0])); for (let i = 0; i < 6; i++) scene.add(k.box(2.6, 3 + (i % 3), 3, ["#f0d7a0", "#e08a6a", "#9fc3e6"][i % 3], [-8 + i * 3.1, (3 + (i % 3)) / 2, -6]));
  const a = k.blocky({ shirt: "#e2632b" }), b = k.blocky({ shirt: "#2f7fd1", hair: "#e6c14a" }); scene.add(a, b); return (t) => { a.position.set(-1.1, 0, 0.5); b.position.set(1.1, 0, -0.3); a.rotation.y = 0.35; b.rotation.y = -0.3; a.pose({ walk: t * 2, face: "happy" }); b.pose({ walk: t * 2 + 0.5, face: t > 1 ? "shock" : "calm" }); };
}
const S = [["rick", "RICK STYLE", "noon"], ["town", "IN THIS TOWN"], ["explainer", "3D EXPLAINER"], ["blueprint", "BLUEPRINT"], ["pixel", "PIXEL ART", "sunset"], ["papercut", "PAPERCUT", "morning"], ["chalkboard", "CHALKBOARD"], ["comic", "COMIC BOOK"], ["stainedglass", "STAINED GLASS", "noon"], ["claymation", "CLAYMATION"], ["hologram", "HOLOGRAM"], ["popup", "PAPER POP-UP"], ["artdeco", "ART DECO"], ["oneline", "ONE LINE"], ["silentfilm", "SILENT FILM", "noon"], ["flatvector", "FLAT VECTOR"], ["watercolour", "WATERCOLOUR", "morning"]];

export const STORY = {
  duration: 34, look: "toon",
  captions: S.map((s, i) => [i * 2 + 0.3, i * 2 + 1.9, "Namaste!"]),
  shots: S.map(([look, label, sky], i) => look === "oneline"
    ? { at: i * 2, look, label, cam: [{ pos: [0, 0, 26.4], look: [0, 0, 0] }], build(k, scene) { const line = k.oneLine(); scene.add(line); return (t) => line.show(k.linePath([["house", 0.8], ["gap", 1, { w: 30 }], ["man", 0.9, { arm: 60 + Math.sin(t * 9) * 25 }], ["gap", 1, { w: 20 }], ["tree", 0.9]], { zoom: 1.25 }), ease(range(t, 0, 1.4))); } }
    : { at: i * 2, look, label, sky, cam: look === "popup" ? [{ t: 0, pos: [1.5, 5.6, 17], look: [0, 1.6, -2] }, { t: 2, pos: [0, 4.6, 15], look: [0, 1.7, -2] }] : cam, reveal: look === "blueprint" || look === "chalkboard" ? 1.1 : 0, iris: look === "silentfilm" ? "in" : null, build: look === "town" ? town : village }),
};
