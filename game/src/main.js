// main.js: boot, wiring and the render loop for TIDEMAIL.
import { createStage } from './engine/stage.js';
import { createState, currentObjective, tickPlayTime } from './engine/state.js';
import { load as loadSave, save as saveGame, hasSave } from './engine/save.js';
import { createDialogue } from './engine/dialogue.js';
import { createSceneManager } from './engine/scene-manager.js';
import { createHoverTracker } from './engine/hotspot-hit.js';
import { createWalker } from './engine/walker.js';
import { createCursor } from './engine/cursor.js';
import { createInteractions, playSfx } from './engine/interactions.js';
import { createInput } from './engine/input.js';
import { SCENES, START_SCENE } from './data/scenes-index.js';
import { seedShot } from './meta/shots.js';
import * as characters from './art/characters.js';
import { createUIState, handleUiClick } from './ui/ui-state.js';
import { drawTopBar } from './ui/top-bar.js';
import { drawInventoryBar } from './ui/inventory-bar.js';
import { drawVerbBar } from './ui/verb-bar.js';
import { drawDialogueBox } from './ui/dialogue-box.js';
import { drawJournalPanel } from './ui/journal-panel.js';
import { drawMapOverlay } from './ui/map-overlay.js';
import { drawTitleScreen } from './ui/title-screen.js';
import { drawEndingScreen } from './ui/ending-screen.js';

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const canvas = document.getElementById('stage');
const stage = createStage(canvas);
const ctx = stage.ctx;

let state = createState();
if (params.get('continue') === '1') { const s = loadSave(); if (s) state = s; }
if (!SCENES[state.scene]) state.scene = START_SCENE;

const uiState = createUIState();
const dialogue = createDialogue();
const sceneManager = createSceneManager(SCENES, state);
const walker = createWalker();
const hover = createHoverTracker();
const cursor = createCursor();

const view = {
  // UI draw functions take this single view object and destructure
  // { ctx, w, h, state, ui, dialogue } from it — ctx/w/h/ui must live here.
  ctx, w: stage.WIDTH, h: stage.HEIGHT, ui: uiState,
  t: 0, state, uiState, dialogue, screen: shotName ? 'game' : 'title',
  hoverId: null, hoverHotspot: null, shot: !!shotName, mouse: { x: 640, y: 400, inside: false },
  armedVerb: null, showHotspots: !!shotName, objective: currentObjective(state),
  scene: sceneManager.current, hasSave: hasSave(), playSeconds: 0,
};

const interactions = createInteractions({
  state, dialogue, sceneManager, walker, view,
  onCollectMoth(id) { view.mothCollected = id; },
  onEndGame() { view.screen = 'ending'; },
});
const api = interactions.api;
sceneManager.setApi(api);
view.api = api; view.interactions = interactions;

// Shot seeding: pin Pippa, apply scripted state, queue dialogue.
// The seed is applied AFTER sceneManager.start(): start() enters the start
// scene and enter() writes state.scene back to that scene's id, which used
// to clobber the seeded scene before gotoImmediate(state.scene) ever ran.
const shot = shotName ? seedShot(shotName) : null;
function placeAtSpawn() {
  const sc = sceneManager.current; if (!sc) return;
  walker.place(sc.spawn?.x ?? 640, sc.spawn?.y ?? sc.floorY);
}
sceneManager.start();
if (shot) {
  if (shot.scene && SCENES[shot.scene]) sceneManager.gotoImmediate(shot.scene);
  Object.assign(state.flags, shot.flags || {});
  state.inventory = [...(shot.inventory || [])];
  if (shot.objective) api.objective(shot.objective);
  dialogue.clear();
  if (shot.dialogue) { dialogue.sayAll(shot.dialogue); dialogue.showFull(); }
  if (shot.openPanel) uiState.openPanel = shot.openPanel;
  view.scene = sceneManager.current;
}
placeAtSpawn();
const _origGoto = sceneManager.goto.bind(sceneManager);
// Re-place Pippa at spawn whenever the scene actually changes.
let lastSceneId = sceneManager.current?.id;
function syncScene() {
  const sc = sceneManager.current;
  view.scene = sc;
  if (sc && sc.id !== lastSceneId) { lastSceneId = sc.id; placeAtSpawn(); }
  view.objective = currentObjective(state); view.playSeconds = state.playSeconds;
}

// Ambience: a soft harbour pad started on the first pointer press.
let ambienceStarted = false;
function startAmbience() {
  if (ambienceStarted) return; ambienceStarted = true;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = new AC(); const g = ac.createGain(); g.gain.value = 0.015; g.connect(ac.destination);
    for (const f of [110, 165]) { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(g); o.start(); }
  } catch { /* decorative */ }
}

