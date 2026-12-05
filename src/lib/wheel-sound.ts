// Sounds for Spin the Wheel, made with the Web Audio API (no audio files):
// a short wooden tick for each dividing line passing the pointer, and a
// rising chime for the winner. Browsers only allow sound after a click, and
// every sound here starts from the Spin button, so nothing plays on load.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5; // moderate: fine on laptop speakers and projectors
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
    return { ctx, out: master! };
  } catch {
    return null;
  }
}

/** Call from the Spin click so the browser lets later sounds play. */
export function unlockWheelSound() {
  audio();
}

/** One tick: a click of filtered noise over a short low knock. */
export function playTick() {
  const a = audio();
  if (!a) return;
  const { ctx, out } = a;
  const t = ctx.currentTime;
  const pitch = 1 + (Math.random() - 0.5) * 0.12; // slight variation, like a real peg

  const len = Math.floor(ctx.sampleRate * 0.025);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 2400 * pitch;
  band.Q.value = 1.2;
  const ng = ctx.createGain();
  ng.gain.value = 0.9;
  noise.connect(band).connect(ng).connect(out);
  noise.start(t);

  const knock = ctx.createOscillator();
  knock.type = "triangle";
  knock.frequency.setValueAtTime(420 * pitch, t);
  knock.frequency.exponentialRampToValueAtTime(180 * pitch, t + 0.04);
  const kg = ctx.createGain();
  kg.gain.setValueAtTime(0.35, t);
  kg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  knock.connect(kg).connect(out);
  knock.start(t);
  knock.stop(t + 0.06);
}

/** The winner chime: C, E, G, then a held high C (about a second). */
export function playWin() {
  const a = audio();
  if (!a) return;
  const { ctx, out } = a;
  const t0 = ctx.currentTime + 0.02;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    const t = t0 + i * 0.11;
    const hold = i === notes.length - 1 ? 0.9 : 0.35;
    for (const [type, level] of [["sine", 0.28], ["triangle", 0.1]] as const) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(level, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + hold);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + hold + 0.05);
    }
  });
}
