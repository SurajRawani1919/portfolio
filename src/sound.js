// Every sound in the reel is made here in the browser. There are no audio files.
let ctx;

const tone = (at, from, to, length, gain, type = "sine") => {
  const osc = ctx.createOscillator();
  const vol = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  vol.gain.setValueAtTime(gain, at);
  vol.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(vol).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
};

const noise = (at, freq, to, length, gain) => {
  const size = Math.ceil(ctx.sampleRate * length);
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  const band = ctx.createBiquadFilter();
  const vol = ctx.createGain();
  src.buffer = buffer;
  band.type = "bandpass";
  band.frequency.setValueAtTime(freq, at);
  band.frequency.exponentialRampToValueAtTime(to, at + length);
  vol.gain.setValueAtTime(gain, at);
  vol.gain.exponentialRampToValueAtTime(0.0001, at + length);
  src.connect(band).connect(vol).connect(ctx.destination);
  src.start(at);
};

const sounds = {
  pen: (t) => noise(t, 5200, 3400, 0.16, 0.12),
  paper: (t) => noise(t, 900, 3200, 0.22, 0.22),
  slide: (t) => noise(t, 400, 2400, 0.3, 0.25),
  stamp: (t) => {
    tone(t, 190, 60, 0.14, 0.4);
    noise(t, 1200, 500, 0.06, 0.3);
  },
  type: (t) => noise(t, 3200, 2600, 0.035, 0.3),
  print: (t) => noise(t, 2000, 1800, 0.09, 0.1),
  chime: (t) => {
    tone(t, 1320, 1318, 0.7, 0.08);
    tone(t, 1980, 1976, 0.5, 0.05);
  },
  clock: (t) => tone(t, 2100, 1700, 0.03, 0.12, "square"),
  drum: (t) => tone(t, 130, 42, 0.22, 0.5),
  click: (t) => tone(t, 900, 500, 0.03, 0.12, "triangle"),
};

/** Only call after a click: browsers block sound before one. */
export const play = (name) => {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    sounds[name](ctx.currentTime);
  } catch {
    // no audio device: the reel still plays, silently
  }
};
