class AudioEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
  }

  init() {
    if (!this.initialized) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.initialized = true;
    }
  }

  playTone(freq, type, duration, volume = 0.1, slideFreq = null) {
    if (!this.ctx) {
      return;
    }

    const oscillator = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (slideFreq) {
      oscillator.frequency.exponentialRampToValueAtTime(slideFreq, this.ctx.currentTime + duration);
    }

    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    oscillator.connect(gain);
    gain.connect(this.ctx.destination);
    oscillator.start();
    oscillator.stop(this.ctx.currentTime + duration);
  }

  playClick() {
    this.playTone(800, 'sine', 0.05, 0.1);
  }

  playSelect() {
    this.playTone(1200, 'square', 0.08, 0.05);
  }

  playDeselect() {
    this.playTone(400, 'square', 0.08, 0.05);
  }

  playCorrect() {
    this.playTone(523.25, 'sine', 0.2, 0.1);
    setTimeout(() => this.playTone(659.25, 'sine', 0.2, 0.1), 50);
    setTimeout(() => this.playTone(783.99, 'sine', 0.4, 0.1), 100);
    setTimeout(() => this.playTone(1046.5, 'sine', 0.6, 0.15), 150);
  }

  playWrong() {
    this.playTone(150, 'sawtooth', 0.3, 0.2, 100);
    setTimeout(() => this.playTone(100, 'sawtooth', 0.4, 0.2, 50), 100);
  }

  playTimeout() {
    this.playTone(200, 'triangle', 0.5, 0.2, 50);
  }

  playTick() {
    this.playTone(1000, 'square', 0.02, 0.02);
  }

  playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      setTimeout(() => this.playTone(frequency, 'square', 0.4, 0.1), index * 150);
    });
  }
}

export const audio = new AudioEngine();