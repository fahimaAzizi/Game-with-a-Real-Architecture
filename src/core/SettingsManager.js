
export class SettingsManager {
    constructor(storageKey = "neonPongSettings") {
        this.storageKey = storageKey;

        this.defaults = {
            soundEnabled: true,
            difficulty: "normal",
            winningScore: 5
        };

        this.settings = this.load();
    }

    load() {
        try {
            const saved = localStorage.getItem(this.storageKey);

            if (!saved) {
                return { ...this.defaults };
            }

            const parsed = JSON.parse(saved);

            return {
                soundEnabled:
                    typeof parsed.soundEnabled === "boolean"
                        ? parsed.soundEnabled
                        : true,

                difficulty:
                    ["easy", "normal", "hard"].includes(parsed.difficulty)
                        ? parsed.difficulty
                        : "normal",

                winningScore:
                    Number.isInteger(parsed.winningScore) &&
                    parsed.winningScore >= 1 &&
                    parsed.winningScore <= 21
                        ? parsed.winningScore
                        : 5
            };
        } catch (error) {
            console.error("Settings loading failed:", error);
            return { ...this.defaults };
        }
    }

    save() {
        try {
            localStorage.setItem(
                this.storageKey,
                JSON.stringify(this.settings)
            );
            return true;
        } catch (error) {
            console.error("Settings saving failed:", error);
            return false;
        }
    }

    getSettings() {
        return { ...this.settings };
    }

    setSoundEnabled(enabled) {
        this.settings.soundEnabled = Boolean(enabled);
        return this.save();
    }

    setDifficulty(difficulty) {
        if (!["easy", "normal", "hard"].includes(difficulty)) {
            throw new Error("Invalid difficulty.");
        }

        this.settings.difficulty = difficulty;
        return this.save();
    }

    setWinningScore(score) {
        if (!Number.isInteger(score) || score < 1 || score > 21) {
            throw new Error("Invalid winning score.");
        }

        this.settings.winningScore = score;
        return this.save();
    }

    resetSettings() {
        this.settings = { ...this.defaults };
        return this.save();
    }
}
