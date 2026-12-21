
export class SoundManager {
    constructor() {
        this.audioContext = null;
        this.enabled = true;
    }

    initialize() {
        if (!this.enabled) return;

        if (!this.audioContext) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                console.warn("Web Audio API is not supported.");
                this.enabled = false;
                return;
            }

            this.audioContext = new AudioContextClass();
        }

        if (this.audioContext.state === "suspended") {
            this.audioContext.resume();
        }
    }

    playTone(frequency, duration = 0.1, type = "sine") {
        if (!this.enabled) return;

        this.initialize();

        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            0.15,
            this.audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            this.audioContext.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(this.audioContext.destination);

        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    paddleHit() {
        this.playTone(500, 0.08, "square");
    }

    wallHit() {
        this.playTone(300, 0.06, "sine");
    }

    playerScored() {
        this.playTone(750, 0.2, "triangle");
    }

    opponentScored() {
        this.playTone(180, 0.25, "sawtooth");
    }

    gameOver() {
        this.playTone(150, 0.5, "triangle");
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}
