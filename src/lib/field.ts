import { bars } from "./signal";

/**
 * Shared state for the 340 bars that travel through the home page.
 * Sections write to it, and components/signal-field.tsx draws it.
 */
const state = {
  /** Hero: 0 = bars on a baseline, 1 = waveform. */
  morph: 0,
  /** Hero: bar under the pointer, or -1. */
  hover: -1,
  /** Waveform in the music section: how hard each bar was just plucked, 0 to 1. */
  pluck: new Float32Array(bars.length),
  /** Contact: the message being typed. */
  text: "",
  /** Contact: time the message was sent, for one last ripple. */
  sentAt: -1,
  playhead: (() => -1) as () => number,
  wake: () => {},
};

export type FieldState = typeof state;
export const readField = () => state;

export function updateField(change: Partial<FieldState>) {
  Object.assign(state, change);
  state.wake();
}

export function pluckBar(index: number, force = 1) {
  for (let i = Math.max(0, index - 6); i <= Math.min(bars.length - 1, index + 6); i++) {
    const near = force * Math.exp(-((i - index) ** 2) / 8);
    if (near > state.pluck[i]) state.pluck[i] = near;
  }
  state.wake();
}

/** Which bar is at a horizontal position (0 to 1) of a stage. */
export const barAt = (part: number) => Math.min(bars.length - 1, Math.max(0, Math.floor(part * bars.length)));
