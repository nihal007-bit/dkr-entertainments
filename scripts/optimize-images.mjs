import sharp from 'sharp';
import { readdir, mkdir, rename } from 'node:fs/promises';
await mkdir('assets/source', { recursive: true });
for (const file of await readdir('public/images')) {
  if (/\.(png|jpg)$/.test(file)) await rename(`public/images/${file}`, `assets/source/${file}`);
}
for (const file of await readdir('assets/source')) {
  if (!/\.(png|jpg)$/.test(file)) continue;
  const name = file.replace(/\.(png|jpg)$/, '');
  await sharp(`assets/source/${file}`).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 83 }).toFile(`public/images/${name}.webp`);
  await sharp(`assets/source/${file}`).rotate().resize({ width: 600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/${name}-small.webp`);
}
console.log('Responsive WebP assets ready.');
