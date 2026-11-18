// Pure Web Audio API Synthesizer - Zero External Audio Files
// Fully compliant with Chrome & Safari Autoplay Policies
class CyberAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.unlocked = false;
    this.setupGestureUnlock();
  }

  setupGestureUnlock() {
    if (typeof window === 'undefined') return;

    const unlock = () => {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    };

    window.addEventListener('click', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  playTone(freq, type = 'sine', duration = 0.08, gainVal = 0.04) {
    if (!this.enabled) return;

    try {
      this.init();
      if (!this.ctx) return;

      // If suspended and not yet unlocked by user gesture, do not force resume
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
        if (this.ctx.state === 'suspended') return;
      }

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Graceful fallback for strict autoplay rules
    }
  }

  playTransmit() {
    this.playTone(520, 'triangle', 0.06, 0.05);
    setTimeout(() => this.playTone(840, 'sine', 0.12, 0.04), 60);
  }

  playReceive() {
    this.playTone(650, 'sine', 0.05, 0.03);
    setTimeout(() => this.playTone(980, 'triangle', 0.08, 0.04), 50);
  }

  playError() {
    this.playTone(220, 'sawtooth', 0.15, 0.05);
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playTone(880, 'sine', 0.1);
    }
    return this.enabled;
  }
}

export const cyberAudio = new CyberAudioEngine();
