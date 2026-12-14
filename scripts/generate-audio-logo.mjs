/**
 * Synthesise the Kodastra audio logo: three rising notes, a bright landing
 * and a last spark (the dot in "KODASTRA."). Every sample is computed here.
 * There are no recordings, no sample packs and no AI model involved, so there
 * is nothing to license.
 *
 *   assets/audio/kodastra-audio-logo.wav   the lossless master
 *   public/audio/kodastra-audio-logo.mp3   what the site plays (needs ffmpeg)
 *
 * Change the notes, timing or tone below, then run:
 *   node scripts/generate-audio-logo.mjs
 * The output is deterministic: the same script always renders the same file.
 */
import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SR = 44100;
const LENGTH = 3.2; // seconds, including the reverb tail
const N = Math.round(SR * LENGTH);
const TAU = Math.PI * 2;

/** The dry mix, left and right. */
const dry = [new Float64Array(N), new Float64Array(N)];

/** Pitch by semitones from A4 (440 Hz). The logo is in D major. */
const note = (semitones) => 440 * 2 ** (semitones / 12);
const D3 = note(-19);
const A3 = note(-12);
const D4 = note(-7);
const A4 = note(0);
const D5 = note(5);
const FS5 = note(9);
const A5 = note(12);
const D6 = note(17);
const A6 = note(24);

/** Equal-power pan: -1 is left, 0 is centre, 1 is right. */
function panGains(pan) {
  const angle = ((pan + 1) * Math.PI) / 4;
  return [Math.cos(angle), Math.sin(angle)];
}

/**
 * One struck tone: a stack of partials, each [ratio, gain, decay multiplier],
 * under a fast attack and an exponential decay. `detune` (in cents) adds a
 * quiet copy tuned slightly flat on the left and slightly sharp on the right.
 * That widens the tone and makes it shimmer, and because the main tone stays
 * identical on both sides the sound still holds up on a single speaker.
 */
const SHIMMER = 0.3; // level of the detuned copy against the main tone
function strike({ at, freq, gain, decay, partials, attack = 0.004, pan = 0, detune = 0 }) {
  const [gl, gr] = panGains(pan);
  const start = Math.round(at * SR);
  const left = 2 ** (-detune / 1200);
  const right = 2 ** (detune / 1200);
  for (const [ratio, partialGain, decayMul] of partials) {
    if (freq * ratio > SR / 2.2) continue; // stay clear of aliasing
    const tau = decay * decayMul;
    const w = (TAU * freq * ratio) / SR;
    const wl = w * left;
    const wr = w * right;
    const side = detune ? SHIMMER : 0;
    for (let i = start; i < N; i++) {
      const k = i - start;
      const t = k / SR;
      const env = Math.min(1, t / attack) * Math.exp(-t / tau);
      if (t > attack && env < 1e-5) break;
      const level = env * gain * partialGain;
      const main = Math.sin(w * k);
      dry[0][i] += (main + side * Math.sin(wl * k)) * level * gl;
      dry[1][i] += (main + side * Math.sin(wr * k)) * level * gr;
    }
  }
}

/** A sine that drops in pitch as it fades: the weight under the landing. */
function thump({ at, from, to, sweep, gain, decay }) {
  const start = Math.round(at * SR);
  let phase = 0;
  for (let i = start; i < N; i++) {
    const t = (i - start) / SR;
    const freq = to + (from - to) * Math.exp(-t / sweep);
    phase += (TAU * freq) / SR;
    const env = Math.min(1, t / 0.003) * Math.exp(-t / decay);
    if (t > 0.01 && env < 1e-5) break;
    const s = Math.sin(phase) * env * gain;
    dry[0][i] += s;
    dry[1][i] += s;
  }
}

/* ---------------------------------------------------------------- the score */

// 1. The build: three rising plucks, moving left to right and growing louder.
const PLUCK = [
  [1, 1, 1],
  [2, 0.34, 0.6],
  [3, 0.12, 0.42],
  [4, 0.05, 0.3],
  [5, 0.025, 0.25],
];
strike({ at: 0.03, freq: D4, gain: 0.2, decay: 0.17, attack: 0.005, pan: -0.3, partials: PLUCK });
strike({ at: 0.17, freq: A4, gain: 0.24, decay: 0.17, attack: 0.005, pan: 0, partials: PLUCK });
strike({ at: 0.31, freq: D5, gain: 0.28, decay: 0.17, attack: 0.005, pan: 0.3, partials: PLUCK });

