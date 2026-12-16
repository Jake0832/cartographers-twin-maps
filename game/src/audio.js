// audio.js — synthesized WebAudio chimes for The Cartographer's Twin Maps.
// No audio files: every sound is a few oscillators shaped by envelopes.
// The find chime climbs a pentatonic ladder as the combo streak grows.

let audioContext = null;
let masterGain = null;

export function ensureAudio() {
  if (audioContext) {
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  audioContext = new Ctor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.5;
  masterGain.connect(audioContext.destination);
  return audioContext;
}

function playTone(freq, startIn, duration, type, peak, slideTo) {
  const ctx = ensureAudio();
  if (!ctx || !masterGain) return;
  const t0 = ctx.currentTime + startIn;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

export function playFindChime(combo) {
  const step = Math.min(combo, PENTATONIC.length - 1);
  const base = PENTATONIC[step];
  playTone(base, 0, 0.42, 'sine', 0.34);
  playTone(base * 2, 0.02, 0.3, 'triangle', 0.12);
  playTone(base * 1.5, 0.09, 0.36, 'sine', 0.16);
}

export function playWrongBuzz() {
  playTone(196, 0, 0.28, 'sawtooth', 0.1, 138);
  playTone(147, 0.02, 0.3, 'square', 0.05, 104);
}

export function playHintShimmer() {
  playTone(1318.51, 0, 0.5, 'sine', 0.14);
  playTone(1760.0, 0.1, 0.5, 'sine', 0.12);
  playTone(2093.0, 0.2, 0.6, 'sine', 0.09);
}

export function playLensClick() {
  playTone(880, 0, 0.09, 'triangle', 0.12);
  playTone(1174.66, 0.05, 0.12, 'triangle', 0.1);
}

export function playLevelStart() {
  playTone(392, 0, 0.3, 'triangle', 0.16);
  playTone(523.25, 0.1, 0.3, 'triangle', 0.16);
  playTone(659.25, 0.2, 0.42, 'triangle', 0.18);
}

export function playVictoryFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, i) => {
    playTone(freq, i * 0.13, 0.55, 'triangle', 0.22);
    playTone(freq / 2, i * 0.13, 0.55, 'sine', 0.1);
  });
}

export function playTimeUp() {
  playTone(440, 0, 0.4, 'triangle', 0.18, 415);
  playTone(349.23, 0.32, 0.5, 'triangle', 0.18, 329.63);
  playTone(261.63, 0.68, 0.8, 'triangle', 0.2);
}

export function playTickTock() {
  playTone(1567.98, 0, 0.06, 'square', 0.045);
}
