import { useCallback, useRef } from 'react';

// All sounds generated with Web Audio API - no external files needed
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.3,
  _detune: number = 0
) {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.value = frequency;
  osc.detune.value = _detune;
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

function playNoise(duration: number, volume: number = 0.1) {
  const ctx = getAudioContext();
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 3000;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

const sounds = {
  click: () => {
    playTone(800, 0.05, 'sine', 0.1);
    playNoise(0.03, 0.05);
  },
  select: () => {
    playTone(600, 0.08, 'sine', 0.15);
    setTimeout(() => playTone(900, 0.06, 'sine', 0.1), 40);
  },
  swipe: () => {
    playTone(400, 0.06, 'sine', 0.08);
    setTimeout(() => playTone(600, 0.04, 'sine', 0.06), 30);
  },
  dialogueOpen: () => {
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.12, 'sine', 0.15), i * 60);
    });
  },
  dialogueClose: () => {
    playTone(783.99, 0.08, 'sine', 0.12);
    setTimeout(() => playTone(523.25, 0.15, 'sine', 0.1), 60);
  },
};

export type SoundName = keyof typeof sounds;

const SOUND_KEY = 'toushi_sound_enabled';

function isSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(SOUND_KEY);
    return val !== 'false';
  } catch {
    return true;
  }
}

export function useSound() {
  const lastTickRef = useRef(0);

  const play = useCallback((name: SoundName) => {
    if (!isSoundEnabled()) return;

    if (name === 'swipe') {
      const now = Date.now();
      if (now - lastTickRef.current < 300) return;
      lastTickRef.current = now;
    }

    try {
      sounds[name]();
    } catch {
      // Audio context may fail silently
    }
  }, []);

  return { play };
}