// 2. The landing: a glassy chime on F#5, with A5 and D6 shimmering above it.
const CHIME = [
  [1, 1, 1],
  [2, 0.26, 0.55],
  [3, 0.09, 0.35],
  // two inharmonic partials, as in a struck bar, give the glass its edge
  [2.76, 0.07, 0.22],
  [5.4, 0.035, 0.15],
];
strike({ at: 0.48, freq: FS5, gain: 0.36, decay: 0.7, partials: CHIME, detune: 4 });
strike({ at: 0.485, freq: A5, gain: 0.2, decay: 0.62, partials: CHIME, detune: 5 });
strike({ at: 0.49, freq: D6, gain: 0.1, decay: 0.5, partials: CHIME, detune: 6 });

// 3. Warmth underneath: a soft D chord that swells in.
const SOFT = [
  [1, 1, 1],
  [3, 0.08, 0.5],
];
for (const [freq, gain] of [
  [D3, 0.06],
  [A3, 0.085],
  [D4, 0.085],
]) {
  strike({ at: 0.47, freq, gain, decay: 0.9, attack: 0.07, partials: SOFT, detune: 3 });
}

// 4. Weight: a short sub thump on the landing.
thump({ at: 0.48, from: 130, to: 55, sweep: 0.045, gain: 0.2, decay: 0.18 });

// 5. The last spark: the dot in "KODASTRA.", with one faint echo.
const DOT = [
  [1, 1, 1],
  [2, 0.15, 0.5],
];
strike({ at: 1.22, freq: A6, gain: 0.06, decay: 0.07, attack: 0.002, partials: DOT });
strike({ at: 1.34, freq: A6, gain: 0.022, decay: 0.07, attack: 0.002, partials: DOT, pan: 0.5 });

/* ------------------------------------------------------------------- reverb */

// The room is a burst of noise that fades out, with the highs dying before the
// lows as they do in a real space. Convolving the dry mix with it gives a
// dense, smooth tail. A fixed seed per channel keeps every render identical.
const ROOM_LENGTH = 1.8; // seconds
const ROOM_LOW_DECAY = 0.24; // time constant of the low band, seconds
const ROOM_HIGH_DECAY = 0.1; // the highs fade faster
const PREDELAY = 0.015; // a gap before the room answers keeps the attack clean
const WET = 0.17; // room level against the dry sound

/** A small seeded random generator (mulberry32). */
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function room(seed) {
  const rand = seeded(seed);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(TAU * rand());
  const size = Math.round(ROOM_LENGTH * SR);
  const start = Math.round(PREDELAY * SR);
  const ir = new Float64Array(size);
  const smooth = Math.exp((-TAU * 2500) / SR); // splits the noise at about 2.5 kHz
  let low = 0;
  let energy = 0;
  for (let i = start; i < size; i++) {
    const t = (i - start) / SR;
    const white = gauss();
    low = white * (1 - smooth) + low * smooth;
    const onset = Math.min(1, t / 0.012);
    const closing = Math.min(1, (size - i) / (0.1 * SR));
    const sample =
      onset *
      closing *
      (low * 2.2 * Math.exp(-t / ROOM_LOW_DECAY) + (white - low) * Math.exp(-t / ROOM_HIGH_DECAY));
    ir[i] = sample;
    energy += sample * sample;
  }
  const norm = 1 / Math.sqrt(energy);
  for (let i = 0; i < size; i++) ir[i] *= norm;
  return ir;
}

/** In-place radix-2 FFT. */
function fft(re, im, inverse = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const angle = (inverse ? TAU : -TAU) / len;
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < half; k++) {
        const cr = Math.cos(angle * k);
        const ci = Math.sin(angle * k);
        const a = i + k;
        const b = a + half;
        const vr = re[b] * cr - im[b] * ci;
        const vi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - vr;
        im[b] = im[a] - vi;
        re[a] += vr;
        im[a] += vi;
      }
    }
  }
  if (inverse) {
    for (let i = 0; i < n; i++) {
      re[i] /= n;
      im[i] /= n;
    }
  }
}

