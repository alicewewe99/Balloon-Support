import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.resolve(__dirname, '../public');
const svgPath = path.resolve(publicDir, 'cat-icon.svg');
const svgContent = fs.readFileSync(svgPath, 'utf-8');

async function generateIcons() {
  console.log('Rendering PNG icons from SVG...');

  // 1. Standard 512x512 PWA Icon
  await sharp(Buffer.from(svgContent))
    .resize(512, 512)
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-512x512.png'));
  console.log('✓ Created pwa-512x512.png');

  // 2. Standard 192x192 PWA Icon
  await sharp(Buffer.from(svgContent))
    .resize(192, 192)
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-192x192.png'));
  console.log('✓ Created pwa-192x192.png');

  // 3. Apple Touch Icon (180x180)
  await sharp(Buffer.from(svgContent))
    .resize(180, 180)
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'apple-touch-icon.png'));
  console.log('✓ Created apple-touch-icon.png');

  // 4. Favicon PNG (64x64 & 32x32)
  await sharp(Buffer.from(svgContent))
    .resize(64, 64)
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'favicon.png'));
  console.log('✓ Created favicon.png');

  // 5. Maskable Icon (512x512 with safe-zone margin ~12%)
  // Android crops maskable icons into circular or pebble shape, so inner icon is scaled to 80% (approx 410px) centered on full bleed warm room background
  const innerSize = 410;
  const innerBuffer = await sharp(Buffer.from(svgContent))
    .resize(innerSize, innerSize)
    .png()
    .toBuffer();

  // Create warm background canvas matching the room gradient #FFF5E9
  const offset = Math.round((512 - innerSize) / 2);
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 255, g: 245, b: 233, alpha: 1 }
    }
  })
    .composite([
      {
        input: innerBuffer,
        top: offset,
        left: offset
      }
    ])
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-maskable-512x512.png'));
  console.log('✓ Created pwa-maskable-512x512.png');

  console.log('All PWA icons generated successfully!');
}

generateIcons().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
