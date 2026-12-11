// Makes background-free copies of the logos in public/images/logos → public/images/logos/clear/*.png
// Run: node scripts/clear-logos.mjs
import { readdirSync, mkdirSync } from "node:fs";
import sharp from "sharp";
import { clearBackground } from "../src/space/clearBg.ts";

const DIR = "public/images/logos";
const OUT = `${DIR}/clear`;
/** Logos that sit on a tile inside their background need more passes to peel it. */
const PASSES = { "z-padel": 2, "mtx-retail-suite": 2 };
/** Tiles with soft, anti-aliased corners need a wider color match. */
const TOLERANCE = { "z-padel": 80 };

mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(DIR).filter((f) => /\.(png|jpe?g|webp)$/.test(f))) {
  const name = file.replace(/\.\w+$/, "");
  const { data, info } = await sharp(`${DIR}/${file}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = clearBackground(new Uint8Array(data), info.width, info.height, { passes: PASSES[name] ?? 1, tolerance: TOLERANCE[name] ?? 48 });
  await sharp(Buffer.from(px), { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toFile(`${OUT}/${name}.png`);
  console.log("cleared", name);
}
