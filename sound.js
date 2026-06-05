/**
 * SecApp - Audio System (Web Audio API Synthesizer)
 */

class SoundSystem {
    constructor() {
        this.ctx = null;
        this.enabled = localStorage.getItem('secapp_sound_enabled') !== 'false';
        this.updateButtonUI();
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('secapp_sound_enabled', this.enabled);
        this.updateButtonUI();
        if (this.enabled) {
            this.init();
            this.playClick();
        }
    }

    updateButtonUI() {
        const btn = document.getElementById('btn-sound-toggle');
        if (!btn) return;
        if (this.enabled) {
            btn.classList.remove('muted');
            btn.innerHTML = `<svg class="icon-speaker" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
        } else {
            btn.classList.add('muted');
            btn.innerHTML = `<svg class="icon-speaker-muted" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z"></path></svg>`;
        }
    }

    playTone(freq, type, duration, delay = 0) {
        if (!this.enabled) return;
        this.init();
        
        setTimeout(() => {
            try {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                
                osc.type = type;
                osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
                
                gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
                
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                
                osc.start();
                osc.stop(this.ctx.currentTime + duration);
            } catch (e) {
                console.warn("Audio error:", e);
            }
        }, delay * 1000);
    }

    playClick() {
        this.playTone(600, 'triangle', 0.08);
    }

    playSuccess() {
        this.playTone(523.25, 'sine', 0.15, 0); // C5
        this.playTone(659.25, 'sine', 0.25, 0.08); // E5
        this.playTone(783.99, 'sine', 0.4, 0.16); // G5
    }

    playFailure() {
        this.playTone(220, 'sawtooth', 0.3, 0); // A3
        this.playTone(180, 'sawtooth', 0.4, 0.1); // lowered pitch
    }

    playTick() {
        this.playTone(1000, 'sine', 0.03);
    }

    playLevelUp() {
        const chord = [261.63, 329.63, 392.00, 523.25]; // C major
        chord.forEach((freq, idx) => {
            this.playTone(freq, 'sine', 0.6, idx * 0.12);
        });
        setTimeout(() => {
            this.playTone(1046.50, 'sine', 0.8, 0.5); // high C6
        }, 100);
    }
}

const sounds = new SoundSystem();
