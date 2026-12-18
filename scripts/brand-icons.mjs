// Run from the site root with node scripts/brand-icons.mjs.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = "public/assets";
const mark = root + "/academy-mark.svg";
async function icon(size, inset = 0) {
  const art = await sharp(mark, { density: 576 }).resize(size - inset * 2).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: "#fff" } })
    .composite([{ input: art, top: inset, left: inset }])
    .png({ compressionLevel: 9, palette: true }).toBuffer();
}

for (const size of [16, 32, 192]) {
  await writeFile(root + "/favicon-" + size + ".png", await icon(size, Math.floor(size / 14)));
}
await writeFile(root + "/apple-touch-icon.png", await icon(180, 20));
await writeFile(root + "/logo-512.png", await icon(512, 36));

// ICO directory with a 32-bit PNG payload at each common browser size.
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map(size => icon(size, Math.floor(size / 14))));
const directory = Buffer.alloc(6 + 16 * frames.length);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(frames.length, 4);
let offset = directory.length;
frames.forEach((frame, i) => {
  const entry = 6 + 16 * i;
  directory[entry] = directory[entry + 1] = sizes[i];
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(frame.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += frame.length;
});
const ico = Buffer.concat([directory, ...frames]);
await writeFile("public/favicon.ico", ico);
await writeFile(root + "/favicon.ico", ico);
