// Procedural Web Audio API Jingle Bells music & SFX engine
// Works 100% offline with zero external audio files.

const NOTE_FREQ = {
  REST: 0,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
  C3: 130.81, F3: 174.61, G3: 196.00,
};

// Classic Jingle Bells chorus melody (note, beats)
const JINGLE_BELLS_MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
];

const JINGLE_BELLS_BASS = [
  ['C3', 4], ['C3', 4], ['C3', 4], ['C3', 4],
  ['F3', 4], ['C3', 4], ['G3', 4], ['G3', 4],
  ['C3', 4], ['C3', 4], ['C3', 4], ['C3', 4],
  ['F3', 4], ['C3', 4], ['G3', 4], ['C3', 4],
];

export class NoelAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    const savedVol = Number(localStorage.getItem('gamenoel_volume_v1'));
    this.volume = Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1 ? savedVol : 0.5;
    this.muted = false;
    this.playing = false;
    this.timerId = null;
    this.melodyIdx = 0;
    this.bassIdx = 0;
    this.bassCounter = 0;
    this.beatDur = 0.25; // ~120 BPM cheerful feel
    this.unlocked = false;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : this.volume;
        this.master.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.unlocked) {
      this.unlocked = true;
      // Silent unlock ping for stricter mobile/desktop autoplay engines
      try {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        g.gain.value = 0.0001;
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.02);
      } catch {
        // ignore
      }
    }
  }

  setVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    this.volume = clamped;
    try { localStorage.setItem('gamenoel_volume_v1', String(clamped)); } catch {}
    if (clamped === 0) {
      this.muted = true;
    } else if (this.muted) {
      this.muted = false;
    }
    if (this.master && this.ctx) {
      this.master.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.volume;
  }

  getVolumePercent() {
    return this.muted ? 0 : Math.round(this.volume * 100);
  }

  setMuted(mute) {
    this.muted = Boolean(mute);
    if (this.master && this.ctx) {
      this.master.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  startMusic() {
    this.ensureCtx();
    if (this.playing) return;
    this.playing = true;
    this.melodyIdx = 0;
    this.bassIdx = 0;
    this.bassCounter = 0;
    this.scheduleLoop();
  }

  stopMusic() {
    this.playing = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  playTone(freq, duration, type = 'triangle', gainVal = 0.16, delay = 0) {
    if (this.muted || !this.ctx || !this.master || !freq) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playSleighBellTick() {
    if (this.muted || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 4800;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start(now);
  }

  scheduleLoop() {
    if (!this.playing) return;
    if (this.ctx && !this.muted && this.ctx.state === 'running') {
      const [note, beats] = JINGLE_BELLS_MELODY[this.melodyIdx % JINGLE_BELLS_MELODY.length];
      const dur = beats * this.beatDur;
      // Warm bell-like melody
      this.playTone(NOTE_FREQ[note], dur * 0.92, 'triangle', 0.16);
      this.playTone(NOTE_FREQ[note] * 2, dur * 0.45, 'sine', 0.05);
      // Soft sleigh bell percussion
      this.playSleighBellTick();

      if (this.bassCounter <= 0.01) {
        const [bNote, bBeats] = JINGLE_BELLS_BASS[this.bassIdx % JINGLE_BELLS_BASS.length];
        this.playTone(NOTE_FREQ[bNote], bBeats * this.beatDur * 0.92, 'sine', 0.11);
        this.bassCounter = bBeats;
        this.bassIdx++;
      }
      this.bassCounter -= beats;
      this.melodyIdx++;
      this.timerId = setTimeout(() => this.scheduleLoop(), dur * 1000);
    } else {
      this.timerId = setTimeout(() => this.scheduleLoop(), 180);
    }
  }

  playChime() {
    this.ensureCtx();
    this.playTone(587.33, 0.1, 'sine', 0.16, 0);
    this.playTone(880, 0.18, 'triangle', 0.14, 0.06);
  }

  playCatch() {
    this.ensureCtx();
    this.playTone(659.25, 0.09, 'sine', 0.18, 0);
    this.playTone(880, 0.14, 'triangle', 0.16, 0.05);
  }

  playPowerUp() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.2, 'triangle', 0.18, i * 0.065);
    });
  }

  playGiftReveal() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.26, 'sine', 0.2, i * 0.07);
    });
  }

  playLevelUp() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, 0.34, 'triangle', 0.22, i * 0.09);
    });
  }

  playFail() {
    this.ensureCtx();
    [392.0, 349.23, 329.63, 261.63].forEach((f, i) => {
      this.playTone(f, 0.28, 'sawtooth', 0.12, i * 0.12);
    });
  }

  playFinaleFanfare() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, 0.42, 'triangle', 0.22, i * 0.11);
    });
  }

  playFireworkPop() {
    if (this.muted || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.18);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1800;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(now);
  }
}

export const audio = new NoelAudio();
