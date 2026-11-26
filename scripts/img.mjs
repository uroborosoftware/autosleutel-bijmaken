// assets-raw/*.png -> public/img/{name}-{800,1600}.webp (only new/changed files).
import sharp from 'sharp';
import { readdirSync, statSync, existsSync } from 'node:fs';
let n = 0;
for (const f of readdirSync('assets-raw').filter(f => f.endsWith('.png'))) {
  const name = f.slice(0, -4), src = `assets-raw/${f}`;
  for (const w of [800, 1600]) {
    const out = `public/img/${name}-${w}.webp`;
    if (existsSync(out) && statSync(out).mtimeMs > statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: w, height: Math.round(w * 9 / 16), fit: 'cover' }).webp({ quality: w === 800 ? 70 : 72 }).toFile(out);
    n++;
  }
}
console.log('converted', n);
