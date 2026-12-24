// Builds the static WebP copies of every photo in src/assets/images.
//   npm run photos
// Output: public/photos/<id>-<width>.<hash>.webp and src/lib/photo-manifest.json.
// Widths are 640, 828, 1080 and 1920, never wider than the original; a photo
// narrower than a step also gets one copy at its own width.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "src/assets/images";
const OUT = "public/photos";
const STEPS = [640, 828, 1080, 1920];
const QUALITY = Number(process.env.WEBP_QUALITY ?? 72);

sharp.cache(false);
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const manifest = {};
let bytes = 0;
for (const file of readdirSync(SRC).filter((f) => f.endsWith(".jpg")).sort()) {
  const id = file.replace(/\.jpg$/, "");
  const input = readFileSync(join(SRC, file));
  const hash = createHash("sha1").update(input).digest("hex").slice(0, 8);
  const { width } = await sharp(input).metadata();
  const widths = [...new Set([...STEPS.filter((w) => w < width), Math.min(width, 1920)])].sort((a, b) => a - b);
  for (const w of widths) {
    const buf = await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 6 }).toBuffer();
    writeFileSync(join(OUT, `${id}-${w}.${hash}.webp`), buf);
    bytes += buf.length;
  }
  manifest[id] = { hash, widths };
}
writeFileSync("src/lib/photo-manifest.json", JSON.stringify(manifest, null, 1) + "\n");
console.log(`${Object.keys(manifest).length} photos, ${(bytes / 1048576).toFixed(1)} MB in ${OUT} (quality ${QUALITY})`);
