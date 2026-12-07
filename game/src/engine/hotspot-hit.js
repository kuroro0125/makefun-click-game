// hotspot-hit.js: point-in-rect hit testing and hover tracking over hotspots.
export function hitTest(scene, x, y) {
  if (!scene || !Array.isArray(scene.hotspots)) return null;
  for (let i = scene.hotspots.length - 1; i >= 0; i--) {
    const h = scene.hotspots[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
export function createHoverTracker() {
  let hovered = null;
  return {
    update(scene, x, y) { hovered = hitTest(scene, x, y); return hovered; },
    get() { return hovered; },
    get id() { return hovered ? hovered.id : null; },
    clear() { hovered = null; },
  };
}
