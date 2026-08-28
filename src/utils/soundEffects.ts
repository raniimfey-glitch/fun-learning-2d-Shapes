// Audio Synthesizer & Arabic Kids Speech Engine (100% Offline Compatible)

class SoundEngine {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private speechKeepAliveTimer: number | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Cheerful Bubble Pop sound for button clicks & interactions
  playPop() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Audio fallback
    }
  }

  // Sparkling Star Ding when gaining stars/points
  playStarDing() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const freqs = [1046.5, 1318.5, 1567.98, 2093.0]; // C6, E6, G6, C7 arpeggio

      freqs.forEach((f, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.06);

        gain.gain.setValueAtTime(0.25, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.35);
      });
    } catch {
      // Audio fallback
    }
  }

  // Correct answer celebratory chime
  playCorrect() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

      notes.forEach((f, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.09);

        gain.gain.setValueAtTime(0.3, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.3);
      });
    } catch {
      // Audio fallback
    }
  }

  // Gentle kid-safe retry sound
  playWrong() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(240, now + 0.18);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
      // Audio fallback
    }
  }

  // Royal Fanfare for level up and trophies
  playFanfare() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const tune = [
        { f: 523.25, d: 0.12, t: 0 },
        { f: 523.25, d: 0.12, t: 0.14 },
        { f: 523.25, d: 0.12, t: 0.28 },
        { f: 659.25, d: 0.25, t: 0.42 },
        { f: 587.33, d: 0.12, t: 0.70 },
        { f: 783.99, d: 0.45, t: 0.84 },
      ];

      tune.forEach((n) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, now + n.t);

        gain.gain.setValueAtTime(0.3, now + n.t);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + n.t);
        osc.stop(now + n.t + n.d);
      });
    } catch {
      // Audio fallback
    }
  }

  // Sanitizes text for browser TTS engines: removes emojis, converts numbers to Arabic words, and strips problematic symbols
  private sanitizeForSpeech(raw: string): string {
    let text = raw;

    // Remove emojis and pictographs that cause TTS engines to glitch or stop
    text = text.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, ' ');

    // Convert digits to full vocalized Arabic words so they are pronounced clearly
    text = text
      .replace(/\b0\b|٠/g, 'صِفْر')
      .replace(/\b1\b|١/g, 'وَاحِد')
      .replace(/\b2\b|٢/g, 'اثْنَان')
      .replace(/\b3\b|٣/g, 'ثَلَاثَة')
      .replace(/\b4\b|٤/g, 'أَرْبَعَة')
      .replace(/\b5\b|٥/g, 'خَمْسَة')
      .replace(/\b6\b|٦/g, 'سِتَّة')
      .replace(/\b7\b|٧/g, 'سَبْعَة')
      .replace(/\b8\b|٨/g, 'ثَمَانِيَة')
      .replace(/\b9\b|٩/g, 'تِسْعَة')
      .replace(/\b10\b|١٠/g, 'عَشَرَة')
      .replace(/\b12\b|١٢/g, 'اثْنَا عَشَرَ');

    // Replace problematic symbols and ellipses with proper pauses
    text = text
      .replace(/[()[\]{}«»"“”_#*~^+=/\\|]/g, ' ')
      .replace(/\.{2,}/g, '، ')
      .replace(/!{2,}/g, '!')
      .replace(/\s+/g, ' ')
      .trim();

    return text;
  }

  // Speak Arabic vocalized text using browser speech synthesis with anti-clipping & anti-GC protection
  speakArabic(text: string, onEnd?: () => void) {
    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    try {
      // Cancel previous speech & clean timer
      window.speechSynthesis.cancel();
      if (this.speechKeepAliveTimer !== null) {
        clearInterval(this.speechKeepAliveTimer);
        this.speechKeepAliveTimer = null;
      }

      const cleanText = this.sanitizeForSpeech(text);
      if (!cleanText) {
        if (onEnd) onEnd();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      // Keep persistent reference to prevent Chrome Garbage Collection mid-speech!
      this.currentUtterance = utterance;

      utterance.lang = 'ar-SA';
      utterance.pitch = 1.15; // Friendly, clear teacher tone for kids
      utterance.rate = 0.88; // Measured pacing so words are never rushed or clipped

      // Select high quality Arabic voice if available
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find(
        (v) => v.lang.startsWith('ar') || v.name.toLowerCase().includes('arabic') || v.lang === 'ar_SA'
      );
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      const cleanup = () => {
        if (this.speechKeepAliveTimer !== null) {
          clearInterval(this.speechKeepAliveTimer);
          this.speechKeepAliveTimer = null;
        }
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onend = cleanup;
      utterance.onerror = cleanup;

      // Chrome SpeechSynthesis keep-alive timer for longer sentences
      this.speechKeepAliveTimer = window.setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          if (this.speechKeepAliveTimer !== null) {
            clearInterval(this.speechKeepAliveTimer);
            this.speechKeepAliveTimer = null;
          }
        } else {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      }, 5000);

      window.speechSynthesis.speak(utterance);
    } catch {
      if (onEnd) onEnd();
    }
  }
}

export const sounds = new SoundEngine();

