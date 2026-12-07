// Verb bar: Look / Take / Use / Talk chips plus the selected-item readout, left of the satchel.
import { ITEMS } from '../data/items.js';
import { PAL, reg, fillRR, txt } from './ui-state.js';

export const VERBS = ['Look', 'Take', 'Use', 'Talk'];
const GLYPH = { Look: '◎', Take: '✋', Use: '⚙', Talk: '❝' };

export function drawVerbBar(view) {
  const { ctx, h, state, ui } = view;
  if (!view.shot && view.dialogue && view.dialogue.active) return;
  const y = h - 84;
  const armed = view.armedVerb || 'Look';

  fillRR(ctx, 8, y, 296, 78, 10, 'rgba(16,24,38,0.88)', PAL.woodDark);
  VERBS.forEach((v, i) => {
    const x = 16 + i * 72;
    const on = armed === v;
    fillRR(ctx, x, y + 8, 66, 30, 8, on ? PAL.amber : '#2a3a52', on ? '#fff0c0' : PAL.amberDeep);
    txt(ctx, GLYPH[v] + ' ' + v, x + 33, y + 28, 'bold 12px Georgia, serif', on ? PAL.ink : PAL.cream, 'center');
    reg(ui, 'verb:' + v, x, y + 8, 66, 30);
  });

  const sel = state.selectedItem && ITEMS[state.selectedItem];
  txt(ctx, sel ? 'With: ' + sel.name : 'With: bare paws', 18, y + 56, '12px Georgia, serif', sel ? '#ffe9a8' : '#9db2c8');
  txt(ctx, 'Click a hotspot to ' + armed.toLowerCase() + ' it.', 158, y + 56, 'italic 10.5px Georgia, serif', '#8fa5bd');
}
