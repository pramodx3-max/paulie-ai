import type { Topic } from '../types';

const W = 1080;
let H = 1350;
const PAD = 72;

const FONT = 'Inter, "Segoe UI", Helvetica, Arial, sans-serif';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Renders the answer as a 1080×1350 PNG summary card. */
export async function renderShareCard(topic: Topic): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  if (topic.a.length > 3) { H = Math.max(1350, 750 + topic.a.length * 115); }
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  /* background */
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0b1220');
  bg.addColorStop(0.55, '#101c33');
  bg.addColorStop(1, '#0b1220');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* glow */
  const glow = ctx.createRadialGradient(W * 0.85, 40, 0, W * 0.85, 40, 700);
  glow.addColorStop(0, 'rgba(34,211,238,0.22)');
  glow.addColorStop(1, 'rgba(34,211,238,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  /* card */
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  roundRect(ctx, PAD * 0.5, PAD * 0.5, W - PAD, H - PAD, 48);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth = 2;
  ctx.stroke();

  /* accent bar */
  const bar = ctx.createLinearGradient(PAD, 0, W - PAD, 0);
  bar.addColorStop(0, '#22d3ee');
  bar.addColorStop(1, '#3b82f6');
  ctx.fillStyle = bar;
  roundRect(ctx, PAD, PAD * 0.5, W - PAD * 2, 8, 4);
  ctx.fill();

  let y = 150;

  /* logo */
  const logo = await loadImage('/logo.png');
  if (logo) {
    const logoH = 76;
    const logoW = (logo.width / logo.height) * logoH;
    ctx.drawImage(logo, PAD, y - 40, logoW, logoH);
  } else {
    ctx.fillStyle = '#22d3ee';
    roundRect(ctx, PAD, y - 40, 76, 76, 20);
    ctx.fill();
    ctx.fillStyle = '#04222a';
    ctx.font = `800 44px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('P', PAD + 38, y + 14);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 40px ${FONT}`;
    ctx.fillText('PAULIE AI', PAD + 96, y + 12);
  }

  y += 110;

  /* category pill */
  ctx.font = `700 22px ${FONT}`;
  const catText = topic.c.toUpperCase();
  const catW = ctx.measureText(catText).width + 44;
  ctx.fillStyle = 'rgba(34,211,238,0.16)';
  roundRect(ctx, PAD, y, catW, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#22d3ee';
  ctx.fillText(catText, PAD + 22, y + 31);

  y += 96;

  /* title */
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 62px ${FONT}`;
  const titleLines = wrapText(ctx, topic.t, W - PAD * 2).slice(0, 3);
  for (const line of titleLines) {
    ctx.fillText(line, PAD, y);
    y += 74;
  }

  y += 24;

  /* three answer lines */
  ctx.font = `400 34px ${FONT}`;
  topic.a.forEach((line, i) => {
    /* number badge */
    ctx.fillStyle = 'rgba(34,211,238,0.16)';
    roundRect(ctx, PAD, y - 30, 46, 46, 14);
    ctx.fill();
    ctx.fillStyle = '#22d3ee';
    ctx.font = `800 24px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), PAD + 23, y + 2);
    ctx.textAlign = 'left';

    /* text */
    ctx.fillStyle = '#e9eefc';
    ctx.font = `400 34px ${FONT}`;
    const lines = wrapText(ctx, line, W - PAD * 2 - 70);
    let ly = y;
    for (const l of lines) {
      ctx.fillText(l, PAD + 70, ly);
      ly += 46;
    }
    y = ly + 34;
  });

  /* footer */
  const footerY = H - 150;
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, footerY);
  ctx.lineTo(W - PAD, footerY);
  ctx.stroke();

  ctx.fillStyle = '#22d3ee';
  ctx.font = `800 36px ${FONT}`;
  ctx.fillText('Know 3 More. Even Offline.', PAD, footerY + 62);

  ctx.fillStyle = 'rgba(233,238,252,0.62)';
  ctx.font = `500 24px ${FONT}`;
  ctx.fillText('© 2026 David Pramod Kumar • PAULIE AI™', PAD, footerY + 104);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95));
}

export type ShareOutcome = 'shared' | 'downloaded' | 'failed';

/** Shares the PNG where the platform allows it, otherwise downloads it. */
export async function shareAnswerCard(topic: Topic): Promise<ShareOutcome> {
  const blob = await renderShareCard(topic);
  if (!blob) return 'failed';

  const filename = `paulie-${topic.id}.png`;
  const file = new File([blob], filename, { type: 'image/png' });

  const nav = navigator as Navigator & {
    canShare?: (data: { files?: File[] }) => boolean;
    share?: (data: { files?: File[]; title?: string; text?: string }) => Promise<void>;
  };

  if (nav.canShare?.({ files: [file] }) && nav.share) {
    try {
      await nav.share({ files: [file], title: `PAULIE AI — ${topic.t}`, text: topic.t });
      return 'shared';
    } catch {
      /* user cancelled — fall through to download */
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}
