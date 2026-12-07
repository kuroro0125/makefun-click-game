// Harbour map overlay: stylised two-shore chart with scene nodes, routes and travel in free explore.
import { PAL, reg, fillRR, txt } from './ui-state.js';
import { OBJECTIVES } from '../data/objectives.js';

// Story progress only: completed objectives / total objectives (moonmoths are
// tracked separately and do not dilute this figure).
export function storyPercent(state) {
  const done = state.finished ? OBJECTIVES.length : Math.max(0, Math.min(state.objectiveIdx || 0, OBJECTIVES.length));
  return OBJECTIVES.length ? Math.round((done / OBJECTIVES.length) * 100) : 0;
}

// Fixed chart positions (1280x800 canvas space): town cluster west, far shore east.
export const MAP_LAYOUT = {
  'clock-shop': [218, 372], 'workbench': [368, 316], 'post-office': [286, 462],
  'harbor-square': [428, 528], 'fish-market': [292, 596], 'dock': [478, 622],
  'ferry-crossing': [636, 470], 'far-shore': [788, 396], 'warehouse': [906, 462],
  'rigging-loft': [1016, 372], 'tide-gate': [838, 540], 'lighthouse-stairs': [1052, 262],
  'lamp-room': [1124, 178], 'bell-loft': [1158, 108], 'ending-dawn': [428, 528],
};

export const SCENE_NAMES = {
  'post-office': 'Post Office', 'harbor-square': 'Harbour Square', 'fish-market': 'Fish Market',
  'dock': 'The Dock', 'clock-shop': "Odile's Clock Shop", 'workbench': 'Workbench',
  'ferry-crossing': 'Ferry Crossing', 'far-shore': 'Far Shore', 'warehouse': 'Warehouse',
  'rigging-loft': 'Rigging Loft', 'tide-gate': 'Tide Gate', 'lighthouse-stairs': 'Lighthouse Stairs',
  'lamp-room': 'Lamp Room', 'bell-loft': 'Bell Loft', 'ending-dawn': 'Dawn',
};

const ROUTES = [
  ['post-office', 'harbor-square'], ['harbor-square', 'fish-market'], ['harbor-square', 'dock'],
  ['post-office', 'clock-shop'], ['clock-shop', 'workbench'], ['workbench', 'harbor-square'],
  ['dock', 'ferry-crossing'], ['ferry-crossing', 'far-shore'], ['far-shore', 'warehouse'],
  ['far-shore', 'rigging-loft'], ['far-shore', 'tide-gate'], ['warehouse', 'lighthouse-stairs'],
  ['rigging-loft', 'lighthouse-stairs'], ['lighthouse-stairs', 'lamp-room'], ['lamp-room', 'bell-loft'],
];

function visitedSet(state) {
  const ids = Object.keys(MAP_LAYOUT);
  const any = ids.some((id) => state.flags['visited_' + id]);
  const set = new Set();
  for (const id of ids) {
    if (state.flags['visited_' + id] || (!any && (id === state.scene || id === 'post-office'))) set.add(id);
  }
  if (state.scene) set.add(state.scene);
  return set;
}

