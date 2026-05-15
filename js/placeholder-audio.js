let ctx = null;

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, duration, type = 'sine', volume = 0.08) {
  const ac = getCtx();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + duration);
}

function noise(duration, volume = 0.04) {
  const ac = getCtx();
  const bufferSize = ac.sampleRate * duration;
  const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  const gain = ac.createGain();
  src.buffer = buffer;
  gain.gain.setValueAtTime(volume, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
  src.connect(gain);
  gain.connect(ac.destination);
  src.start();
}

export function synthStartup() {
  noise(0.4, 0.03);
  tone(180, 0.15, 'sine', 0.04);
}

export function synthKeyboard() {
  tone(800 + Math.random() * 200, 0.03, 'square', 0.015);
}

export function synthMessage() {
  tone(520, 0.08, 'sine', 0.05);
  tone(680, 0.1, 'sine', 0.04);
}

export function synthCassetteClick() {
  tone(120, 0.05, 'square', 0.06);
  tone(90, 0.08, 'sine', 0.05);
}

export function synthShutdown() {
  tone(400, 0.3, 'sine', 0.05);
  tone(200, 0.5, 'sine', 0.04);
  noise(0.3, 0.02);
}

let musicOsc = null;
let musicGain = null;

export function startSynthMusic() {
  const ac = getCtx();
  if (musicOsc) return;
  musicOsc = ac.createOscillator();
  musicGain = ac.createGain();
  musicOsc.type = 'sine';
  musicOsc.frequency.value = 196;
  musicGain.gain.value = 0.03;
  musicOsc.connect(musicGain);
  musicGain.connect(ac.destination);
  musicOsc.start();

  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 0.08;
  lfoGain.gain.value = 8;
  lfo.connect(lfoGain);
  lfoGain.connect(musicOsc.frequency);
  lfo.start();
}

export function stopSynthMusic() {
  if (musicOsc) {
    try { musicOsc.stop(); } catch { /* */ }
    musicOsc = null;
    musicGain = null;
  }
}
