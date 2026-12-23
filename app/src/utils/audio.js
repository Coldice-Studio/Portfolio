const BGM_URL = "./assets/audio/jiangnan-bgm.mp3";
const TARGET_VOLUME = 0.3;
const FADE_IN_MS = 2500;
const FADE_OUT_MS = 1500;

class GuqinAudio {
  constructor() {
    this.enabled = true;
    this.userMuted = false;
    this.ctx = null;
    this.bgm = null;
    this._fadeTimer = null;
    this._gestureBound = false;
    this._bgmRequested = false;
    this._pausedByMedia = false;
    this._onFirstGesture = this._onFirstGesture.bind(this);
  }

  _ensureCtx() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  _ensureBgm() {
    if (!this.bgm) {
      const audio = new Audio(BGM_URL);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audio.playsInline = true;
      this.bgm = audio;
    }
    return this.bgm;
  }

  // Silently unlock audio playback on the "展卷入画" click gesture so BGM can start cleanly after 3D loading finishes
  primeAudio() {
    if (typeof window === "undefined" || this.userMuted || !this.enabled) return;
    this._ensureCtx();
    const bgm = this._ensureBgm();
    if (!this._bgmRequested && bgm.paused) {
      bgm.volume = 0;
      bgm.muted = true;
      const p = bgm.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!this._bgmRequested) {
            bgm.pause();
            try {
              bgm.currentTime = 0;
            } catch {}
          }
          bgm.muted = false;
        }).catch(() => {
          bgm.muted = false;
        });
      } else {
        bgm.muted = false;
      }
    }
  }

  _fadeTo(targetVol, durationMs = FADE_IN_MS, onDone) {
    const bgm = this.bgm;
    if (!bgm) return;
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
    const startVol = bgm.volume;
    const steps = Math.max(1, Math.round(durationMs / 40));
    let i = 0;
    this._fadeTimer = setInterval(() => {
      i += 1;
      const t = Math.min(1, i / steps);
      const next = startVol + (targetVol - startVol) * t;
      try {
        bgm.volume = Math.max(0, Math.min(1, next));
      } catch {}
      if (t >= 1) {
        clearInterval(this._fadeTimer);
        this._fadeTimer = null;
        if (onDone) onDone();
      }
    }, 40);
  }

  _bindGestureUnlock() {
    if (this._gestureBound || typeof window === "undefined") return;
    this._gestureBound = true;
    const opts = { passive: true, capture: true };
    window.addEventListener("pointerdown", this._onFirstGesture, opts);
    window.addEventListener("touchstart", this._onFirstGesture, opts);
    window.addEventListener("keydown", this._onFirstGesture, opts);
  }

  _unbindGestureUnlock() {
    if (!this._gestureBound || typeof window === "undefined") return;
    this._gestureBound = false;
    const opts = { capture: true };
    window.removeEventListener("pointerdown", this._onFirstGesture, opts);
    window.removeEventListener("touchstart", this._onFirstGesture, opts);
    window.removeEventListener("keydown", this._onFirstGesture, opts);
  }

  _onFirstGesture() {
    if (this.userMuted || !this.enabled) {
      this._unbindGestureUnlock();
      return;
    }
    this.startBgm();
  }

  startBgm() {
    if (typeof window === "undefined" || this.userMuted || !this.enabled) return;
    this._bgmRequested = true;
    this._ensureCtx();
    const bgm = this._ensureBgm();
    bgm.muted = false;
    if (!bgm.paused) {
      this._unbindGestureUnlock();
      if (bgm.volume < TARGET_VOLUME - 0.01) this._fadeTo(TARGET_VOLUME, FADE_IN_MS);
      return;
    }
    const playPromise = bgm.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          this._unbindGestureUnlock();
          this._fadeTo(TARGET_VOLUME, FADE_IN_MS);
        })
        .catch(() => {
          // Browser autoplay policy blocked playback — retry seamlessly on next tap/click
          this._bindGestureUnlock();
        });
    } else {
      this._fadeTo(TARGET_VOLUME, FADE_IN_MS);
    }
  }

  stopBgm() {
    this._bgmRequested = false;
    this._pausedByMedia = false;
    if (!this.bgm) return;
    this._fadeTo(0, FADE_OUT_MS, () => {
      try {
        this.bgm.pause();
      } catch {}
    });
  }

  pauseForMedia() {
    if (!this.enabled || this.userMuted || !this.bgm || this.bgm.paused) return;
    this._pausedByMedia = true;
    this._fadeTo(0, 320, () => {
      if (this._pausedByMedia && this.bgm) {
        try {
          this.bgm.pause();
        } catch {}
      }
    });
  }

  resumeAfterMedia() {
    if (!this._pausedByMedia) return;
    this._pausedByMedia = false;
    if (this.enabled && !this.userMuted) {
      this.startBgm();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    this.userMuted = !this.enabled;
    if (this.enabled) {
      this._ensureCtx();
      this.startBgm();
      this.playChime(293.66, 0.9);
    } else {
      this._unbindGestureUnlock();
      this.stopBgm();
    }
    return this.enabled;
  }

  playChime(freq = 329.63, duration = 0.8) {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.994, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.03);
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
    if (this.enabled && !this.userMuted) this.startBgm();
    this.playChime(293.66, 1.0);
    setTimeout(() => this.playChime(440.0, 0.9), 150);
    setTimeout(() => this.playChime(659.25, 1.1), 320);
  }
}

export const guqinAudio = new GuqinAudio();
export const primeAudio = () => guqinAudio.primeAudio();
export const startBgm = () => guqinAudio.startBgm();
export const toggleGuqinAudio = () => guqinAudio.toggle();
export const pauseBgmForMedia = () => guqinAudio.pauseForMedia();
export const resumeBgmAfterMedia = () => guqinAudio.resumeAfterMedia();
export const playGuqinChime = (freq, duration) => guqinAudio.playChime(freq, duration);
export const playEntranceChord = () => guqinAudio.playEntranceChord();