/** The first N samples of signal convolved with the room. */
function convolve(signal, ir) {
  let size = 1;
  while (size < signal.length + ir.length) size <<= 1;
  const ar = new Float64Array(size);
  const ai = new Float64Array(size);
  const br = new Float64Array(size);
  const bi = new Float64Array(size);
  ar.set(signal);
  br.set(ir);
  fft(ar, ai);
  fft(br, bi);
  for (let i = 0; i < size; i++) {
    const r = ar[i] * br[i] - ai[i] * bi[i];
    ai[i] = ar[i] * bi[i] + ai[i] * br[i];
    ar[i] = r;
  }
  fft(ar, ai, true);
  return ar.subarray(0, N);
}

const wet = [convolve(dry[0], room(1977)), convolve(dry[1], room(2026))];

/* ------------------------------------------------------------------- master */

const rmsOf = (ch) => Math.sqrt(ch.reduce((sum, v) => sum + v * v, 0) / ch.length);
const db = (x) => 20 * Math.log10(x);

const mix = [0, 1].map((ch) => {
  const out = new Float64Array(N);
  for (let i = 0; i < N; i++) out[i] = dry[ch][i] + wet[ch][i] * WET;

  // one-pole high-pass at 30 Hz clears any DC and rumble
  const coeff = Math.exp((-TAU * 30) / SR);
  let lastIn = 0;
  let lastOut = 0;
  for (let i = 0; i < N; i++) {
    const y = coeff * (lastOut + out[i] - lastIn);
    lastIn = out[i];
    lastOut = y;
    out[i] = y;
  }
  return out;
});

// centre the image: the room colours each side a little differently
const balance = Math.sqrt(rmsOf(mix[0]) / rmsOf(mix[1]));
for (let i = 0; i < N; i++) {
  mix[0][i] /= balance;
  mix[1][i] *= balance;
}

const peakOf = (channels) =>
  channels.reduce((max, ch) => ch.reduce((m, v) => Math.max(m, Math.abs(v)), max), 0);

// gentle saturation glues the layers, then the level is set for web playback
// (about -17 LUFS: comfortable when someone presses play at normal volume)
const DRIVE = 0.7;
const PEAK_DBFS = -1.5;
const pre = peakOf(mix);
for (const ch of mix) {
  for (let i = 0; i < N; i++) ch[i] = Math.tanh((ch[i] / pre) * DRIVE) / Math.tanh(DRIVE);
}
const target = 10 ** (PEAK_DBFS / 20);
const post = peakOf(mix);
const fadeIn = Math.round(0.004 * SR);
const fadeOut = Math.round(0.5 * SR);
for (const ch of mix) {
  for (let i = 0; i < N; i++) {
    let gain = target / post;
    if (i < fadeIn) gain *= i / fadeIn;
    if (i >= N - fadeOut) gain *= 0.5 * (1 + Math.cos((Math.PI * (i - (N - fadeOut))) / fadeOut));
    ch[i] *= gain;
  }
}

/* -------------------------------------------------------------------- write */

/** 16-bit stereo PCM in a WAV container. */
function wav([left, right]) {
  const data = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, left[i])) * 32767), i * 4);
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, right[i])) * 32767), i * 4 + 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(2, 22); // stereo
  header.writeUInt32LE(SR, 24);
  header.writeUInt32LE(SR * 4, 28);
  header.writeUInt16LE(4, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

const root = new URL("../", import.meta.url);
const master = new URL("assets/audio/kodastra-audio-logo.wav", root);
const served = new URL("public/audio/kodastra-audio-logo.mp3", root);
await mkdir(new URL("assets/audio/", root), { recursive: true });
await mkdir(new URL("public/audio/", root), { recursive: true });
await writeFile(master, wav(mix));
console.log(`wrote ${fileURLToPath(master)}`);
console.log(
  `  ${LENGTH}s, peak ${PEAK_DBFS} dBFS, room ${db((rmsOf(wet[0]) * WET) / rmsOf(dry[0])).toFixed(1)} dB under the dry sound`,
);

const encode = spawnSync(
  "ffmpeg",
  ["-y", "-loglevel", "error", "-i", fileURLToPath(master), "-codec:a", "libmp3lame", "-b:a", "160k", fileURLToPath(served)],
  { stdio: "inherit" },
);
if (encode.status === 0) console.log(`wrote ${fileURLToPath(served)}`);
else console.log("ffmpeg not found or failed: encode the WAV to public/audio/kodastra-audio-logo.mp3 yourself.");
