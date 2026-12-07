// Ending screen: translucent results panel over the dawn scene — time, moths, objectives, rank.
import { OBJECTIVES } from '../data/objectives.js';
import { PAL, reg, fillRR, txt, drawMothIcon } from './ui-state.js';
import { MOTHS_TOTAL, objectivesDone } from '../meta/moths.js';

export function rankForMoths(n) {
  if (n >= 12) return 'Friend of Every Moth';
  if (n >= 10) return 'Moth-Keeper of the Far Shore';
  if (n >= 7) return 'Lantern-Friend of the Harbour';
  if (n >= 4) return 'Careful Courier';
  if (n >= 1) return 'Swift but Startled';
  return 'The Bell Above All';
}

export function drawEndingScreen(view) {
  const { ctx, w, h, state, ui } = view;
  ui.buttons.length = 0; // ending owns the clicks while it is up

  ctx.fillStyle = 'rgba(24,20,32,0.42)'; ctx.fillRect(0, 0, w, h);
  const pw = 560, ph = 430, x = (w - pw) / 2, y = (h - ph) / 2 - 20;
  reg(ui, 'noop', x, y, pw, ph);
  fillRR(ctx, x, y, pw, ph, 16, 'rgba(243,229,200,0.96)', PAL.wood);
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.wood; ctx.stroke();

  drawMothIcon(ctx, x + 60, y + 56, 17);
  drawMothIcon(ctx, x + pw - 60, y + 56, 17);
  txt(ctx, 'The Moon-Bell Tolls Again', x + pw / 2, y + 66, 'bold 30px Georgia, serif', PAL.ink, 'center');
  txt(ctx, 'The parcel is delivered. The light is lit. Dawn is coming up over the harbour.', x + pw / 2, y + 94, 'italic 13px Georgia, serif', PAL.dim, 'center');

  const secs = Math.max(0, Math.floor(state.playSeconds || 0));
  const mmss = String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
  const rows = [
    ['Delivery time', mmss],
    ['Moonmoths found', state.moths.length + ' / ' + MOTHS_TOTAL],
    ['Objectives complete', objectivesDone(state) + ' / ' + OBJECTIVES.length],
    ['Delivery complete', Math.round(100 * objectivesDone(state) / OBJECTIVES.length) + '%'],
  ];
  rows.forEach(([k, v], i) => {
    const ry = y + 138 + i * 40;
    if (i % 2 === 0) { ctx.fillStyle = 'rgba(107,74,47,0.08)'; ctx.fillRect(x + 40, ry - 24, pw - 80, 34); }
    txt(ctx, k, x + 56, ry, '14.5px Georgia, serif', '#5a4632');
    txt(ctx, v, x + pw - 56, ry, 'bold 16px Georgia, serif', PAL.ink, 'right');
  });

  txt(ctx, 'Harbour rank', x + pw / 2, y + 316, '10.5px Georgia, serif', PAL.dim, 'center');
  txt(ctx, rankForMoths(state.moths.length), x + pw / 2, y + 344, 'bold italic 20px Georgia, serif', PAL.amberDeep, 'center');

  const by = y + ph - 58;
  fillRR(ctx, x + 70, by, 190, 40, 9, PAL.amber, '#fff0c0');
  txt(ctx, 'Keep Exploring', x + 165, by + 26, 'bold 14.5px Georgia, serif', PAL.ink, 'center');
  reg(ui, 'ending-free', x + 70, by, 190, 40);
  fillRR(ctx, x + pw - 260, by, 190, 40, 9, '#2a3a52', PAL.amberDeep);
  txt(ctx, 'Title', x + pw - 165, by + 26, 'bold 14.5px Georgia, serif', PAL.cream, 'center');
  reg(ui, 'ending-title', x + pw - 260, by, 190, 40);
}
