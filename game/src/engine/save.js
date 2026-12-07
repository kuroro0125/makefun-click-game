// save.js: localStorage save/load/clear for the game state.
const KEY = 'tidemail-save-v1';
export function save(state) {
  try {
    const data = {
      scene: state.scene, inventory: [...state.inventory], flags: { ...state.flags },
      moths: [...state.moths], objectiveIdx: state.objectiveIdx, finished: !!state.finished,
      startedAt: state.startedAt, playSeconds: state.playSeconds,
      selectedItem: state.selectedItem ?? null, freeExplore: !!state.freeExplore,
      objectiveOverride: state.objectiveOverride ?? null,
    };
    localStorage.setItem(KEY, JSON.stringify(data)); return true;
  } catch { return false; }
}
export function load() {
  try {
    const raw = localStorage.getItem(KEY); if (!raw) return null;
    const d = JSON.parse(raw); if (!d || typeof d !== 'object') return null;
    return {
      scene: d.scene || 'post-office', inventory: Array.isArray(d.inventory) ? d.inventory : [],
      flags: d.flags && typeof d.flags === 'object' ? d.flags : {},
      moths: Array.isArray(d.moths) ? d.moths : [], objectiveIdx: d.objectiveIdx | 0,
      finished: !!d.finished, startedAt: d.startedAt || Date.now(),
      playSeconds: +d.playSeconds || 0, selectedItem: d.selectedItem ?? null,
      freeExplore: !!d.freeExplore, objectiveOverride: d.objectiveOverride ?? null,
    };
  } catch { return null; }
}
export function clear() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
export function hasSave() { try { return !!localStorage.getItem(KEY); } catch { return false; } }
