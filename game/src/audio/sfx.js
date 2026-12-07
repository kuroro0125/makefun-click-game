// Tiny synthesized WebAudio sound effects: envelopes of oscillators and filtered noise, no samples.
let actx = null, master = null, muted = false;

function ac() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain(); master.gain.value = 0.5; master.connect(actx.destination);
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

export function setMuted(b) { muted = !!b; if (master) master.gain.value = muted ? 0 : 0.5; }
export function isMuted() { return muted; }

function tone(freq, dur, { type = 'sine', slideTo = null, vol = 0.2, delay = 0, attack = 0.008 } = {}) {
  const c = ac(); if (!c) return;
  const t0 = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
}

function noise(dur, { vol = 0.15, freq = 1200, q = 0.8, type = 'bandpass', delay = 0, slideTo = null } = {}) {
  const c = ac(); if (!c) return;
  const t0 = c.currentTime + delay;
  const len = Math.max(1, (dur * c.sampleRate) | 0);
  const buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
  if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(t0);
}

export function playSfx(name) {
  if (muted || !ac()) return;
  switch (name) {
    case 'pickup': tone(660, 0.12, { type: 'triangle', vol: 0.22 }); tone(990, 0.18, { type: 'triangle', vol: 0.2, delay: 0.07 }); break;
    case 'page': noise(0.14, { vol: 0.12, freq: 2400, q: 0.5 }); noise(0.1, { vol: 0.08, freq: 1500, delay: 0.05 }); break;
    case 'bell': tone(784, 1.6, { vol: 0.25 }); tone(1175, 1.1, { vol: 0.12 }); tone(1568, 0.7, { vol: 0.06 }); break;
    case 'chime': tone(1568, 0.5, { vol: 0.16 }); tone(2093, 0.7, { vol: 0.14, delay: 0.09 }); break;
    case 'click': tone(1250, 0.045, { type: 'square', vol: 0.07 }); break;
    case 'unlock': tone(520, 0.07, { type: 'square', vol: 0.1 }); tone(880, 0.22, { type: 'triangle', vol: 0.2, delay: 0.08 }); break;
    case 'splash': noise(0.5, { vol: 0.2, freq: 900, type: 'lowpass', slideTo: 220 }); tone(300, 0.3, { slideTo: 90, vol: 0.06 }); break;
    case 'error': tone(170, 0.22, { type: 'sawtooth', slideTo: 110, vol: 0.12 }); break;
    case 'step': noise(0.06, { vol: 0.1, freq: 500, type: 'lowpass' }); break;
    default: break;
  }
}
