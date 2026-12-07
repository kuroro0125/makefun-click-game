// Title screen overlay: gradient wash, serif masthead and New Game / Continue / Free Explore buttons.
import { PAL, reg, fillRR, txt, drawMothIcon } from './ui-state.js';

function saveExists(view) {
  if (typeof view.hasSave === 'boolean') return view.hasSave;
  try { return !!localStorage.getItem('tidemail-save'); } catch (e) { return false; }
}

export function drawTitleScreen(view) {
  const { ctx, w, h, ui, state } = view;
  ui.buttons.length = 0;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(10,18,32,0.82)');
  grad.addColorStop(0.55, 'rgba(10,18,32,0.45)');
  grad.addColorStop(1, 'rgba(10,18,32,0.78)');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);

  drawMothIcon(ctx, w / 2 - 118, 148, 16);
  drawMothIcon(ctx, w / 2 + 118, 148, 16);
  txt(ctx, 'TIDEMAIL', w / 2, 196, 'bold 88px Georgia, serif', '#ffe9a8', 'center');
  ctx.fillStyle = PAL.amber; ctx.fillRect(w / 2 - 210, 216, 420, 2);
  txt(ctx, "Pippa's Last Delivery", w / 2, 252, 'italic 26px Georgia, serif', PAL.cream, 'center');
  txt(ctx, 'A fox-hooded courier, a sealed parcel, and a lighthouse that has gone dark.', w / 2, 286, '14.5px Georgia, serif', '#c8d4e2', 'center');

  const canContinue = saveExists(view);
  const canFree = !!(state && state.finished);
  const buttons = [
    ['new', 'New Game', true],
    ['continue', 'Continue', canContinue],
    ['free', 'Free Explore', canFree],
  ];
  buttons.forEach(([id, label, enabled], i) => {
    const bx = w / 2 - 130, by = 356 + i * 62, bw = 260, bh = 48;
    fillRR(ctx, bx, by, bw, bh, 10, enabled ? PAL.amber : 'rgba(70,80,95,0.7)', enabled ? '#fff0c0' : '#5a6675');
    txt(ctx, label, w / 2, by + 31, 'bold 17px Georgia, serif', enabled ? PAL.ink : '#9aa7b5', 'center');
    if (enabled) reg(ui, 'title:' + id, bx, by, bw, bh);
  });
  if (!canContinue) txt(ctx, 'no saved night yet', w / 2 + 176, 356 + 62 + 30, 'italic 11px Georgia, serif', '#8fa5bd');
  if (!canFree) txt(ctx, 'finish the delivery first', w / 2 + 190, 356 + 124 + 30, 'italic 11px Georgia, serif', '#8fa5bd');

  txt(ctx, 'Look · Take · Use · Talk — click the world, mind the rain.', w / 2, h - 58, '12.5px Georgia, serif', '#a9bccd', 'center');
  txt(ctx, 'A point-and-click delivery in one rainy night', w / 2, h - 34, 'italic 12px Georgia, serif', '#7e93a9', 'center');
}
