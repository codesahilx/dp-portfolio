// Optimizes photos from /originals (gitignored) into /public/photos.
// - Strips ALL metadata including EXIF and GPS
// - Preserves original aspect ratios
// - Outputs WebP and AVIF at up to 480/960/1600w, plus the source width (no upscaling)
//
// Usage: put original .jpg/.jpeg/.png/.webp/.tif files in /originals,
// named to match photo ids in src/data/photos.js (e.g. hero-01.jpg),
// then run: npm run optimize:images

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ORIGINALS = path.join(ROOT, 'originals');
const OUTPUT = path.join(ROOT, 'public', 'photos');
const TARGET_WIDTHS = [480, 960, 1600];
const VALID = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif']);

async function main() {
  await fs.mkdir(OUTPUT, { recursive: true });

  let entries;
  try {
    entries = await fs.readdir(ORIGINALS, { withFileTypes: true });
  } catch {
    console.log('No /originals folder found. Add original photos there first.');
    return;
  }

  const files = entries.filter((e) => e.isFile() && VALID.has(path.extname(e.name).toLowerCase()));
  if (files.length === 0) {
    console.log('No supported images in /originals. Add .jpg/.png/.webp/.tif files.');
    return;
  }

  for (const file of files) {
    const name = path.parse(file.name).name;
    const input = path.join(ORIGINALS, file.name);
    const meta = await sharp(input).metadata();

    // Only widths smaller than the source + the source width itself (no upscaling).
    const widths = [...new Set([...TARGET_WIDTHS.filter((w) => w < meta.width), meta.width])].sort((a, b) => a - b);

    for (const width of widths) {
      // .rotate() applies EXIF orientation, then toBuffer() drops all metadata (EXIF/GPS).
      const base = await sharp(input)
        .rotate()
        .resize({ width })
        .toBuffer();

      await sharp(base)
        .webp({ quality: 84, effort: 5 })
        .toFile(path.join(OUTPUT, `${name}-${width}.webp`));

      await sharp(base)
        .avif({ quality: 58, effort: 5 })
        .toFile(path.join(OUTPUT, `${name}-${width}.avif`));
    }

    console.log(`Optimized: ${file.name} -> ${name}-{${widths.join(',')}}.webp/.avif (EXIF/GPS stripped)`);
  }

  console.log('\nUpdate src/data/photos.js so each photo.file is "<id>.webp" and set width/height.');
  console.log('Delete .svg placeholder files from /public/photos once real photos are in place.');
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
