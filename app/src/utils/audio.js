class GuqinAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && !this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.enabled && this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.enabled) this.playChime(293.66, 0.9);
    return this.enabled;
  }

  playChime(freq = 329.63, duration = 0.8) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.994, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch {
      // Audio context may be blocked before user gesture
    }
  }

  playEntranceChord() {
    this.playChime(293.66, 1.0);
    setTimeout(() => this.playChime(440.0, 0.9), 150);
    setTimeout(() => this.playChime(659.25, 1.1), 320);
  }
}

export const guqinAudio = new GuqinAudio();
export const toggleGuqinAudio = () => guqinAudio.toggle();
export const playGuqinChime = (freq, duration) => guqinAudio.playChime(freq, duration);
export const playEntranceChord = () => guqinAudio.playEntranceChord();
