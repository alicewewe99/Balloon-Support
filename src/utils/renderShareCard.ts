import pandaGouacheImg from '../assets/images/panda_reading_gouache_1796997469867.jpg';
import chipmunkWandImg from '../assets/images/chipmunk_wand_gouache_1796997792773.jpg';
import { canvasToPngBlob } from './download';

export type ShareCardMascot = 'panda' | 'cat' | 'chipmunk';

export interface RenderedShareCard {
  blob: Blob;
  dataUrl: string;
}

const WIDTH = 460;
const HEIGHT = 600;
const SCALE = 3;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawPaperGrain(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Subtle deterministic grain so repeated renders look consistent and handmade
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  ctx.save();
  for (let i = 0; i < 650; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.5 + rand() * 1.1;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(139, 97, 68, 0.032)' : 'rgba(213, 146, 51, 0.035)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerFloral(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  flip = false
) {
  const s = size / 80;
  ctx.save();
  ctx.translate(x, y);
  if (flip) {
    ctx.translate(size, 0);
    ctx.scale(-s, s);
  } else {
    ctx.scale(s, s);
  }
  ctx.globalAlpha = 0.85;

  // Botanical vine curve
  ctx.strokeStyle = '#4E6E52';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, 68);
  ctx.bezierCurveTo(14, 42, 30, 22, 64, 12);
  ctx.stroke();

  // Leaves
  ctx.fillStyle = '#6A8B64';
  ctx.beginPath();
  ctx.moveTo(18, 46);
  ctx.bezierCurveTo(10, 42, 8, 34, 15, 30);
  ctx.bezierCurveTo(21, 34, 22, 41, 18, 46);
  ctx.fill();

  ctx.fillStyle = '#4E6E52';
  ctx.beginPath();
  ctx.moveTo(36, 27);
  ctx.bezierCurveTo(34, 19, 40, 13, 47, 16);
  ctx.bezierCurveTo(46, 23, 41, 28, 36, 27);
  ctx.fill();

  ctx.fillStyle = '#6A8B64';
  ctx.beginPath();
  ctx.moveTo(27, 42);
  ctx.bezierCurveTo(34, 45, 42, 42, 41, 35);
  ctx.bezierCurveTo(34, 33, 28, 36, 27, 42);
  ctx.fill();

  // Stylized folk tulip
  ctx.save();
  ctx.translate(18, 16);
  ctx.rotate((-25 * Math.PI) / 180);
  ctx.fillStyle = '#B83B2B';
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.bezierCurveTo(-7, 10, -8, 0, -2, -5);
  ctx.bezierCurveTo(0, -1, 0, 5, 0, 5);
  ctx.bezierCurveTo(0, 5, 0, -1, 2, -5);
  ctx.bezierCurveTo(8, 0, 7, 10, 0, 14);
  ctx.fill();

  ctx.fillStyle = '#D59233';
  ctx.beginPath();
  ctx.moveTo(-3, 11);
  ctx.bezierCurveTo(-2, 3, 2, 3, 3, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Ochre & red berries
  const drawDot = (cx: number, cy: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  };
  drawDot(56, 14, 3, '#D59233');
  drawDot(64, 18, 2.2, '#B83B2B');
  drawDot(14, 58, 2.5, '#B83B2B');
  drawDot(24, 55, 2, '#D59233');

  ctx.restore();
}

function drawFolkDivider(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, width: number) {
  ctx.save();
  const half = width / 2;
  const lineGap = 32;

  // Left gradient line
  const leftGrad = ctx.createLinearGradient(centerX - half, centerY, centerX - lineGap, centerY);
  leftGrad.addColorStop(0, 'rgba(213, 146, 51, 0)');
  leftGrad.addColorStop(1, 'rgba(213, 146, 51, 0.65)');
  ctx.strokeStyle = leftGrad;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(centerX - half, centerY);
  ctx.lineTo(centerX - lineGap, centerY);
  ctx.stroke();

  // Right gradient line
  const rightGrad = ctx.createLinearGradient(centerX + lineGap, centerY, centerX + half, centerY);
  rightGrad.addColorStop(0, 'rgba(213, 146, 51, 0.65)');
  rightGrad.addColorStop(1, 'rgba(213, 146, 51, 0)');
  ctx.strokeStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(centerX + lineGap, centerY);
  ctx.lineTo(centerX + half, centerY);
  ctx.stroke();

  // Leaves
  ctx.fillStyle = '#4E6E52';
  ctx.beginPath();
  ctx.moveTo(centerX - 6, centerY);
  ctx.bezierCurveTo(centerX - 10, centerY - 4, centerX - 14, centerY - 2, centerX - 14, centerY);
  ctx.bezierCurveTo(centerX - 14, centerY + 2, centerX - 10, centerY + 4, centerX - 6, centerY);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX + 6, centerY);
  ctx.bezierCurveTo(centerX + 10, centerY - 4, centerX + 14, centerY - 2, centerX + 14, centerY);
  ctx.bezierCurveTo(centerX + 14, centerY + 2, centerX + 10, centerY + 4, centerX + 6, centerY);
  ctx.fill();

  // Center flower & dots
  ctx.fillStyle = '#B83B2B';
  ctx.beginPath();
  ctx.arc(centerX, centerY, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F3D99B';
  ctx.beginPath();
  ctx.arc(centerX, centerY, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#D59233';
  ctx.beginPath();
  ctx.arc(centerX - 21, centerY, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(centerX + 21, centerY, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / (img.naturalHeight || 1);
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

async function waitForFonts(): Promise<void> {
  if (!('fonts' in document)) return;
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 1500)),
    ]);
  } catch {
    // Proceed with fallback system fonts if webfont loading fails offline
  }
}

export async function renderShareCard({
  total,
  periodText,
  mascot = 'panda',
}: {
  total: number;
  periodText: string;
  mascot?: ShareCardMascot;
}): Promise<RenderedShareCard> {
  await waitForFonts();

  const mascotSrc =
    mascot === 'chipmunk'
      ? chipmunkWandImg
      : mascot === 'cat'
        ? '/cat-icon.svg'
        : pandaGouacheImg;

  let mascotImg: HTMLImageElement | null = null;
  try {
    mascotImg = await loadImage(mascotSrc);
  } catch (err) {
    console.warn('Mascot image failed to load for share card, using fallback:', err);
    if (mascot !== 'panda') {
      try {
        mascotImg = await loadImage(pandaGouacheImg);
      } catch {
        mascotImg = null;
      }
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }

  ctx.scale(SCALE, SCALE);

  // Outer textured cream paper background
  ctx.fillStyle = '#F6EFE2';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  drawPaperGrain(ctx, WIDTH, HEIGHT);

  // Outer Folk Pattern frame (#EFE5D3/60 with #D59233/75 border)
  const outerX = 28;
  const outerY = 28;
  const outerW = WIDTH - outerX * 2;
  const outerH = HEIGHT - outerY * 2;

  ctx.save();
  drawRoundedRect(ctx, outerX, outerY, outerW, outerH, 28);
  ctx.fillStyle = 'rgba(239, 229, 211, 0.72)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(213, 146, 51, 0.78)';
  ctx.stroke();
  ctx.restore();

  // Inner cream card (#FFFDF7 with subtle shadow and #B83B2B/35 border)
  const innerX = outerX + 9;
  const innerY = outerY + 9;
  const innerW = outerW - 18;
  const innerH = outerH - 18;

  ctx.save();
  drawRoundedRect(ctx, innerX, innerY, innerW, innerH, 22);
  ctx.shadowColor = 'rgba(43, 33, 28, 0.12)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, innerX, innerY, innerW, innerH, 22);
  ctx.clip();

  // Subtle inner card grain
  drawPaperGrain(ctx, WIDTH, HEIGHT);

  // Decorative corner florals
  drawCornerFloral(ctx, innerX + 4, innerY + 4, 66, false);
  drawCornerFloral(ctx, innerX + innerW - 70, innerY + 4, 66, true);

  // Header content
  const contentLeft = innerX + 28;
  const contentRight = innerX + innerW - 28;
  const headerTop = innerY + 34;

  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#B83B2B';
  ctx.font = "700 15px 'Fraunces', 'Noto Sans TC', Georgia, serif";
  ctx.fillText('Folk Tale Studio', contentLeft, headerTop);

  ctx.fillStyle = '#6A5144';
  ctx.font = "500 11px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText('每週門診心理支持統計', contentLeft, headerTop + 21);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#6A5144';
  ctx.font = "700 11px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText(periodText, contentRight, headerTop + 12);

  // Header dashed divider
  const headerDividerY = innerY + 86;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#DFCFB7';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(contentLeft, headerDividerY);
  ctx.lineTo(contentRight, headerDividerY);
  ctx.stroke();
  ctx.restore();

  // Center X
  const cx = WIDTH / 2;

  // Mascot framed artwork
  const frameSize = 136;
  const frameX = cx - frameSize / 2;
  const frameY = headerDividerY + 22;

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 20);
  ctx.shadowColor = 'rgba(43, 33, 28, 0.08)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 20);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(213, 146, 51, 0.72)';
  ctx.stroke();
  ctx.restore();

  const imgPad = 5;
  const imgSize = frameSize - imgPad * 2;
  ctx.save();
  drawRoundedRect(ctx, frameX + imgPad, frameY + imgPad, imgSize, imgSize, 15);
  ctx.clip();
  ctx.fillStyle = '#F6EFE2';
  ctx.fillRect(frameX + imgPad, frameY + imgPad, imgSize, imgSize);
  if (mascotImg) {
    drawImageCover(ctx, mascotImg, frameX + imgPad, frameY + imgPad, imgSize, imgSize);
  }
  ctx.restore();

  // Subtitle
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#4E6E52';
  ctx.font = "700 11px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText('民俗圖案水粉童話 · Weekly Psychological Support', cx, frameY + frameSize + 18);

  // Main Title
  ctx.fillStyle = '#2B211C';
  ctx.font = "700 19px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText('本週門診心理支持數量', cx, frameY + frameSize + 40);

  // Folk Divider
  drawFolkDivider(ctx, cx, frameY + frameSize + 82, 200);

  // Big Number Row: 共 {total} 位
  const totalStr = String(total);
  const numberFontSize = totalStr.length >= 5 ? 64 : totalStr.length === 4 ? 76 : 96;
  const numberBaselineY = frameY + frameSize + 180;

  ctx.textBaseline = 'alphabetic';
  ctx.font = `800 ${numberFontSize}px 'Fraunces', 'Noto Sans TC', Georgia, serif`;
  const numberWidth = ctx.measureText(totalStr).width;

  ctx.font = "700 15px 'Noto Sans TC', -apple-system, sans-serif";
  const prefixText = '共';
  const prefixWidth = ctx.measureText(prefixText).width;

  ctx.font = "700 20px 'Noto Sans TC', -apple-system, sans-serif";
  const suffixText = '位';
  const suffixWidth = ctx.measureText(suffixText).width;

  const gap = 10;
  const totalRowWidth = prefixWidth + gap + numberWidth + gap + suffixWidth;
  let cursorX = cx - totalRowWidth / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#6A5144';
  ctx.font = "700 15px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText(prefixText, cursorX, numberBaselineY - 4);
  cursorX += prefixWidth + gap;

  ctx.fillStyle = '#B83B2B';
  ctx.font = `800 ${numberFontSize}px 'Fraunces', 'Noto Sans TC', Georgia, serif`;
  ctx.fillText(totalStr, cursorX, numberBaselineY);
  cursorX += numberWidth + gap;

  ctx.fillStyle = '#2B211C';
  ctx.font = "700 20px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText(suffixText, cursorX, numberBaselineY - 4);

  // Warm closing note
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#6A5144';
  ctx.font = "500 12px 'Noto Sans TC', -apple-system, sans-serif";
  ctx.fillText('在故事與傾聽之間，溫柔守護每一顆心靈', cx, numberBaselineY + 22);

  // Footer dashed divider
  const footerDividerY = innerY + innerH - 54;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#DFCFB7';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(contentLeft, footerDividerY);
  ctx.lineTo(contentRight, footerDividerY);
  ctx.stroke();
  ctx.restore();

  // Footer branding
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#6A5144';
  ctx.font = "600 10px 'Fraunces', 'Noto Sans TC', Georgia, serif";
  ctx.fillText('SOUL WELLNESS CENTER · GOUACHE CHRONICLE', cx, footerDividerY + 24);

  ctx.restore();

  // Inner border hairline drawn on top of clipped content
  ctx.save();
  drawRoundedRect(ctx, innerX, innerY, innerW, innerH, 22);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(184, 59, 43, 0.35)';
  ctx.stroke();
  ctx.restore();

  const blob = await canvasToPngBlob(canvas);
  const dataUrl = canvas.toDataURL('image/png');

  return { blob, dataUrl };
}
