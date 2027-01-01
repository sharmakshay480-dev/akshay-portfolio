let audioCtx = null;
let audioEnabled = false;
let bgmNodes = null;
let chimeTimer = null;
const listeners = new Set();

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function startBgmPad() {
  const ctx = getContext();
  if (!ctx || bgmNodes) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.075, now + 1.8);

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(420, now);
  lowpass.Q.value = 0.9;

  // Slow LFO sweeping the warm lowpass filter
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(0.08, now);
  lfoGain.gain.setValueAtTime(180, now);
  lfo.connect(lfoGain);
  lfoGain.connect(lowpass.frequency);
  lfo.start(now);

  // Warm Dmaj9 ambient chord frequencies
  const freqs = [73.42, 110.0, 185.0, 277.18];
  const oscs = freqs.map((freq, idx) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.detune.setValueAtTime((idx - 1.5) * 4, now);
    oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.18, now);
    osc.connect(oscGain);
    oscGain.connect(lowpass);
    osc.start(now);
    return osc;
  });

  lowpass.connect(masterGain);
  masterGain.connect(ctx.destination);

  bgmNodes = { masterGain, lowpass, lfo, oscs };

  // Subtle periodic space chimes
  const chimeNotes = [554.37, 659.25, 880.0, 1108.73];
  const scheduleChime = () => {
    if (!audioEnabled || !bgmNodes) return;
    const c = getContext();
    if (c) {
      const t = c.currentTime;
      const note = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
      const chimeOsc = c.createOscillator();
      const chimeGain = c.createGain();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(note, t);

      chimeGain.gain.setValueAtTime(0.0001, t);
      chimeGain.gain.linearRampToValueAtTime(0.018, t + 0.45);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(c.destination);
      chimeOsc.start(t);
      chimeOsc.stop(t + 2.9);
    }
    chimeTimer = setTimeout(scheduleChime, 4200 + Math.random() * 4000);
  };
  chimeTimer = setTimeout(scheduleChime, 2600);
}

function stopBgmPad() {
  if (chimeTimer) {
    clearTimeout(chimeTimer);
    chimeTimer = null;
  }
  if (!bgmNodes || !audioCtx) return;

  const { masterGain, lfo, oscs } = bgmNodes;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);

  setTimeout(() => {
    try {
      lfo.stop();
      oscs.forEach((o) => o.stop());
      masterGain.disconnect();
    } catch {
      // ignore already stopped
    }
  }, 500);

  bgmNodes = null;
}

export function isSfxEnabled() {
  return audioEnabled;
}

export function subscribeSfx(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function startAmbientAudio() {
  if (audioEnabled) return;
  audioEnabled = true;
  getContext();
  startBgmPad();
  listeners.forEach((cb) => cb(audioEnabled));
}

export function toggleSfx() {
  audioEnabled = !audioEnabled;
  if (audioEnabled) {
    getContext();
    startBgmPad();
    playGlassBlip();
  } else {
    stopBgmPad();
  }
  listeners.forEach((cb) => cb(audioEnabled));
  return audioEnabled;
}

export function playTick() {
  if (!audioEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);

  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.03);
}

export function playPortalWhoosh() {
  if (!audioEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(115, now);
  osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);

  oscGain.gain.setValueAtTime(0.085, now);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.32);

  const bufferSize = Math.floor(ctx.sampleRate * 0.28);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(320, now);
  filter.frequency.exponentialRampToValueAtTime(980, now + 0.24);
  filter.Q.value = 1.6;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.038, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
}

export function playGlassBlip() {
  if (!audioEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1240, now);
  osc.frequency.exponentialRampToValueAtTime(1760, now + 0.08);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}
