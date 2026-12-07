// Top bar: game title, current objective, moonmoth count, Journal / Map / mute buttons.
import { OBJECTIVES } from '../data/objectives.js';
import { PAL, reg, fillRR, txt, drawMothIcon } from './ui-state.js';
import { isMuted } from '../audio/sfx.js';

export function drawTopBar(view) {
  const { ctx, w, state, ui } = view;
  ui.buttons.length = 0; // first HUD pass of the frame: reset the click registry

  const grad = ctx.createLinearGradient(0, 0, 0, 46);
  grad.addColorStop(0, 'rgba(16,24,38,0.92)'); grad.addColorStop(1, 'rgba(16,24,38,0.78)');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, 46);
  ctx.fillStyle = PAL.amberDeep; ctx.fillRect(0, 46, w, 2);

  // Letterspaced title: draw char-by-char so the measured width includes
  // the spacing, then place the subtitle after it with a clear gap.
  const TITLE_FONT = 'bold 17px Georgia, serif';
  const TITLE_SPACING = 4; // px added between title letters
  const drawSpacedTitle = (text, x, y) => {
    ctx.font = TITLE_FONT; ctx.fillStyle = PAL.cream; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    let cx = x;
    for (const ch of text) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + TITLE_SPACING; }
    return (cx - TITLE_SPACING) - x; // drawn width, no trailing spacing
  };
  const titleWidth = drawSpacedTitle('TIDEMAIL', 16, 29);
  txt(ctx, "Pippa's Last Delivery", 16 + titleWidth + 18, 29, 'italic 11px Georgia, serif', '#cbb98f');

  const obj = OBJECTIVES[state.objectiveIdx];
  const objText = state.objectiveText || state.objectiveOverride || (obj ? obj.text : (state.finished ? 'Delivered. The harbour is yours to wander.' : ''));
  if (objText) {
    txt(ctx, '▸ ', 330, 29, '13px Georgia, serif', PAL.amber);
    txt(ctx, objText, 348, 29, '13.5px Georgia, serif', '#f0e3c2');
  }

  // Right cluster: moths, Journal, Map, mute.
  drawMothIcon(ctx, w - 316, 23, 13);
  txt(ctx, state.moths.length + ' / 12', w - 296, 29, 'bold 13px Georgia, serif', '#ffe9a8');

  const btn = (id, x, label) => {
    const hover = ui.openPanel === id;
    fillRR(ctx, x, 9, 76, 28, 7, hover ? PAL.amber : '#2a3a52', PAL.amberDeep);
    txt(ctx, label, x + 38, 28, 'bold 12.5px Georgia, serif', hover ? PAL.ink : PAL.cream, 'center');
    reg(ui, id, x, 9, 76, 28);
  };
  btn('journal', w - 258, 'Journal');
  btn('map', w - 174, 'Map');

  fillRR(ctx, w - 90, 9, 34, 28, 7, '#2a3a52', PAL.amberDeep);
  txt(ctx, '♪', w - 73, 29, 'bold 15px Georgia, serif', PAL.cream, 'center');
  if (isMuted()) { ctx.strokeStyle = '#e26d5a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(w - 84, 13); ctx.lineTo(w - 62, 33); ctx.stroke(); }
  reg(ui, 'mute', w - 90, 9, 34, 28);

  if (ui.toast) {
    txt(ctx, ui.toast.text || '', w / 2, 68, 'italic 13px Georgia, serif', '#ffe9a8', 'center');
  }
}
