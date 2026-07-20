import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const src = 'public/favicon.svg';
const outDir = 'public/icons';
mkdirSync(outDir, { recursive: true });

const bg = '#1a1a1a';

async function plain(size, file) {
  await sharp(src).resize(size, size).png().toFile(`${outDir}/${file}`);
}

// Maskable icons need ~40% safe-zone padding so Android's mask doesn't clip the art.
async function maskable(size, file) {
  const artSize = Math.round(size * 0.6);
  const art = await sharp(src).resize(artSize, artSize).png().toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: bg },
  })
    .composite([{ input: art, gravity: 'center' }])
    .png()
    .toFile(`${outDir}/${file}`);
}

await plain(192, 'icon-192.png');
await plain(512, 'icon-512.png');
await maskable(192, 'icon-maskable-192.png');
await maskable(512, 'icon-maskable-512.png');
// iOS ignores alpha and wants a filled square, no padding needed since the art already fills the tile.
await plain(180, 'apple-touch-icon.png');

console.log('Icons generated in public/icons/');
