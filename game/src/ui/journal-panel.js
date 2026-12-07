// Journal panel: objectives checklist, moonmoth tally, completion and a moth-priced hint button.
import { OBJECTIVES } from '../data/objectives.js';
import { PAL, reg, fillRR, txt, wrapText, drawMothIcon } from './ui-state.js';
import { MOTHS_TOTAL, mothHint } from '../meta/moths.js';

// Story progress only: completed objectives / total objectives (the moonmoth
// tally above is shown separately and does not dilute this figure).
function storyPercent(state) {
  const done = state.finished ? OBJECTIVES.length : Math.max(0, Math.min(state.objectiveIdx || 0, OBJECTIVES.length));
  return OBJECTIVES.length ? Math.round((done / OBJECTIVES.length) * 100) : 0;
}

export function drawJournalPanel(view) {
  const { ctx, w, state, ui } = view;
  if (ui.openPanel !== 'journal') return;
  const x = w - 388, y = 58, pw = 364, ph = 600;
  reg(ui, 'noop', x, y, pw, ph);

  ctx.fillStyle = 'rgba(8,12,20,0.45)'; ctx.fillRect(0, 0, w, view.h);
  fillRR(ctx, x, y, pw, ph, 14, PAL.parchment, PAL.wood);
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.wood; ctx.stroke();
  ctx.fillStyle = 'rgba(107,74,47,0.15)'; ctx.fillRect(x + 14, y, 1, ph);

  txt(ctx, "COURIER'S JOURNAL", x + 26, y + 38, 'bold 19px Georgia, serif', PAL.ink);
  txt(ctx, 'one rainy night, one sealed parcel', x + 26, y + 58, 'italic 11.5px Georgia, serif', PAL.dim);
  fillRR(ctx, x + pw - 40, y + 14, 26, 26, 7, '#c9533f', '#8c3524');
  txt(ctx, '✕', x + pw - 27, y + 32, 'bold 13px Georgia, serif', '#fff6e0', 'center');
  reg(ui, 'close-panel', x + pw - 40, y + 14, 26, 26);

  // Objectives checklist.
  const cur = state.objectiveIdx;
  const rowH = Math.min(25, 268 / Math.max(1, OBJECTIVES.length));
  OBJECTIVES.forEach((o, i) => {
    const ry = y + 78 + i * rowH;
    if (i < cur || state.finished) {
      txt(ctx, '✓', x + 30, ry + 14, 'bold 13px Georgia, serif', PAL.good);
      ctx.font = '12.5px Georgia, serif'; ctx.fillStyle = PAL.dim;
      ctx.fillText(o.text, x + 50, ry + 14);
      ctx.strokeStyle = PAL.dim; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x + 50, ry + 10); ctx.lineTo(x + 50 + ctx.measureText(o.text).width, ry + 10); ctx.stroke();
    } else if (i === cur) {
      txt(ctx, '▶', x + 30, ry + 14, 'bold 12px Georgia, serif', PAL.amberDeep);
      txt(ctx, o.text, x + 50, ry + 14, 'bold 12.5px Georgia, serif', PAL.ink);
    } else {
      txt(ctx, '·', x + 30, ry + 14, 'bold 13px Georgia, serif', '#b7a582');
      txt(ctx, '— still sealed in the rain —', x + 50, ry + 14, 'italic 12px Georgia, serif', '#b7a582');
    }
  });

  const my = y + 78 + OBJECTIVES.length * rowH + 22;
  ctx.strokeStyle = PAL.parchmentDim; ctx.beginPath(); ctx.moveTo(x + 24, my - 12); ctx.lineTo(x + pw - 24, my - 12); ctx.stroke();

  drawMothIcon(ctx, x + 42, my + 14, 15);
  txt(ctx, 'Moonmoths  ' + state.moths.length + ' / ' + MOTHS_TOTAL, x + 66, my + 20, 'bold 14.5px Georgia, serif', PAL.ink);
  txt(ctx, mothHint(state), x + 26, my + 44, 'italic 11px Georgia, serif', PAL.dim);

  const pct = storyPercent(state);
  txt(ctx, 'DELIVERY COMPLETE', x + 26, my + 78, 'bold 10.5px Georgia, serif', PAL.dim);
  txt(ctx, pct + '%', x + pw - 26, my + 80, 'bold 20px Georgia, serif', PAL.amberDeep, 'right');
  fillRR(ctx, x + 26, my + 88, pw - 52, 10, 5, '#dcc491', null);
  fillRR(ctx, x + 26, my + 88, Math.max(10, (pw - 52) * pct / 100), 10, 5, PAL.amber, null);

  // Hint button: costs one collected moth, once per objective.
  const used = state.flags['hintsUsed'] || 0;
  const obj = OBJECTIVES[cur];
  const shown = ui.hintUsedFor === cur && obj && obj.hint;
  const canBuy = !shown && obj && obj.hint && state.moths.length > used;
  const hy = my + 116;
  fillRR(ctx, x + 26, hy, pw - 52, 32, 8, canBuy ? PAL.amber : '#d8c69a', PAL.amberDeep);
  txt(ctx, shown ? 'Hint jotted below' : 'Hint  (1 moonmoth)  ·  ' + (state.moths.length - used) + ' spare', x + pw / 2, hy + 21, 'bold 12.5px Georgia, serif', canBuy ? PAL.ink : PAL.dim, 'center');
  if (canBuy) reg(ui, 'hint', x + 26, hy, pw - 52, 32);
  if (shown) {
    ctx.font = 'italic 12.5px Georgia, serif'; ctx.fillStyle = '#5a4632';
    wrapText(ctx, '“' + obj.hint + '”', pw - 64).slice(0, 3).forEach((ln, i) => ctx.fillText(ln, x + 30, hy + 56 + i * 17));
  } else if (!obj || !obj.hint) {
    txt(ctx, 'No hint needed — the way is lit.', x + 30, hy + 56, 'italic 12px Georgia, serif', PAL.dim);
  }
}
