
/* Packet Maze - Sound Manager */

const SoundManager = {
    context: null,
    enabled: true,

    initialize() {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContext && !this.context) {
            this.context = new AudioContext();
        }
    },

    playTone(frequency = 440, duration = 0.15) {
        if (!this.enabled) return;

        this.initialize();

        if (!this.context) return;

        if (this.context.state === "suspended") {
            this.context.resume();
        }

        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        gain.gain.setValueAtTime(
            0.12,
            this.context.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            this.context.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(this.context.destination);

        oscillator.start();
        oscillator.stop(this.context.currentTime + duration);
    },

    playMove() {
        this.playTone(350, 0.08);
    },

    playSuccess() {
        this.playTone(700, 0.2);
    },

    playError() {
        this.playTone(180, 0.2);
    },

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
};
