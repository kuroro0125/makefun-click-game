// input.js: pointer and keyboard routing — UI, dialogue, hotspots, ground.
export const VERBS = ['look', 'use', 'take', 'talk'];
export function createInput(deps) {
  const { canvas, stage, view, uiState, dialogue, interactions, walker, hover, getScene, api } = deps;
  const keys = { highlight: false };
  function syncView() {
    view.showHotspots = keys.highlight;
    view.armedVerb = uiState.armedVerb ?? view.armedVerb ?? null;
  }
  function onMove(e) {
    const p = stage.fromEvent(e); view.mouse.x = p.x; view.mouse.y = p.y; view.mouse.inside = true;
    deps.cursor.move(p.x, p.y);
    const scene = getScene();
    view.hoverHotspot = (view.screen === 'game' && scene) ? hover.update(scene, p.x, p.y) : null;
    view.hoverId = view.hoverHotspot?.id ?? null;
  }
  function onDown(e) {
    if (typeof deps.onFirstPointer === 'function') deps.onFirstPointer();
    const p = stage.fromEvent(e); view.mouse.x = p.x; view.mouse.y = p.y;
    // Title / ending screens: UI consumes, otherwise any click starts/continues.
    if (view.screen !== 'game') {
      if (deps.handleUiClick && deps.handleUiClick(p.x, p.y, view)) return;
      if (typeof deps.onScreenClick === 'function') deps.onScreenClick(view.screen);
      return;
    }
    if (uiState.openPanel) {
      if (deps.handleUiClick && deps.handleUiClick(p.x, p.y, view)) return;
      uiState.openPanel = null; return;
    }
    if (deps.handleUiClick && deps.handleUiClick(p.x, p.y, view)) { syncView(); return; }
    if (view.shot) return; // screenshot mode: no walker input
    if (dialogue.isActive()) {
      const ch = dialogue.getChoices();
      if (!ch) dialogue.handleClick();
      return;
    }
    const scene = getScene(); if (!scene) return;
    const hs = hover.update(scene, p.x, p.y);
    view.hoverHotspot = hs; view.hoverId = hs?.id ?? null;
    if (hs) interactions.handleHotspotClick(hs, scene);
    else interactions.handleGroundClick(p.x, scene);
  }
  function onKey(down) {
    return (e) => {
      const k = e.key;
      if (k === 'Escape' && down) { uiState.openPanel = null; view.state.selectedItem = null; view.armedVerb = null; if (uiState) uiState.armedVerb = null; }
      if (k === 'Tab') { keys.highlight = down; if (down) e.preventDefault(); syncView(); }
      if ((k === 'h' || k === 'H') && e.type === 'keydown') keys.highlight = !keys.highlight, syncView();
      if (!down) return;
      if (k === 'm' || k === 'M') uiState.openPanel = uiState.openPanel === 'map' ? null : 'map';
      if (k === 'j' || k === 'J') uiState.openPanel = uiState.openPanel === 'journal' ? null : 'journal';
      const n = parseInt(k, 10);
      if (n >= 1 && n <= 4) { view.armedVerb = VERBS[n - 1]; if (uiState) uiState.armedVerb = view.armedVerb; }
    };
  }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerleave', () => { view.mouse.inside = false; deps.cursor.leave(); hover.clear(); view.hoverHotspot = null; view.hoverId = null; });
  window.addEventListener('keydown', onKey(true));
  window.addEventListener('keyup', onKey(false));
  return { keys, syncView };
}
