
export class HighScoreManager {
    constructor(storageKey = "neonPongHighScore") {
        this.storageKey = storageKey;
    }

    getHighScore() {
        try {
            const savedScore = localStorage.getItem(this.storageKey);

            if (savedScore === null) {
                return 0;
            }

            const score = Number(savedScore);

            return Number.isFinite(score) && score >= 0
                ? score
                : 0;
        } catch (error) {
            console.error("Could not load high score:", error);
            return 0;
        }
    }

    saveScore(score) {
        if (!Number.isFinite(score) || score < 0) {
            throw new Error(
                "Score must be a valid non-negative number."
            );
        }

        const currentHighScore = this.getHighScore();

        if (score > currentHighScore) {
            try {
                localStorage.setItem(
                    this.storageKey,
                    String(score)
                );

                return true;
            } catch (error) {
                console.error("Could not save high score:", error);
            }
        }

        return false;
    }

    resetHighScore() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error("Could not reset high score:", error);
            return false;
        }
    }
}
