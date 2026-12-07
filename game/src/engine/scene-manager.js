// scene-manager.js: current scene holder, fade transitions and title card.
export function createSceneManager(SCENES, state) {
  let current = SCENES[state.scene] || Object.values(SCENES)[0];
  let fade = 0, phase = 'in', pendingId = null, cardT = 0, entered = new Set();
  let apiRef = null;
  function enter(scene, first) {
    current = scene; state.scene = scene.id;
    cardT = 2.2;
    if (scene.onEnter && apiRef && (!entered.has(scene.id) || !first)) {
      // onEnter fires on every entry; content guards repeats with flags.
      try { scene.onEnter(apiRef); } catch (e) { console.error('onEnter', scene.id, e); }
    }
    entered.add(scene.id);
  }
  const mgr = {
    setApi(api) { apiRef = api; },
    get current() { return current; },
    get fading() { return phase !== 'idle' && phase !== 'in-done'; },
    isTransitioning() { return pendingId != null || phase === 'out'; },
    start() { if (current) enter(current, true); phase = 'in'; fade = 1; },
    goto(id) {
      if (!SCENES[id] || id === current?.id) { if (SCENES[id]) { /* same scene: no-op */ } return; }
      if (pendingId) return;
      pendingId = id; phase = 'out';
    },
    gotoImmediate(id) {
      if (!SCENES[id]) throw new Error('unknown scene ' + id);
      pendingId = null; phase = 'in'; fade = 0.6; enter(SCENES[id], false);
    },
    update(dt) {
      if (cardT > 0) cardT -= dt;
      if (phase === 'out') {
        fade = Math.min(1, fade + dt / 0.35);
        if (fade >= 1 && pendingId) { const id = pendingId; pendingId = null; enter(SCENES[id], false); phase = 'in'; }
      } else if (phase === 'in') {
        fade = Math.max(0, fade - dt / 0.35);
        if (fade <= 0) phase = 'idle';
      }
    },
    drawOverlay(ctx, hideCard = false) {
      if (fade > 0) { ctx.save(); ctx.fillStyle = `rgba(4,7,14,${fade})`; ctx.fillRect(0, 0, 1280, 800); ctx.restore(); }
      // Screenshot mode passes hideCard: the translucent scene-name plaque would
      // sit over painted art and collide with painted signs, so it is not drawn.
      if (cardT > 0 && current && fade < 0.4 && !hideCard) {
        const a = Math.min(1, cardT / 0.6, (2.2 - cardT) / 0.4 + 0.2);
        ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.font = '600 30px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const w = ctx.measureText(current.title || '').width + 56;
        ctx.fillStyle = 'rgba(8,13,26,0.72)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(640 - w / 2, 92, w, 52, 10); else ctx.rect(640 - w / 2, 92, w, 52);
        ctx.fill(); ctx.strokeStyle = 'rgba(198,164,90,0.7)'; ctx.stroke();
        ctx.fillStyle = '#f3e5c3'; ctx.fillText(current.title || '', 640, 119);
        ctx.restore();
      }
    },
  };
  return mgr;
}
