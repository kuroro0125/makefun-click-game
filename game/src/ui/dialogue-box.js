// Dialogue box: parchment strip with a coloured speaker tag, typewriter text and choice rows.
import { PAL, reg, fillRR, txt, wrapText } from './ui-state.js';

export const SPEAKER_COLORS = {
  Pippa: '#e08b1d', Bram: '#2e8f86', Odile: '#8b6cc9', Mako: '#e2725b', Sef: '#7fb069',
};

export function drawDialogueBox(view) {
  const { ctx, w, h, dialogue, ui } = view;
  if (!dialogue || !dialogue.active) return;
  const choices = dialogue.choices || null;
  const boxH = (view.shot ? 80 : 150) + (choices ? choices.length * 30 : 0);
  const x = 24, y = h - boxH - (view.shot ? 98 : 14);
  const speaker = dialogue.speaker || '';
  const isNarration = !speaker || speaker === 'Narration';
  const full = dialogue.text || '';
  let bw = w - 48;
  if (view.shot && !choices) {
    ctx.font = isNarration ? 'italic 16.5px Georgia, serif' : '16.5px Georgia, serif';
    bw = Math.max(520, Math.min(w - 48, ctx.measureText(full).width + 120));
  }

  ctx.fillStyle = 'rgba(8,12,20,0.35)'; ctx.fillRect(0, y - 6, w, boxH + 20);
  fillRR(ctx, x, y, bw, boxH, 12, PAL.parchment, PAL.wood);
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.wood; ctx.stroke();
  if (!isNarration) {
    const color = SPEAKER_COLORS[speaker] || '#5a6b80';
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(speaker.toUpperCase()).width + 26;
    fillRR(ctx, x + 18, y - 13, tw, 26, 8, color, '#fff6e0');
    txt(ctx, speaker.toUpperCase(), x + 18 + tw / 2, y + 4, 'bold 13px Georgia, serif', '#fff6e0', 'center');
  }

  const shownText = full.slice(0, dialogue.shown == null ? full.length : dialogue.shown);
  ctx.font = isNarration ? 'italic 16.5px Georgia, serif' : '16.5px Georgia, serif';
  ctx.fillStyle = isNarration ? '#5a5148' : PAL.ink;
  const lines = wrapText(ctx, shownText, bw - 64).slice(0, 4);
  const textY = view.shot ? 44 : 48;
  lines.forEach((ln, i) => { ctx.textAlign = 'left'; ctx.fillText(ln, x + 30, y + textY + i * 24); });

  if (choices) {
    choices.forEach((c, i) => {
      const cy = y + boxH - (choices.length - i) * 30 - 4;
      fillRR(ctx, x + 22, cy, bw - 44, 26, 7, '#e9d6a8', PAL.amberDeep);
      txt(ctx, '▸ ' + (typeof c === 'string' ? c : c.text), x + 36, cy + 18, '14px Georgia, serif', PAL.ink);
      reg(ui, 'choice:' + i, x + 22, cy, bw - 44, 26);
    });
  } else if (dialogue.done) {
    const blink = Math.floor(view.t * 2) % 2 === 0;
    if (blink) txt(ctx, '▼', x + bw - 34, y + boxH - 16, '14px Georgia, serif', PAL.amberDeep, 'center');
  }
}
