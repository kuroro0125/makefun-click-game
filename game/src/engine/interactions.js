// interactions.js: builds the api object and dispatches verbs and combines.
import { COMBINES } from '../data/combines.js';
import { ITEMS } from '../data/items.js';
import { currentObjective, setObjectiveText } from './state.js';
import { primaryVerb } from './cursor.js';
import { save as saveGame } from './save.js';

const FALLBACKS = [
  'Nope. Not doing that.', 'That would flood the whole harbour, probably.',
  'Pippa shakes her head. The parcel comes first.', 'Better not. The tide is watching.',
  'Hmm. Lovely idea. Terrible timing.', 'The gulls disapprove. So does Pippa.',
];
const ITEM_FALLBACKS = [
  'Those two refuse to cooperate.', 'No. That combination smells like paperwork.',
  'Pippa tries it, shrugs, and puts both away.', 'Not with this tide, anyway.',
];

let audioCtx = null;
const TONES = { pickup: 660, page: 440, bell: 880, chime: 990, click: 520, unlock: 720, splash: 220, error: 160 };
export function playSfx(name) {
  try {
    if (typeof window === 'undefined') return;
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const f = TONES[name] || 440, t = audioCtx.currentTime;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = name === 'splash' || name === 'error' ? 'triangle' : 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + 0.24);
  } catch { /* audio is decorative */ }
}

export function createInteractions(deps) {
  const { state, dialogue, sceneManager, walker, view } = deps;
  let fbIdx = 0, itemFbIdx = 0;
  const fallback = () => FALLBACKS[fbIdx++ % FALLBACKS.length];
  const itemFallback = () => ITEM_FALLBACKS[itemFbIdx++ % ITEM_FALLBACKS.length];

  const api = {
    say(speaker, text) { dialogue.say(speaker, text); },
    sayAll(lines) { dialogue.sayAll(lines); },
    choice(list) { dialogue.choice(list); },
    give(id) { if (!state.inventory.includes(id)) { state.inventory.push(id); playSfx('pickup'); } saveGame(state); },
    drop(id) { state.inventory = state.inventory.filter(i => i !== id); if (state.selectedItem === id) state.selectedItem = null; },
    has(id) { return state.inventory.includes(id); },
    selectedItem() { return state.selectedItem ?? null; },
    selectItem(id) { state.selectedItem = id ?? null; },
    flag(name) { return state.flags[name]; },
    setFlag(name, v = true) { state.flags[name] = v; saveGame(state); },
    goto(sceneId) { walker.cancel(); sceneManager.goto(sceneId); },
    objective(text) { setObjectiveText(state, text); if (view) view.objective = currentObjective(state); },
    sfx(name) { playSfx(name); },
    collectMoth(id) {
      if (!state.moths.includes(id)) state.moths.push(id);
      if (typeof deps.onCollectMoth === 'function') deps.onCollectMoth(id, state);
      playSfx('chime'); saveGame(state);
    },
    // Pippa's moth-catch line, rotating by how many moths she already holds
    // (collectMoth runs first, so the count includes the one just caught;
    // the very first catch keeps the original line).
    mothLine() {
      const LINES = [
        'Got you, little moon.',
        'Another one for the journal.',
        'Soft wings, no sound. Got you.',
        'That\u2019s the harbour\u2019s little lantern, caught.',
        'One more moon, pocketed.',
      ];
      return LINES[Math.max(0, state.moths.length - 1) % LINES.length];
    },
    endGame() { state.finished = true; saveGame(state); if (typeof deps.onEndGame === 'function') deps.onEndGame(); },
  };

  function runVerb(hotspot, verb) {
    const fn = hotspot.verbs?.[verb];
    if (typeof fn === 'function') { fn(api); return true; }
    return false;
  }

  function dispatchHotspot(hotspot) {
    const sel = state.selectedItem;
    if (sel) {
      const fn = hotspot.verbs?.useItem?.[sel];
      state.selectedItem = null;
      if (typeof fn === 'function') { fn(api); return; }
      api.say('Pippa', fallback()); return;
    }
    const armed = view?.armedVerb;
    if (armed) {
      if (runVerb(hotspot, armed)) return;
      api.say('Pippa', fallback()); return;
    }
    const verb = primaryVerb(hotspot);
    if (verb && runVerb(hotspot, verb)) return;
    api.say(null, hotspot.label ? `Pippa looks at the ${hotspot.label.toLowerCase()}. Nothing stirs.` : fallback());
  }

  function handleHotspotClick(hotspot, scene) {
    if (!hotspot) return false;
    const stand = hotspot.stand || { x: hotspot.x + hotspot.w / 2, y: scene?.floorY };
    walker.walkTo(stand.x, scene, () => dispatchHotspot(hotspot), stand.y);
    if (!walker.isWalking()) dispatchHotspot(hotspot);
    return true;
  }

  function handleGroundClick(x, scene) { walker.walkTo(x, scene, null); }

  // Item-on-item combine, or select/deselect when an inventory item is clicked.
  function handleInventoryItemClick(itemId) {
    const sel = state.selectedItem;
    if (!sel) { state.selectedItem = itemId; playSfx('click'); return true; }
    if (sel === itemId) { state.selectedItem = null; return true; }
    const key = [sel, itemId].sort().join('+');
    const fn = COMBINES[key];
    state.selectedItem = null;
    if (typeof fn === 'function') { fn(api); return true; }
    api.say('Pippa', itemFallback()); return true;
  }

  return { api, dispatchHotspot, handleHotspotClick, handleGroundClick, handleInventoryItemClick, fallback };
}
export { ITEMS };
