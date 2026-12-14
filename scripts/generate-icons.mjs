/**
 * Rasterise the KD. favicon (app/icon.svg - the source of truth) into the
 * bitmap icons that can't be SVG:
 *
 *   public/favicon.ico   16/32/48 px - legacy browsers and crawlers that
 *                        request /favicon.ico without reading <link> tags
 *   app/apple-icon.png   180 px, full-bleed - iOS applies its own corner mask
 *   public/icon-192.png  web app manifest
 *   public/icon-512.png  web app manifest + Organization logo in JSON-LD
 *
 * Run after editing app/icon.svg:   node scripts/generate-icons.mjs
 * (sharp ships with Next.js, so there's nothing extra to install.)
 */
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const svg = await readFile(new URL("app/icon.svg", root), "utf8");
// home-screen icons are masked by the OS - square the tile so no corners show
const fullBleed = svg.replace(/<rect([^>]*?) rx="[\d.]+"/, "<rect$1");

/** Render at 4× and downsample, so small sizes get clean anti-aliasing. */
function png(source, size) {
  return sharp(Buffer.from(source), { density: (72 * size * 4) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Pack PNGs into an .ico container (PNG-in-ICO, supported everywhere). */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e); // width
    header.writeUInt8(size >= 256 ? 0 : size, e + 1); // height
    header.writeUInt8(0, e + 2); // palette
    header.writeUInt8(0, e + 3); // reserved
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((im) => im.data)]);
}

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map(async (size) => ({ size, data: await png(svg, size) })),
);

const outputs = {
  "public/favicon.ico": ico(icoImages),
  "app/apple-icon.png": await png(fullBleed, 180),
  "public/icon-192.png": await png(svg, 192),
  "public/icon-512.png": await png(svg, 512),
};

for (const [path, data] of Object.entries(outputs)) {
  await writeFile(new URL(path, root), data);
  console.log(`${path.padEnd(22)} ${data.length} bytes`);
}
