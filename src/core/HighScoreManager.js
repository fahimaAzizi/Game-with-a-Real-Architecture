
export class HighScoreManager {
    constructor(storageKey = "neonPongHighScore") {
        this.storageKey = storageKey;
    }

    getHighScore() {
        const savedScore = localStorage.getItem(this.storageKey);
        return savedScore === null ? 0 : Number(savedScore);
    }

    saveScore(score) {
        if (!Number.isFinite(score) || score < 0) {
            throw new Error("Score must be a valid non-negative number.");
        }

        const currentHighScore = this.getHighScore();

        if (score > currentHighScore) {
            localStorage.setItem(this.storageKey, String(score));
            return true;
        }

        return false;
    }

    resetHighScore() {
        localStorage.removeItem(this.storageKey);
    }
}
