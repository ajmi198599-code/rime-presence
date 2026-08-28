import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const assetDirectory = path.resolve('public/operations');
const files = (await readdir(assetDirectory)).filter((file) => file.endsWith('.png'));

await Promise.all(files.map(async (file) => {
  const source = path.join(assetDirectory, file);
  const destination = path.join(assetDirectory, file.replace(/\.png$/, '.webp'));
  await sharp(source).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toFile(destination);
}));
