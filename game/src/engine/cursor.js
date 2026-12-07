// cursor.js: custom brass-arrow cursor with a label pill for hover and verbs.
import { drawPill } from './text.js';
import { ITEMS } from '../data/items.js';
const VERB_LABEL = { look: 'Look at', use: 'Use', take: 'Take', talk: 'Talk to' };
export function cursorLabel({ hotspot, armedVerb, selectedItem }) {
  if (!hotspot) return selectedItem ? `Use ${ITEMS[selectedItem]?.name || selectedItem} on…` : '';
  if (selectedItem) return `Use ${ITEMS[selectedItem]?.name || selectedItem} on ${hotspot.label}`;
  const verb = armedVerb || primaryVerb(hotspot);
  if (!verb) return hotspot.label;
  return `${VERB_LABEL[verb] || verb} ${hotspot.label}`;
}
export function primaryVerb(hotspot) {
  const v = hotspot?.verbs || {};
  for (const k of ['use', 'take', 'talk', 'look']) if (typeof v[k] === 'function') return k;
  return null;
}
export function createCursor() {
  const pos = { x: 640, y: 400, inside: false };
  return {
    pos,
    move(x, y) { pos.x = x; pos.y = y; pos.inside = true; },
    leave() { pos.inside = false; },
    draw(ctx, view) {
      if (!pos.inside || view.screen !== 'game') return;
      const { x, y } = pos;
      ctx.save();
      // Brass arrow.
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 16, y + 10); ctx.lineTo(x + 7, y + 12); ctx.lineTo(x + 10, y + 21); ctx.closePath();
      ctx.fillStyle = '#c6a45a'; ctx.fill(); ctx.strokeStyle = '#3a2c10'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
      const label = cursorLabel({ hotspot: view.hoverHotspot || null, armedVerb: view.armedVerb, selectedItem: view.state?.selectedItem });
      if (label) drawPill(ctx, x + 20, y + 14, label, { font: '13px Georgia, serif', height: 22, padX: 8 });
    },
  };
}
