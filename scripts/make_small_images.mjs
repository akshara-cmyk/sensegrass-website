// Makes the smaller copies of the large images (SG-014):
// - the wide scene images used by the YieldSync and TerrainSync animations. Phones show
//   these scenes about 320-400 CSS px wide, so a 960 px copy is sharp even on 3x screens
//   and about half the download. Landscapes.css switches to the sm/ copy below 600 px
//   through the --bg-sm variable.
// - the Living Rock layers and the farm machines, which are shown much smaller than
//   their files (see COPIES below).
//
// Run `npm run images:small` after replacing one of these images, and commit the files
// it writes to the sm/ folders.
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const WIDTH = 960;
const DIRS = ['public/images/farm', 'public/images/forest'];
// Only full-scene backgrounds; the machines, smoke and satellites are already small.
const SCENES = new Set([
  'stubble', 'ploughed', 'sown', 'sprout', 'green', 'golden',
  'forest', 'cleared', 'burnt', 'saplings', 'clouds',
]);

for (const dir of DIRS) {
  const out = path.join(dir, 'sm');
  await mkdir(out, { recursive: true });
  for (const f of await readdir(dir)) {
    if (!f.endsWith('.webp') || !SCENES.has(path.basename(f, '.webp'))) continue;
    const info = await sharp(path.join(dir, f))
      .resize({ width: WIDTH, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(path.join(out, f));
    console.log(`${path.join(out, f)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}

// Images shown much smaller than their file size, with the width of their small copy.
// Each copy is picked up by the page as noted; keep the widths in step with those notes.
const COPIES = [
  // Living Rock (Home.jsx): shown at most 506 CSS px wide. rock-moss and rock-forest use
  // srcset; rock-bare uses <picture> plus the matching .rk-bare rule in Home.css, so the
  // photo and the tile effect always load the same file.
  ['public/images/rock-bare.webp', 'public/images/sm/rock-bare.webp', 560],
  ['public/images/rock-moss.webp', 'public/images/sm/rock-moss.webp', 560],
  ['public/images/rock-forest.webp', 'public/images/sm/rock-forest.webp', 560],
  // Machines in the YieldSync scene (Landscapes.jsx, srcset): at most ~470 CSS px wide
  // on desktop and ~135 on phones; the sprayer at most ~190.
  ['public/images/farm/plough.webp', 'public/images/farm/sm/plough.webp', 480],
  ['public/images/farm/drill.webp', 'public/images/farm/sm/drill.webp', 480],
  ['public/images/farm/combine.webp', 'public/images/farm/sm/combine.webp', 480],
  ['public/images/farm/sprayer.webp', 'public/images/farm/sm/sprayer.webp', 200],
];

for (const [from, to, width] of COPIES) {
  await mkdir(path.dirname(to), { recursive: true });
  const info = await sharp(from).resize({ width }).webp({ quality: 80, effort: 6 }).toFile(to);
  console.log(`${to}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
