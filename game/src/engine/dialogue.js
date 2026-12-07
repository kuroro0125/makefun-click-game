// dialogue.js: dialogue queue, typewriter progress and choice state.
const CPS = 55; // characters per second
export function createDialogue() {
  const queue = []; let cur = null, shown = 0, choices = null;
  function pull() {
    if (!cur && queue.length) { cur = queue.shift(); shown = 0; }
  }
  // Choices attached to a line become available once that line is fully
  // revealed and no further lines are queued ahead of them; choices set
  // with no current line are available immediately (the original gating).
  function choicesReady() {
    if (!choices || !choices.length) return false;
    if (!cur) return true;
    return shown >= cur.text.length && queue.length === 0;
  }
  const api = {
    say(speaker, text) { queue.push({ speaker: speaker ?? null, text: String(text ?? '') }); pull(); },
    sayAll(lines) { for (const [s, t] of lines || []) api.say(s, t); },
    // Reveal the current line in full without advancing to the next one
    // (screenshot seeding: the typewriter cannot finish under headless
    // virtual time). Any choices attached to this line then surface via
    // choicesReady(), exactly as when the line completes in normal play.
    showFull() { pull(); if (cur) shown = cur.text.length; },
    choice(list) { choices = (list || []).map(c => ({ label: c.label, run: c.run })); },
    update(dt) { pull(); if (cur && shown < cur.text.length) shown = Math.min(cur.text.length, shown + CPS * dt); },
    isActive() { return !!(cur || queue.length || choices); },
    hasChoices() { return choicesReady(); },
    isLineDone() { return !!cur && shown >= cur.text.length; },
    current() {
      pull();
      if (choices && !cur) return { speaker: null, text: '', displayText: '', done: true, choices };
      if (!cur) return null;
      return { speaker: cur.speaker, text: cur.text, displayText: cur.text.slice(0, Math.floor(shown)), done: shown >= cur.text.length, choices: choicesReady() ? choices : null };
    },
    // First click completes the line, second click moves on. Returns true if consumed.
    handleClick() {
      if (choices && !cur) return true; // choices are picked via UI buttons
      if (!cur) { pull(); return false; }
      if (shown < cur.text.length) { shown = cur.text.length; return true; }
      cur = null; pull(); return true;
    },
    pickChoice(i, runApi) {
      if (!choices || !choices[i]) return false;
      const c = choices[i]; choices = null;
      if (typeof c.run === 'function') c.run(runApi);
      return true;
    },
    getChoices() { return choicesReady() ? choices : null; },
    clear() { queue.length = 0; cur = null; choices = null; shown = 0; },
    get pending() { return queue.length + (cur ? 1 : 0); },
    // Flat read-only snapshot the UI draw functions consume via view.dialogue
    // (dialogue-box reads .active/.speaker/.text/.shown/.choices/.done).
    get active() { return !!(cur || queue.length || choices); },
    get speaker() { const c = api.current(); return c ? c.speaker : null; },
    get text() { const c = api.current(); return c ? c.text : ''; },
    get shown() { const c = api.current(); return c ? c.displayText.length : 0; },
    get done() { const c = api.current(); return c ? !!c.done : false; },
    get choices() {
      const ch = api.getChoices();
      return ch ? ch.map(c => ({ label: c.label, text: c.label, run: c.run })) : null;
    },
  };
  return api;
}