export function drawMapOverlay(view) {
  const { ctx, w, h, state, ui } = view;
  if (ui.openPanel !== 'map') return;
  reg(ui, 'close-panel', 0, 0, w, h); // click the dim surround to close

  ctx.fillStyle = 'rgba(6,10,18,0.78)'; ctx.fillRect(0, 0, w, h);
  const x = 56, y = 52, pw = w - 112, ph = h - 104;
  reg(ui, 'noop', x, y, pw, ph);
  fillRR(ctx, x, y, pw, ph, 16, '#e9d6a8', PAL.wood);
  ctx.lineWidth = 3; ctx.strokeStyle = PAL.wood; ctx.stroke();

  // Water: a diagonal channel between the two shores.
  ctx.save(); rr2(ctx, x, y, pw, ph, 16); ctx.clip();
  ctx.fillStyle = '#7fa8b8';
  ctx.beginPath();
  ctx.moveTo(x + 520, y + ph); ctx.lineTo(x + 700, y); ctx.lineTo(x + 880, y); ctx.lineTo(x + 700, y + ph);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,224,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const wy = y + 70 + i * 82;
    ctx.beginPath(); ctx.moveTo(x + 590 + (i % 3) * 30, wy); ctx.quadraticCurveTo(x + 660 + (i % 3) * 30, wy - 10, x + 730 + (i % 3) * 30, wy); ctx.stroke();
  }
  // Shore shading.
  ctx.fillStyle = 'rgba(127,176,105,0.18)'; ctx.fillRect(x, y, 560, ph);
  ctx.fillStyle = 'rgba(224,139,29,0.10)'; ctx.fillRect(x + 820, y, pw - 820, ph);
  ctx.restore();

  txt(ctx, 'THE HARBOUR, BY LAMPLIGHT', x + 30, y + 38, 'bold 19px Georgia, serif', PAL.ink);
  txt(ctx, state.freeExplore ? 'Free explore: click a lit place to travel there.' : 'Tap a harbour you have visited to walk there.', x + 30, y + 60, 'italic 12px Georgia, serif', '#6b5636');

  fillRR(ctx, x + pw - 42, y + 14, 28, 28, 7, '#c9533f', '#8c3524');
  txt(ctx, '✕', x + pw - 28, y + 33, 'bold 13px Georgia, serif', '#fff6e0', 'center');
  reg(ui, 'close-panel', x + pw - 42, y + 14, 28, 28);

  const visited = visitedSet(state);
  ctx.strokeStyle = 'rgba(107,74,47,0.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  for (const [a, b] of ROUTES) {
    const pa = MAP_LAYOUT[a], pb = MAP_LAYOUT[b];
    ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
  }
  ctx.setLineDash([]);

  for (const id of Object.keys(MAP_LAYOUT)) {
    if (id === 'ending-dawn') continue;
    const [nx, ny] = MAP_LAYOUT[id];
    const lit = visited.has(id), current = state.scene === id;
    if (current) {
      ctx.strokeStyle = PAL.amberDeep; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(nx, ny, 15 + Math.sin(view.t * 3) * 2, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(nx, ny, 10, 0, Math.PI * 2);
    ctx.fillStyle = lit ? PAL.amber : '#a2936f'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = lit ? '#8a5f22' : '#7a6c4e'; ctx.stroke();
    ctx.beginPath(); ctx.arc(nx, ny, 3.5, 0, Math.PI * 2); ctx.fillStyle = lit ? '#fff3cf' : '#c9b98d'; ctx.fill();
    txt(ctx, SCENE_NAMES[id], nx, ny + 26, (current ? 'bold ' : '') + '11px Georgia, serif', lit ? PAL.ink : '#8a7a5c', 'center');
    // Travel: any visited (lit) node is walkable, in the story as well as free explore.
    if (lit && !current) reg(ui, 'mapnode:' + id, nx - 16, ny - 16, 32, 32);
  }

  // Dawn sun marker sharing the harbour-square node.
  if (state.finished) {
    const [sx, sy] = MAP_LAYOUT['ending-dawn'];
    ctx.strokeStyle = PAL.amberDeep; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(sx + 20 + Math.cos(a) * 6, sy - 22 + Math.sin(a) * 6); ctx.lineTo(sx + 20 + Math.cos(a) * 10, sy - 22 + Math.sin(a) * 10); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(sx + 20, sy - 22, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#ffd76a'; ctx.fill();
    txt(ctx, 'Dawn', sx + 20, sy - 36, 'italic 10.5px Georgia, serif', '#8a5f22', 'center');
  }

  // Legend + completion.
  const ly = y + ph - 34;
  ctx.beginPath(); ctx.arc(x + 36, ly, 7, 0, Math.PI * 2); ctx.fillStyle = PAL.amber; ctx.fill(); ctx.strokeStyle = '#8a5f22'; ctx.stroke();
  txt(ctx, 'visited', x + 50, ly + 4, '11.5px Georgia, serif', PAL.ink);
  ctx.beginPath(); ctx.arc(x + 116, ly, 7, 0, Math.PI * 2); ctx.fillStyle = '#a2936f'; ctx.fill(); ctx.strokeStyle = '#7a6c4e'; ctx.stroke();
  txt(ctx, 'not yet', x + 130, ly + 4, '11.5px Georgia, serif', PAL.ink);
  txt(ctx, 'ringed = you are here', x + 196, ly + 4, 'italic 11.5px Georgia, serif', '#6b5636');
  txt(ctx, 'Delivery complete: ' + storyPercent(state) + '%', x + pw - 30, ly + 5, 'bold 14px Georgia, serif', PAL.amberDeep, 'right');
}

function rr2(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
