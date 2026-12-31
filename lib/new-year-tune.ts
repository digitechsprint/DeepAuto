/** A cheerful New Year tune, written for this site and made in the browser, so there is no file to download. */

const BEAT = 60 / 126;
const LENGTH = BEAT * 32; // 8 bars, then it repeats
const TAIL = 1.5;
const RATE = 32000;
const VOLUME = 0.32;

/** Note numbers per bar as [beat, note]. The rhythm says "hap-py hap-py new year". */
const melody: [number, number][][] = [
  [[0, 76], [0.5, 76], [1, 79], [1.5, 79], [2, 84], [3, 83]],
  [[0, 79], [0.5, 79], [1, 83], [1.5, 83], [2, 86], [3, 83]],
  [[0, 81], [0.5, 81], [1, 84], [1.5, 84], [2, 88], [3, 84]],
  [[0, 81], [0.5, 84], [1, 81], [1.5, 79], [2, 77], [3, 79]],
  [[0, 76], [0.5, 76], [1, 79], [1.5, 79], [2, 88], [3, 84]],
  [[0, 86], [0.5, 86], [1, 83], [1.5, 83], [2, 79], [3, 83]],
  [[0, 84], [0.5, 83], [1, 81], [1.5, 84], [2, 81], [3, 77]],
  [[0, 79], [0.5, 81], [1, 83], [1.5, 86], [2, 84]],
];
const chords = [
  [48, 64, 67, 72],
  [43, 62, 67, 71],
  [45, 64, 69, 72],
  [41, 65, 69, 72],
  [48, 64, 67, 72],
  [43, 62, 67, 71],
  [41, 65, 69, 72],
  [43, 62, 65, 71],
];

const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

function pluck(ctx: BaseAudioContext, out: AudioNode, at: number, note: number, level: number, fade: number, type: OscillatorType = "sine") {
  const tone = ctx.createOscillator();
  const gain = ctx.createGain();
  tone.type = type;
  tone.frequency.value = pitch(note);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(level, at + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0008, at + fade);
  tone.connect(gain).connect(out);
  tone.start(at);
  tone.stop(at + fade);
}

async function renderTune(): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(1, Math.ceil((LENGTH + TAIL) * RATE), RATE);
  const out = ctx.createDynamicsCompressor();
  out.connect(ctx.destination);

  const hiss = ctx.createBuffer(1, RATE / 10, RATE);
  const grain = hiss.getChannelData(0);
  for (let i = 0; i < grain.length; i++) grain[i] = (Math.random() * 2 - 1) * (1 - i / grain.length) ** 3;
  const shaker = ctx.createBiquadFilter();
  shaker.type = "highpass";
  shaker.frequency.value = 6500;
  shaker.connect(out);

  melody.forEach((bar, b) => {
    const start = b * 4 * BEAT;
    for (const [beat, note] of bar) {
      const at = start + beat * BEAT;
      pluck(ctx, out, at, note, 0.26, 1.1); // bell
      pluck(ctx, out, at, note + 12, 0.07, 0.5);
      pluck(ctx, out, at, note + 24, 0.025, 0.2);
    }
    const [bass, ...chord] = chords[b];
    for (const beat of [0, 1.5, 2, 3]) pluck(ctx, out, start + beat * BEAT, beat === 3 ? bass + 7 : bass, 0.3, 0.5, "triangle");
    for (const beat of [0.5, 1.5, 2.5, 3.5]) for (const note of chord) pluck(ctx, out, start + beat * BEAT, note, 0.06, 0.3, "triangle");
    for (let i = 0; i < 8; i++) {
      const shake = ctx.createBufferSource();
      const gain = ctx.createGain();
      shake.buffer = hiss;
      gain.gain.value = i % 2 ? 0.12 : 0.05;
      shake.connect(gain).connect(shaker);
      shake.start(start + (i * BEAT) / 2);
    }
  });

  const full = (await ctx.startRendering()).getChannelData(0);
  // The last notes ring on over the start, so the repeat cannot be heard.
  const size = Math.round(LENGTH * RATE);
  const loop = new AudioBuffer({ length: size, sampleRate: RATE, numberOfChannels: 1 });
  const samples = loop.getChannelData(0);
  samples.set(full.subarray(0, size));
  for (let i = size; i < full.length; i++) samples[i - size] += full[i];
  return loop;
}

export type Player = { play: () => void; pause: () => void; rest: (hidden: boolean) => void; close: () => void };

/** Call from a tap or key press, otherwise the browser keeps it silent. */
export function startMusic(): Player {
  const ctx = new AudioContext();
  const volume = ctx.createGain();
  volume.gain.value = 0;
  volume.connect(ctx.destination);
  let playing = false;
  let timer = 0;

  renderTune()
    .then((tune) => {
      if (ctx.state === "closed") return;
      const source = ctx.createBufferSource();
      source.buffer = tune;
      source.loop = true;
      source.connect(volume);
      source.start();
    })
    .catch(() => {});

  const fade = (level: number) => {
    volume.gain.cancelScheduledValues(ctx.currentTime);
    volume.gain.setTargetAtTime(level, ctx.currentTime, 0.25);
  };
  const wake = () => void ctx.resume().catch(() => {});
  const sleep = () => void ctx.suspend().catch(() => {});

  return {
    play() {
      playing = true;
      clearTimeout(timer);
      wake();
      fade(VOLUME);
    },
    pause() {
      playing = false;
      fade(0);
      timer = window.setTimeout(sleep, 1200);
    },
    rest(hidden) {
      if (playing) (hidden ? sleep : wake)();
    },
    close() {
      clearTimeout(timer);
      void ctx.close().catch(() => {});
    },
  };
}
