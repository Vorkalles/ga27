/**
 * Offline synthesized sound effects using Web Audio API.
 * Unlocks AudioContext automatically on the first user gesture.
 */

const MUTE_STORAGE_KEY = 'ny_perepoloh_sfx_muted_v1';

let audioCtx = null;
let muted = false;

try {
  muted = localStorage.getItem(MUTE_STORAGE_KEY) === '1';
} catch {
  muted = false;
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  getContext();
}

export function isMuted() {
  return muted;
}

export function setMuted(val) {
  muted = Boolean(val);
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  return muted;
}

export function toggleMute() {
  return setMuted(!muted);
}

function playTone({
  type = 'sine',
  freq = 440,
  freqEnd = null,
  duration = 0.1,
  gain = 0.12,
  delay = 0,
}) {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore Web Audio scheduling errors
  }
}

function playNoise({ duration = 0.12, gain = 0.08, delay = 0, filterFreq = 1800 }) {
  if (muted) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  } catch {
    // Ignore
  }
}

export const sfx = {
  unlock: unlockAudio,
  isMuted,
  setMuted,
  toggleMute,

  tap() {
    playTone({ type: 'triangle', freq: 520, freqEnd: 680, duration: 0.065, gain: 0.1 });
  },

  drag() {
    playTone({ type: 'sine', freq: 340, freqEnd: 460, duration: 0.055, gain: 0.075 });
  },

  snap() {
    playTone({ type: 'triangle', freq: 440, freqEnd: 660, duration: 0.08, gain: 0.12 });
    playTone({ type: 'sine', freq: 880, freqEnd: 980, duration: 0.07, gain: 0.08, delay: 0.04 });
  },

  merge() {
    playTone({ type: 'sine', freq: 523.25, duration: 0.1, gain: 0.11, delay: 0 });
    playTone({ type: 'sine', freq: 659.25, duration: 0.11, gain: 0.11, delay: 0.055 });
    playTone({ type: 'triangle', freq: 1046.5, duration: 0.18, gain: 0.12, delay: 0.11 });
  },

  error() {
    playTone({ type: 'sawtooth', freq: 240, freqEnd: 165, duration: 0.13, gain: 0.07 });
    playTone({ type: 'sawtooth', freq: 195, freqEnd: 140, duration: 0.14, gain: 0.06, delay: 0.07 });
  },

  tick() {
    playTone({ type: 'square', freq: 920, freqEnd: 580, duration: 0.026, gain: 0.045 });
  },

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone({
        type: 'triangle',
        freq: n,
        duration: idx === notes.length - 1 ? 0.34 : 0.14,
        gain: 0.12,
        delay: idx * 0.08,
      });
    });
  },

  firework() {
    playNoise({ duration: 0.18, gain: 0.07, filterFreq: 1600 });
    playTone({ type: 'sine', freq: 880, freqEnd: 420, duration: 0.16, gain: 0.06, delay: 0.03 });
    playTone({ type: 'triangle', freq: 1240, freqEnd: 680, duration: 0.12, gain: 0.05, delay: 0.07 });
  },
};

export default sfx;
