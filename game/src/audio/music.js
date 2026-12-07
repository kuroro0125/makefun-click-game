// Looped ambience: a slow music-box arpeggio over very quiet filtered rain noise, rare distant bell.
import { isMuted } from './sfx.js';

let actx = null, timer = null, rainSrc = null, step = 0, started = false;

// A-minor music-box line (MIDI notes), one note per beat, rests as 0.
const LINE = [69, 0, 72, 76, 0, 81, 76, 72, 67, 0, 71, 74, 0, 79, 74, 71,
              65, 0, 69, 72, 0, 77, 72, 69, 64, 0, 67, 71, 0, 76, 0, 0];
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

function note(freq, vol, dur) {
  const t0 = actx.currentTime;
  for (const [type, v] of [['sine', vol], ['triangle', vol * 0.35]]) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(v, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
}

function startRain() {
  const len = 2 * actx.sampleRate;
  const buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3; }
  rainSrc = actx.createBufferSource(); rainSrc.buffer = buf; rainSrc.loop = true;
  const f = actx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
  const g = actx.createGain(); g.gain.value = 0.05;
  rainSrc.connect(f); f.connect(g); g.connect(actx.destination); rainSrc.start();
}

export function startAmbience() {
  if (started) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  actx = new AC(); started = true;
  startRain();
  timer = setInterval(() => {
    if (actx.state === 'suspended') actx.resume();
    if (isMuted()) { step++; return; }
    const m = LINE[step % LINE.length];
    if (m) note(midi(m), 0.055, 2.4);
    if (step % 64 === 32) note(midi(52), 0.03, 4); // distant harbour bell, low E
    step++;
  }, 430);
}

export function stopAmbience() {
  if (timer) clearInterval(timer);
  timer = null;
  if (rainSrc) { try { rainSrc.stop(); } catch (e) { /* already stopped */ } rainSrc = null; }
  if (actx) actx.close();
  actx = null; started = false; step = 0;
}
