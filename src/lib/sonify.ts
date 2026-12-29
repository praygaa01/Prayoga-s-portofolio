import { bars, maxValue, PROVINCES } from "./signal";

const STEP = 0.045; // seconds per bar, about 15 seconds in total
const SCALE = [0, 3, 5, 7, 10]; // minor pentatonic
const ROOT = 220;
const BASS = [0, 0, -4, -4, 3, 3, -2, -2, 0, 0]; // one slow note per food

const pitch = (semitones: number) => ROOT * 2 ** (semitones / 12);

export type Playback = { stop: () => void; index: () => number };

/** Turns the 340 price values into notes: the more a price moves, the higher the note. */
export function playSignal(onEnd: () => void): Playback {
  const context = new AudioContext();
  const start = context.currentTime + 0.08;

  const master = context.createGain();
  master.gain.value = 0.5;
  const limiter = context.createDynamicsCompressor();
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2800;
  const echo = context.createDelay(1);
  echo.delayTime.value = STEP * 6;
  const feedback = context.createGain();
  feedback.gain.value = 0.32;
  filter.connect(master);
  filter.connect(echo);
  echo.connect(feedback).connect(echo);
  feedback.connect(master);
  master.connect(limiter).connect(context.destination);

  const note = (frequency: number, at: number, length: number, volume: number, type: OscillatorType) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.exponentialRampToValueAtTime(volume, at + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length);
    oscillator.connect(envelope).connect(filter);
    oscillator.start(at);
    oscillator.stop(at + length + 0.02);
  };

  bars.forEach((bar, i) => {
    const level = Math.sqrt(bar.value / maxValue);
    const step = Math.round(level * 14);
    const semitones = SCALE[step % 5] + 12 * Math.floor(step / 5);
    note(pitch(semitones), start + i * STEP, 0.16, 0.05 + 0.1 * level, "triangle");
    if (i % PROVINCES === 0) note(pitch(BASS[bar.group] - 12), start + i * STEP, STEP * PROVINCES, 0.16, "sine");
  });

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    void context.close();
    onEnd();
  };
  const timer = setTimeout(finish, (bars.length * STEP + 1.4) * 1000);

  return {
    stop: finish,
    index: () => Math.floor((context.currentTime - start) / STEP),
  };
}

export type Strings = { pluck: (index: number) => void; close: () => void };

/** Lets a visitor play the bars by hand, like the strings of an instrument. */
export function openStrings(): Strings {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0.4;
  const echo = context.createDelay(1);
  echo.delayTime.value = 0.27;
  const feedback = context.createGain();
  feedback.gain.value = 0.35;
  master.connect(echo).connect(feedback).connect(echo);
  const limiter = context.createDynamicsCompressor();
  master.connect(limiter);
  feedback.connect(limiter).connect(context.destination);
  let lastNote = 0;

  return {
    pluck(index) {
      const at = context.currentTime;
      if (at - lastNote < 0.035) return;
      lastNote = at;
      const level = Math.sqrt(bars[index].value / maxValue);
      const step = Math.round(level * 14);
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.value = pitch(SCALE[step % 5] + 12 * Math.floor(step / 5));
      envelope.gain.setValueAtTime(0.0001, at);
      envelope.gain.exponentialRampToValueAtTime(0.22, at + 0.008);
      envelope.gain.exponentialRampToValueAtTime(0.0001, at + 0.7);
      oscillator.connect(envelope).connect(master);
      oscillator.start(at);
      oscillator.stop(at + 0.75);
    },
    close: () => void context.close(),
  };
}
