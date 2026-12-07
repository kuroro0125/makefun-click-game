// Moonmoth collection bookkeeping: totals, completion maths and journal hint helpers.
import { OBJECTIVES } from '../data/objectives.js';

export const MOTHS_TOTAL = 12;

export function mothCount(state) { return state.moths ? state.moths.length : 0; }

export function objectivesDone(state) {
  if (state.finished) return OBJECTIVES.length;
  return Math.max(0, Math.min(state.objectiveIdx || 0, OBJECTIVES.length));
}

// Completion: average of the objectives-done share and the moths-found share, 0-100.
export function completionPercent(state) {
  const objShare = OBJECTIVES.length ? objectivesDone(state) / OBJECTIVES.length : 0;
  const mothShare = Math.min(mothCount(state), MOTHS_TOTAL) / MOTHS_TOTAL;
  return Math.round(((objShare + mothShare) / 2) * 100);
}

export function mothHint(state) {
  const left = MOTHS_TOTAL - mothCount(state);
  if (left <= 0) return 'Every moonmoth in the harbour has been found. The journal glows faintly.';
  if (left === 1) return 'One last moonmoth still hides somewhere you have already walked.';
  return left + ' moonmoths still hide in lamplight, eaves and bell-ropes across the harbour.';
}
