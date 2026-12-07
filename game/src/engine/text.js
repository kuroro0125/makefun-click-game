// text.js: shared text wrapping and pill-drawing helpers for cursor and UI.
export function wrapText(ctx, text, maxWidth) {
  const words = String(text ?? '').split(/\s+/).filter(Boolean);
  const lines = []; let line = '';
  for (const w of words) {
    // Hard-break words longer than the line.
    if (ctx.measureText(w).width > maxWidth) {
      if (line) { lines.push(line); line = ''; }
      let chunk = '';
      for (const ch of w) {
        if (ctx.measureText(chunk + ch).width > maxWidth && chunk) { lines.push(chunk); chunk = ch; }
        else chunk += ch;
      }
      line = chunk; continue;
    }
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}
export function drawPill(ctx, x, y, text, opts = {}) {
  const padX = opts.padX ?? 10, padY = opts.padY ?? 5;
  ctx.save();
  ctx.font = opts.font || '14px Georgia, serif';
  const w = ctx.measureText(text).width + padX * 2;
  const h = (opts.height ?? 24);
  const rx = Math.max(0, Math.min(x, 1280 - w)), ry = Math.max(0, Math.min(y, 800 - h));
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(rx, ry, w, h, h / 2); else ctx.rect(rx, ry, w, h);
  ctx.fillStyle = opts.bg || 'rgba(10,16,30,0.88)'; ctx.fill();
  ctx.strokeStyle = opts.border || 'rgba(198,164,90,0.85)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = opts.fg || '#f3e5c3'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillText(text, rx + padX, ry + h / 2 + 0.5);
  ctx.restore();
  return { x: rx, y: ry, w, h };
}
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
