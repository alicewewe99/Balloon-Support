import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.resolve(__dirname, '../public');
const sourceImgPath = path.resolve(
  __dirname,
  '../src/assets/images/panda_ledger_icon_gouache_1796998070212.jpg'
);

async function generateIcons() {
  console.log('Generating Folk Pattern Gouache Panda Ledger PWA & Desktop icons...');

  // 1. Standard 512x512 PWA / Desktop Icon
  await sharp(sourceImgPath)
    .resize(512, 512, { fit: 'cover' })
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-512x512.png'));
  console.log('✓ Created pwa-512x512.png');

  // 2. Standard 192x192 PWA Icon
  await sharp(sourceImgPath)
    .resize(192, 192, { fit: 'cover' })
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-192x192.png'));
  console.log('✓ Created pwa-192x192.png');

  // 3. Apple Touch Icon (180x180)
  await sharp(sourceImgPath)
    .resize(180, 180, { fit: 'cover' })
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'apple-touch-icon.png'));
  console.log('✓ Created apple-touch-icon.png');

  // 4. Favicon PNG (64x64)
  await sharp(sourceImgPath)
    .resize(64, 64, { fit: 'cover' })
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'favicon.png'));
  console.log('✓ Created favicon.png');

  // 5. Maskable Icon (512x512 with ~11% safe-zone padding on warm cream paper #F6EFE2)
  const innerSize = 404;
  const innerBuffer = await sharp(sourceImgPath)
    .resize(innerSize, innerSize, { fit: 'cover' })
    .png({ quality: 100 })
    .toBuffer();

  const offset = Math.round((512 - innerSize) / 2);
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 246, g: 239, b: 226, alpha: 1 },
    },
  })
    .composite([
      {
        input: innerBuffer,
        top: offset,
        left: offset,
      },
    ])
    .png({ quality: 100 })
    .toFile(path.resolve(publicDir, 'pwa-maskable-512x512.png'));
  console.log('✓ Created pwa-maskable-512x512.png');

  console.log('All Folk Pattern Gouache Panda Ledger icons generated successfully!');
}

generateIcons().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
