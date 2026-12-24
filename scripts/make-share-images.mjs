// Builds the 1200x630 social-share images in public/share (static files, no optimizer).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const jobs = [
  ["tigers-nest-monastery-cliff", "home"],
  ["dzong-courtyard-lookup-1", "gallery"],
  ["bhutanese-tsechu-festival", "festival-calendar"],
];
mkdirSync("public/share", { recursive: true });
for (const [src, name] of jobs) {
  await sharp(`src/assets/images/${src}.jpg`)
    .resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`public/share/${name}.jpg`);
  console.log("wrote public/share/" + name + ".jpg");
}
