/**
 * JOBKREATORS — Client logo normalizer
 * ------------------------------------
 * Source of truth: public/logos/<slug>.png  (the files the client supplied —
 * NEVER modified by this script)
 * Output:          public/logos/trimmed/<slug>.png
 *
 * WHY THIS EXISTS. The homepage trust wall seats every client mark in one
 * identical white chip, and the logo inside is `object-contain`. `object-contain`
 * fits the FILE BOX, not the ink — so a mark exported with generous baked-in
 * padding renders tiny next to one exported tight. The supplied set is extremely
 * uneven: freed-care.png is a 225x225 file holding a 141x43 mark (12% ink),
 * hero-vired 15%, upgrad/scaler/interview-kickstart ~21%, while suraasa is 100%.
 * Uniform chips + non-uniform padding still reads as a ragged wall.
 *
 * So we trim the surrounding uniform margin — transparent OR flat-white, both are
 * handled, since `trim()` keys off the border colour it actually finds. Nothing
 * about the mark itself changes: no recolor, no rescale, no distortion, no
 * cropping into ink. It is purely margin removal, which is what a logo wall
 * needs, and it is reversible because the originals stay put.
 *
 * Re-run whenever a logo is added or replaced:
 *   node scripts/normalize-client-logos.mjs
 *
 * `components/home/LogoWall.tsx` prefers trimmed/<slug>.png and falls back to the
 * original, so forgetting to re-run degrades to "slightly small logo", never to a
 * broken image.
 */

import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(ROOT, "public/logos");
const OUT_DIR = path.join(ROOT, "public/logos/trimmed");

/**
 * Tolerance for "this border pixel counts as background". PNG exports of
 * originally-JPEG artwork carry compression noise in their white margins, so a
 * strict 0 threshold leaves a grubby 1–2px halo. 12/255 clears that without
 * eating anti-aliased logo edges.
 */
const TRIM_THRESHOLD = 12;

/** Ignore a trim that removed almost nothing — not worth a duplicate file. */
const MIN_REDUCTION = 0.02;

/** Refuse a trim that looks like it ate the artwork (bad alpha, single-colour file). */
const MIN_REMAINING_AREA = 0.005;

/**
 * Some "logos" arrive as slide/banner exports rather than logo files, with
 * decorative full-bleed strips welded to an edge (brightchamps.png ships a
 * 3200x26 rainbow bar along its bottom). Such a strip anchors trim() and keeps
 * the whole empty canvas, so the mark ends up microscopic inside the chip.
 *
 * A strip is treated as chrome — and cropped — only if it is ALL of:
 *   - glued to the top or bottom edge of the image,
 *   - spanning effectively the full width,
 *   - solidly inked across that width (not anti-aliased logo ink),
 *   - thin: under 5% of the image height,
 *   - AND separated from the real artwork by a clear gap.
 * Anything that could plausibly be part of a mark fails one of these and is left
 * alone. Every crop is logged, so a wrong call is visible in the run output.
 */
const BAND_MAX_HEIGHT_RATIO = 0.05;
const BAND_MIN_WIDTH_COVERAGE = 0.95;
const BAND_MIN_GAP_RATIO = 0.02;

async function rowInkProfile(src) {
  const { data, info } = await sharp(src)
    .flatten({ background: "#ffffff" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const step = Math.max(1, Math.floor(width / 400));
  const samples = Math.ceil(width / step);
  const rows = new Array(height);
  for (let y = 0; y < height; y += 1) {
    let inked = 0;
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * channels;
      if (!(data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245)) inked += 1;
    }
    rows[y] = inked / samples;
  }
  return { rows, width, height };
}

/** Returns { top, bottom } px to crop off, or null if there is nothing to strip. */
async function detectEdgeBands(src) {
  const { rows, height } = await rowInkProfile(src);
  const maxBand = Math.floor(height * BAND_MAX_HEIGHT_RATIO);
  const minGap = Math.max(1, Math.floor(height * BAND_MIN_GAP_RATIO));
  const solid = (y) => rows[y] >= BAND_MIN_WIDTH_COVERAGE;
  const blank = (y) => rows[y] <= 0.01;

  const measure = (fromTop) => {
    const at = (k) => (fromTop ? k : height - 1 - k);
    if (!solid(at(0))) return 0;
    let band = 0;
    while (band < height && solid(at(band))) band += 1;
    if (band === 0 || band > maxBand) return 0;
    let gap = 0;
    while (band + gap < height && blank(at(band + gap))) gap += 1;
    return gap >= minGap ? band : 0; // no clear gap => probably real artwork
  };

  const top = measure(true);
  const bottom = measure(false);
  return top || bottom ? { top, bottom } : null;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const files = (await fs.readdir(SRC_DIR))
    .filter((f) => f.toLowerCase().endsWith(".png"))
    .sort();

  if (files.length === 0) {
    console.error("No PNGs found in public/logos — nothing to do.");
    process.exitCode = 1;
    return;
  }

  let written = 0;
  let skipped = 0;

  for (const file of files) {
    const src = path.join(SRC_DIR, file);
    const out = path.join(OUT_DIR, file);
    const before = await sharp(src).metadata();

    let info;
    let data;
    try {
      // Band-strip must be its OWN pass: sharp applies trim() before a chained
      // extract(), which then fails with "bad extract area". Materialize first.
      const bands = await detectEdgeBands(src);
      let input = src;
      if (bands) {
        const keepHeight = before.height - bands.top - bands.bottom;
        input = await sharp(src)
          .extract({ left: 0, top: bands.top, width: before.width, height: keepHeight })
          .png()
          .toBuffer();
        console.log(
          `  strip ${file.padEnd(34)} removed full-bleed band(s): top ${bands.top}px, bottom ${bands.bottom}px`,
        );
      }
      const res = await sharp(input)
        .trim({ threshold: TRIM_THRESHOLD })
        .png({ compressionLevel: 9 })
        .toBuffer({ resolveWithObject: true });
      data = res.data;
      info = res.info;
    } catch {
      console.warn(`  SKIP  ${file} — trim failed, original will be used`);
      skipped += 1;
      continue;
    }

    const beforeArea = before.width * before.height;
    const afterArea = info.width * info.height;
    const remaining = afterArea / beforeArea;

    if (remaining < MIN_REMAINING_AREA) {
      console.warn(`  SKIP  ${file} — trim removed ${Math.round((1 - remaining) * 100)}% (suspicious), original will be used`);
      skipped += 1;
      continue;
    }
    // Files that were already tight are still emitted, so LogoWall reads from one
    // consistent directory rather than mixing trimmed/ and originals.
    await fs.writeFile(out, data);
    written += 1;
    const pct = Math.round(remaining * 100);
    const tag = remaining > 1 - MIN_REDUCTION ? "tight" : "ok   ";
    console.log(
      `  ${tag} ${file.padEnd(34)} ${String(`${before.width}x${before.height}`).padEnd(11)} -> ${String(`${info.width}x${info.height}`).padEnd(11)} ink ${String(pct).padStart(3)}%`,
    );
  }

  console.log(`\nnormalized ${written} logo(s) -> public/logos/trimmed/${skipped ? `, ${skipped} skipped (originals used)` : ""}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
