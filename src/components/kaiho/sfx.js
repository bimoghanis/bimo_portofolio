/* Sound effects for 解放, synthesised with the Web Audio API (no recorded or borrowed audio).
   Nothing plays until the visitor turns sound on, which also creates the AudioContext inside that click. */

let ctx = null;

export function enableAudio() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") ctx.resume();
  return true;
}

function tone(freq, duration, { type = "square", gain = 0.05, slideTo, delay = 0 } = {}) {
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noise(duration, { gain = 0.15, from = 1200, to = 6000, q = 1.2, delay = 0 } = {}) {
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const buffer = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * duration)), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = q;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + duration);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start(start);
  source.stop(start + duration);
}

export const sfx = {
  /* Moving the cursor between options */
  select: () => tone(920, 0.045, { type: "square", gain: 0.025 }),
  /* Opening a screen: a short blade swish over a low hit */
  confirm: () => {
    noise(0.28, { gain: 0.12, from: 1800, to: 7500 });
    tone(130, 0.2, { type: "sine", gain: 0.18, slideTo: 60 });
  },
  back: () => tone(560, 0.08, { type: "triangle", gain: 0.05, slideTo: 300 }),
  start: () => {
    tone(330, 0.12, { type: "triangle", gain: 0.06 });
    tone(660, 0.22, { type: "triangle", gain: 0.06, delay: 0.1 });
    noise(0.5, { gain: 0.1, from: 600, to: 6000, delay: 0.05 });
  },
  unlock: () => {
    tone(784, 0.12, { type: "triangle", gain: 0.06 });
    tone(1175, 0.22, { type: "triangle", gain: 0.06, delay: 0.11 });
  },
  charge: () => tone(180, 0.9, { type: "sawtooth", gain: 0.035, slideTo: 720 }),
  /* The hidden move: a rising rush and a heavy impact */
  release: () => {
    noise(1.3, { gain: 0.22, from: 250, to: 7000, q: 0.8 });
    tone(80, 1.1, { type: "sawtooth", gain: 0.12, slideTo: 38, delay: 0.15 });
    tone(55, 0.6, { type: "sine", gain: 0.3, slideTo: 30, delay: 0.15 });
  },
};