createInput({
  canvas, stage, view, uiState, dialogue, interactions, walker, hover, cursor, api,
  getScene: () => sceneManager.current, handleUiClick,
  onFirstPointer: startAmbience,
  onScreenClick(screen) {
    if (screen === 'title') { view.screen = 'game'; playSfx('bell'); }
  },
});
// Adapters the UI layer calls through the view object.
view.ui = uiState;
view.onInventoryItem = (id) => interactions.handleInventoryItemClick(id);
view.onChoice = (i) => dialogue.pickChoice(i, api);
view.pickChoice = (i) => dialogue.pickChoice(i, api);
view.selectItem = (id) => api.selectItem(id);
view.armVerb = (verb) => { view.armedVerb = verb; uiState.armedVerb = verb; };
view.combineItems = (a, b) => { state.selectedItem = a; interactions.handleInventoryItemClick(b); };
view.mapTravel = (id) => { uiState.openPanel = null; api.goto(id); };
view.toggleMute = () => { view.muted = !view.muted; };
view.titleAction = (action) => {
  if (action === 'title') { view.screen = 'title'; return; }
  if (action === 'continue') { const s = loadSave(); if (s) { Object.assign(state, s); sceneManager.gotoImmediate(state.scene); placeAtSpawn(); } }
  if (action === 'free') state.freeExplore = true;
  view.screen = 'game'; playSfx('bell');
};

function drawHoverGlow() {
  const hs = view.hoverHotspot;
  if (view.showHotspots) {
    if (view.shot) {
      // Screenshot mode: designed "inspect" highlight — translucent amber wash,
      // fine border and a small dark name chip at each hotspot's top-left corner.
      ctx.save();
      for (const h of sceneManager.current?.hotspots || []) {
        const isExit = typeof h.id === 'string' && h.id.startsWith('exit-');
        ctx.fillStyle = isExit ? 'rgba(255,190,80,0.07)' : 'rgba(255,190,80,0.10)';
        ctx.fillRect(h.x, h.y, h.w, h.h);
        if (!isExit) {
          ctx.strokeStyle = 'rgba(255,190,80,0.9)'; ctx.lineWidth = 1.5;
          ctx.strokeRect(h.x, h.y, h.w, h.h);
        }
        const label = h.label || h.id;
        ctx.font = '10px Georgia, serif';
        const chipW = ctx.measureText(label).width + 10;
        ctx.fillStyle = 'rgba(20,14,8,0.88)';
        ctx.fillRect(h.x, h.y, chipW, 15);
        ctx.fillStyle = '#fff3cf'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(label, h.x + 5, h.y + 8);
        if (isExit) {
          ctx.font = 'bold 20px Georgia, serif';
          ctx.fillStyle = '#fff6e0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('»', h.x + h.w / 2, h.y + h.h - 12);
        }
      }
      ctx.restore();
    } else {
      ctx.save(); ctx.strokeStyle = 'rgba(255,210,90,0.85)'; ctx.lineWidth = 2;
      for (const h of sceneManager.current?.hotspots || []) ctx.strokeRect(h.x, h.y, h.w, h.h);
      ctx.restore();
    }
  } else if (hs && !dialogue.isActive()) {
    ctx.save(); ctx.strokeStyle = 'rgba(198,164,90,0.75)'; ctx.lineWidth = 2;
    ctx.fillStyle = 'rgba(198,164,90,0.10)'; ctx.fillRect(hs.x, hs.y, hs.w, hs.h); ctx.strokeRect(hs.x, hs.y, hs.w, hs.h); ctx.restore();
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; view.t = now / 1000;
  if (view.screen === 'game') {
    tickPlayTime(state, dt);
    if (!view.shot && !sceneManager.isTransitioning()) walker.update(dt);
    dialogue.update(dt); sceneManager.update(dt); syncScene();
  }
  ctx.clearRect(0, 0, 1280, 800);
  const sc = sceneManager.current;
  if (view.screen === 'title') { if (sc) sc.paint(ctx, view); drawTitleScreen(view); }
  else if (view.screen === 'ending') { if (sc) sc.paint(ctx, view); drawEndingScreen(view); }
  else {
    if (sc) sc.paint(ctx, view);
    walker.draw(ctx, characters);
    drawHoverGlow();
    sceneManager.drawOverlay(ctx, view.shot);
    drawTopBar(view); drawInventoryBar(view); drawVerbBar(view); drawDialogueBox(view);
    if (uiState.openPanel === 'journal') drawJournalPanel(view);
    if (uiState.openPanel === 'map') drawMapOverlay(view);
  }
  cursor.draw(ctx, view);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.addEventListener('beforeunload', () => { if (!state.finished) saveGame(state); });

// Self-test hook (?selftest=1): expose internals and walk every scene.
if (params.get('selftest') === '1') {
  view.screen = 'game';
  window.__tidemail = { state, api, SCENES };
  (async () => {
    const errors = [];
    for (const id of Object.keys(SCENES)) {
      try { sceneManager.gotoImmediate(id); placeAtSpawn(); const sc = SCENES[id]; sc.paint(ctx, view); }
      catch (e) { errors.push(id + ': ' + e.message); console.error('selftest', id, e); }
    }
    try { sceneManager.gotoImmediate(START_SCENE); placeAtSpawn(); } catch (e) { errors.push(String(e)); }
    document.title = errors.length ? 'SELFTEST FAIL: ' + errors.join(' | ') : 'SELFTEST OK ' + Object.keys(SCENES).length + ' scenes';
    console.log('[tidemail selftest]', document.title);
  })();
}
