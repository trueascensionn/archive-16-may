import {
  synthStartup,
  synthKeyboard,
  synthMessage,
  synthCassetteClick,
  synthShutdown,
  startSynthMusic,
  stopSynthMusic,
} from './placeholder-audio.js';
import { ASSETS } from './paths.js';

const SOUNDS = {
  startup: ASSETS.sounds.startup,
  keyboard: ASSETS.sounds.keyboard,
  message: ASSETS.sounds.message,
  cassette_click: ASSETS.sounds.cassette_click,
  shutdown: ASSETS.sounds.shutdown,
  our_song: ASSETS.music.our_song,
};

const SYNTH = {
  startup: synthStartup,
  keyboard: synthKeyboard,
  message: synthMessage,
  cassette_click: synthCassetteClick,
  shutdown: synthShutdown,
};

const MASTER_VOLUME = 0.4;

class AudioManager {
  constructor() {
    this.clips = new Map();
    this.unlocked = false;
    this.looping = null;
    this.useSynth = new Map();
    this.keyboardInterval = null;
  }

  preload() {
    for (const [name, src] of Object.entries(SOUNDS)) {
      const audio = new Audio(src);
      audio.preload = 'auto';
      audio.volume = MASTER_VOLUME;
      if (name === 'keyboard') audio.loop = true;
      audio.addEventListener('error', () => this.useSynth.set(name, true));
      this.clips.set(name, audio);
    }
  }

  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    for (const audio of this.clips.values()) audio.load();
  }

  async play(name) {
    this.unlock();
    const clip = this.clips.get(name);
    if (clip && !this.useSynth.get(name)) {
      try {
        const instance = clip.cloneNode();
        instance.volume = MASTER_VOLUME;
        await instance.play();
        return;
      } catch {
        this.useSynth.set(name, true);
      }
    }
    SYNTH[name]?.();
  }

  async loop(name) {
    this.unlock();
    this.stopLoop();
    this.looping = name;

    const clip = this.clips.get(name);
    if (clip && !this.useSynth.get(name)) {
      try {
        clip.currentTime = 0;
        clip.volume = MASTER_VOLUME * 0.35;
        await clip.play();
        return;
      } catch {
        this.useSynth.set(name, true);
      }
    }

    if (name === 'keyboard') {
      this.keyboardInterval = setInterval(() => synthKeyboard(), 80);
    }
  }

  stopLoop() {
    if (this.looping) {
      const clip = this.clips.get(this.looping);
      if (clip) {
        clip.pause();
        clip.currentTime = 0;
      }
    }
    if (this.keyboardInterval) {
      clearInterval(this.keyboardInterval);
      this.keyboardInterval = null;
    }
    this.looping = null;
  }

  async playMusic(name = 'our_song') {
    this.unlock();
    const clip = this.clips.get(name);
    if (clip && !this.useSynth.get(name)) {
      try {
        clip.loop = true;
        clip.volume = MASTER_VOLUME * 0.55;
        clip.currentTime = 0;
        await clip.play();
        return;
      } catch {
        this.useSynth.set(name, true);
      }
    }
    startSynthMusic();
  }

  stopMusic(name = 'our_song') {
    const clip = this.clips.get(name);
    if (clip) {
      clip.pause();
      clip.currentTime = 0;
    }
    stopSynthMusic();
  }
}

export const audio = new AudioManager();

export function setupAudioUnlock() {
  const unlock = () => {
    audio.unlock();
    document.removeEventListener('click', unlock);
    document.removeEventListener('keydown', unlock);
  };
  document.addEventListener('click', unlock);
  document.addEventListener('keydown', unlock);
}
