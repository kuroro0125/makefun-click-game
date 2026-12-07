// walker.js: Pippa's position, facing, walk target and drawing.
import { clamp } from './text.js';
const SPEED = 260; // px per second
export function createWalker() {
  const w = {
    x: 640, y: 640, flip: false, frame: 0, dist: 0, targetX: null, targetY: null, pending: null,
    place(x, y) { w.x = x; if (y != null) w.y = y; w.targetX = null; w.targetY = null; w.pending = null; },
    walkTo(x, scene, onArrive, standY) {
      let tx = x, ty = scene ? scene.floorY : w.y;
      if (scene?.walkArea) tx = clamp(tx, scene.walkArea.minX, scene.walkArea.maxX);
      if (standY != null) ty = standY;
      w.targetX = tx; w.targetY = ty; w.pending = onArrive || null;
      if (tx < w.x) w.flip = true; else if (tx > w.x) w.flip = false;
    },
    isWalking() { return w.targetX != null; },
    cancel() { w.targetX = null; w.targetY = null; w.pending = null; },
    update(dt) {
      if (w.targetX == null) { w.frame = 0; return; }
      const dx = w.targetX - w.x, dy = (w.targetY ?? w.y) - w.y;
      const step = SPEED * dt, d = Math.abs(dx);
      if (d <= Math.max(2, step)) {
        w.x = w.targetX; w.y += dy * 0.5; // settle toward stand y
        const cb = w.pending; w.targetX = null; w.targetY = null; w.pending = null; w.frame = 0;
        if (cb) cb();
        return;
      }
      const move = Math.sign(dx) * step;
      w.x += move; w.dist += Math.abs(move);
      // Slight y drift toward the stand/floor y while walking.
      w.y += dy * Math.min(1, dt * 3);
      w.flip = dx < 0;
      w.frame = Math.floor(w.dist / 26) % 4;
    },
    draw(ctx, characters) {
      if (!characters?.drawPippa) return;
      const bob = w.isWalking() ? Math.abs(Math.sin(w.dist / 13)) * 3 : Math.sin(performance.now() / 600) * 1.2;
      characters.drawPippa(ctx, w.x, w.y - bob, { scale: 1, flip: w.flip, frame: w.isWalking() ? w.frame : 0 });
    },
  };
  return w;
}
