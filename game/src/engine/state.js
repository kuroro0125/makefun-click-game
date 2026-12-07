// state.js: owns the game state shape and objective helpers.
import { OBJECTIVES } from '../data/objectives.js';
export { OBJECTIVES };
export function createState() {
  return {
    scene: 'post-office', inventory: [], flags: {}, moths: [], objectiveIdx: 0,
    finished: false, startedAt: Date.now(), playSeconds: 0, selectedItem: null,
    freeExplore: false, objectiveOverride: null,
  };
}
export function currentObjective(state) {
  if (state.objectiveOverride) return state.objectiveOverride;
  const o = OBJECTIVES[state.objectiveIdx];
  return o ? o.text : '';
}
export function currentHint(state) {
  const o = OBJECTIVES[state.objectiveIdx];
  return o ? (o.hint || '') : '';
}
export function setObjectiveText(state, text) { state.objectiveOverride = text || null; }
export function advanceObjective(state, idx) {
  if (typeof idx === 'number') state.objectiveIdx = idx;
  else if (state.objectiveIdx < OBJECTIVES.length - 1) state.objectiveIdx++;
  state.objectiveOverride = null;
}
export function tickPlayTime(state, dt) {
  if (!state.finished) state.playSeconds += dt;
}
