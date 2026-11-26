/**
 * ============================================================================
 * A LITTLE WORLD OF US — WEB AUDIO ENGINE (js/audio.js)
 * ============================================================================
 * Cung cấp nhạc nền Piano/Music Box dịu nhẹ và hiệu ứng âm thanh tương tác
 * (tiếng giấy, click, pop, sparkle, celebration) bằng Web Audio API.
 * ============================================================================
 */

class SoundManager {
  constructor() {
    this.ctx = null;
    this.isMuted = localStorage.getItem("little_world_muted") === "true";
    this.hasInteracted = false;
    this.bgInterval = null;
    this.currentChapter = 1;
    this.noteIndex = 0;
    this.customAudio = null;

    // Các hợp âm / giai điệu nhẹ nhàng theo từng chương (tần số Hz)
    this.chapterMelodies = {
      1: [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25], // C major dreamy
      2: [440.00, 523.25, 659.25, 880.00, 783.99, 523.25],  // A minor7 nostalgic
      3: [587.33, 739.99, 880.00, 1174.66, 987.77, 739.99], // D major playful
      4: [493.88, 659.25, 783.99, 987.77, 783.99, 659.25],  // E minor/G warm secret
      5: [349.23, 440.00, 523.25, 659.25, 783.99, 659.25],  // F major7 garden
      6: [523.25, 659.25, 783.99, 987.77, 1046.50, 1318.51] // C maj9 sunset finale
    };
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  unlockByUserGesture() {
    if (this.hasInteracted) return;
    this.hasInteracted = true;
    this.initContext();
    if (!this.isMuted) {
      this.startBgMusic();
    }
    this.updateSoundUI();
  }

  toggleMute() {
    this.initContext();
    this.hasInteracted = true;
    this.isMuted = !this.isMuted;
    localStorage.setItem("little_world_muted", String(this.isMuted));

    if (this.isMuted) {
      this.stopBgMusic();
    } else {
      this.startBgMusic();
      this.play("pop");
    }
    this.updateSoundUI();
  }

  updateSoundUI() {
    const btn = document.getElementById("btn-sound");
    if (!btn) return;
    const label = btn.querySelector(".sound-label");
    btn.classList.toggle("is-muted", this.isMuted);
    btn.setAttribute("aria-pressed", String(!this.isMuted));
    if (label) {
      label.textContent = this.isMuted ? "Tắt âm" : "Nhạc nền";
    }
  }

  setChapterMood(chapterNum) {
    this.currentChapter = chapterNum;
    this.noteIndex = 0;
  }

  startBgMusic() {
    if (this.isMuted || !this.hasInteracted) return;

    const customUrl = window.WORLD_DATA?.meta?.customBgMusicUrl;
    if (customUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = 0.25;
      }
      this.customAudio.play().catch(() => {});
      return;
    }

    if (this.bgInterval) return;
    this.bgInterval = setInterval(() => {
      if (this.isMuted || document.hidden) return;
      this.playAmbientNote();
    }, 1350);
  }

  stopBgMusic() {
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.bgInterval) {
      clearInterval(this.bgInterval);
      this.bgInterval = null;
    }
  }

  playAmbientNote() {
    if (!this.ctx || this.isMuted) return;
    const notes = this.chapterMelodies[this.currentChapter] || this.chapterMelodies[1];
    const freq = notes[this.noteIndex % notes.length];
    this.noteIndex++;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    // Âm lượng rất nhẹ nhàng để làm nền
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.022, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.85);
  }

  play(type) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    if (type === "click") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === "pop") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === "paper") {
      // Tiếng lật giấy mềm mại bằng white noise filter
      const bufferSize = this.ctx.sampleRate * 0.14;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } else if (type === "sparkle") {
      const freqs = [783.99, 987.77, 1174.66, 1567.98];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.055);
        gain.gain.setValueAtTime(0.001, now + idx * 0.055);
        gain.gain.linearRampToValueAtTime(0.055, now + idx * 0.055 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.055 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.36);
      });
    } else if (type === "celebration") {
      const chord = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      chord.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + idx * 0.07);
        gain.gain.setValueAtTime(0.001, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.07, now + idx * 0.07 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.07 + 0.75);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.78);
      });
    }
  }
}

window.soundManager = new SoundManager();
