// UI state, shared drawing helpers, button registry and click routing for the TIDEMAIL HUD.
import { OBJECTIVES } from '../data/objectives.js';

export const PAL = {
  ink: '#2b2018', parchment: '#f3e5c8', parchmentDim: '#e6d3ab', wood: '#6b4a2f',
  woodDark: '#4a3120', amber: '#ffb43a', amberDeep: '#e08b1d', teal: '#2e8f86',
  night: '#101c2c', cream: '#fff6e0', dim: '#8a7a63', good: '#7fb069',
};

export function createUIState() {
  return { openPanel: null, toast: null, hintUsedFor: -1, buttons: [] };
}

// Draw functions call reg() as they paint; handleUiClick hit-tests last frame's registry.
export function reg(ui, id, x, y, w, h) { ui.buttons.push({ id, x, y, w, h }); }

export function rr(ctx, x, y, w, h, r) {
  const q = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + q, y);
  ctx.arcTo(x + w, y, x + w, y + h, q); ctx.arcTo(x + w, y + h, x, y + h, q);
  ctx.arcTo(x, y + h, x, y, q); ctx.arcTo(x, y, x + w, y, q);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, fill, stroke) {
  rr(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
}

export function txt(ctx, s, x, y, font, color, align = 'left', baseline = 'alphabetic') {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = baseline;
  ctx.fillText(s, x, y);
}

export function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/), lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// Little crescent moonmoth: two pale wings, amber body, curled antennae.
export function drawMothIcon(ctx, x, y, s, glow = '#ffe9a8') {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = glow;
  for (const m of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(m * s * 0.42, -s * 0.12, s * 0.46, s * 0.3, m * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(m * s * 0.34, s * 0.3, s * 0.34, s * 0.22, m * -0.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = PAL.amberDeep; ctx.lineWidth = Math.max(1, s * 0.14);
  ctx.beginPath(); ctx.moveTo(0, -s * 0.4); ctx.lineTo(0, s * 0.5); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
  for (const m of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -s * 0.4); ctx.quadraticCurveTo(m * s * 0.3, -s * 0.75, m * s * 0.5, -s * 0.6); ctx.stroke(); }
  ctx.restore();
}

function dispatch(id, view) {
  const { ui, state } = view;
  if (id === 'noop') return;
  if (id === 'journal') { ui.openPanel = ui.openPanel === 'journal' ? null : 'journal'; return; }
  if (id === 'map') { ui.openPanel = ui.openPanel === 'map' ? null : 'map'; return; }
  if (id === 'close-panel') { ui.openPanel = null; return; }
  if (id === 'mute') { if (view.toggleMute) view.toggleMute(); return; }
  if (id.startsWith('verb:')) { if (view.armVerb) view.armVerb(id.slice(5)); return; }
  if (id.startsWith('choice:')) { if (view.pickChoice) view.pickChoice(parseInt(id.slice(7), 10)); return; }
  if (id.startsWith('title:')) { if (view.titleAction) view.titleAction(id.slice(6)); return; }
  if (id === 'ending-free') { if (view.titleAction) view.titleAction('free'); return; }
  if (id === 'ending-title') { if (view.titleAction) view.titleAction('title'); return; }
  if (id.startsWith('slot:')) {
    const item = state.inventory[parseInt(id.slice(5), 10)];
    if (!item) return;
    if (!state.selectedItem) { if (view.selectItem) view.selectItem(item); }
    else if (state.selectedItem === item) { if (view.selectItem) view.selectItem(null); }
    else if (view.combineItems) view.combineItems(state.selectedItem, item);
    return;
  }
  if (id === 'hint') {
    const obj = OBJECTIVES[state.objectiveIdx];
    const used = state.flags['hintsUsed'] || 0;
    if (obj && obj.hint && ui.hintUsedFor !== state.objectiveIdx && state.moths.length > used) {
      state.flags['hintsUsed'] = used + 1;
      ui.hintUsedFor = state.objectiveIdx;
    }
    return;
  }
  if (id.startsWith('mapnode:')) { if (view.mapTravel) view.mapTravel(id.slice(8)); return; }
}

// Called by main.js on every pointerdown, before engine input. True = UI consumed it.
export function handleUiClick(x, y, view) {
  const ui = view.ui;
  if (!ui || !ui.buttons) return false;
  for (let i = ui.buttons.length - 1; i >= 0; i--) {
    const b = ui.buttons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { dispatch(b.id, view); return true; }
  }
  return false;
}
