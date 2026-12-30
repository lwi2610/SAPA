/**
 * Synthesized gentle audio cues using Web Audio API.
 * Safe no-op when muted or unsupported.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;

  const startAt = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startAt);
  osc.stop(startAt + duration + 0.02);
}

export const sfx = {
  flip(muted: boolean) {
    if (muted) return;
    playTone(420, 0.08, 'triangle', 0.05);
  },
  match(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'sine', 0.07, 0);
    playTone(659.25, 0.18, 'sine', 0.07, 0.08);
  },
  correct(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'sine', 0.08, 0);
    playTone(659.25, 0.14, 'sine', 0.08, 0.07);
    playTone(783.99, 0.22, 'sine', 0.08, 0.14);
  },
  wrong(muted: boolean) {
    if (muted) return;
    playTone(260, 0.16, 'triangle', 0.07, 0);
    playTone(210, 0.22, 'triangle', 0.06, 0.09);
  },
  catchItem(muted: boolean) {
    if (muted) return;
    playTone(680, 0.09, 'sine', 0.06, 0);
    playTone(900, 0.11, 'sine', 0.05, 0.05);
  },
  hitStorm(muted: boolean) {
    if (muted) return;
    playTone(160, 0.22, 'sawtooth', 0.05, 0);
  },
  victory(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.16, 'sine', 0.08, 0);
    playTone(659.25, 0.16, 'sine', 0.08, 0.1);
    playTone(783.99, 0.16, 'sine', 0.08, 0.2);
    playTone(1046.5, 0.36, 'sine', 0.09, 0.3);
  },
};
