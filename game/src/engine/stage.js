// stage.js: canvas context setup, fit-to-window scaling and pointer mapping.
import { clamp } from './text.js';
export const WIDTH = 1280, HEIGHT = 800;
export function createStage(canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    // Canvas backing store stays 1280x800; CSS handles letterbox scaling.
    if (canvas.width !== WIDTH) canvas.width = WIDTH;
    if (canvas.height !== HEIGHT) canvas.height = HEIGHT;
  }
  resize();
  window.addEventListener('resize', resize);
  function toGame(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const x = ((clientX - r.left) / Math.max(1, r.width)) * WIDTH;
    const y = ((clientY - r.top) / Math.max(1, r.height)) * HEIGHT;
    return { x: clamp(x, 0, WIDTH), y: clamp(y, 0, HEIGHT) };
  }
  function fromEvent(e) {
    const p = e.touches?.[0] || e.changedTouches?.[0] || e;
    return toGame(p.clientX, p.clientY);
  }
  return { canvas, ctx, resize, toGame, fromEvent, WIDTH, HEIGHT };
}
