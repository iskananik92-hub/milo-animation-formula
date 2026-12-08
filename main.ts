import { writeFileSync, mkdirSync } from "node:fs";

const FORMULA = `MILO FORMULA — Scene-Locked Animation: 1) CHARACTER LOCK (repeat verbatim in every prompt): "Milo, a small round orange tabby cat, cream belly, big amber eyes, pink nose, short legs, crooked tail tip; same proportions, same fur pattern, same face in every shot." 2) SCENES: S1 rainy street — Milo shelters under an awning, rain streaks, cold blue-teal light; S2 lantern found — a paper lantern glows warm amber on wet cobblestones, Milo approaches nose-first; S3 lantern lit — Milo carries the lantern, warm light pools around him, rain sparkles gold; S4 home — lantern hangs by the door, Milo curls beneath it, glow fades to ember. 3) SOUND LOCK: steady rain ambience, lantern hum, piano motif, no dialogue, same mix in every scene. 4) WORKFLOW: seed 7 fixed, one still per scene, 24fps, 16:9, 5s clips, image-to-video, CFG 7, negative: morphing, extra limbs, text, camera shake. 5) LOOK: teal-blue rain against amber lantern light, soft rim light on fur, static wide shots, no cuts in a scene.`;

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const text = FORMULA.trim();
if (text.length < 1 || text.length > 1000) {
  console.error(`entry length ${text.length} outside gate 1-1000`);
  process.exit(1);
}
writeFileSync(`${out}/entry.txt`, text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
