
export class MatchHistoryManager {
    constructor(storageKey = "neonPongMatchHistory") {
        this.storageKey = storageKey;
        this.maxMatches = 20;
    }

    getHistory() {
        try {
            const savedHistory = localStorage.getItem(this.storageKey);

            if (!savedHistory) return [];

            const history = JSON.parse(savedHistory);

            return Array.isArray(history) ? history : [];
        } catch (error) {
            console.error("Could not load match history:", error);
            return [];
        }
    }

    saveMatch(match) {
        const history = this.getHistory();

        const newMatch = {
            id: Date.now(),
            winner: match.winner,
            playerScore: match.playerScore,
            opponentScore: match.opponentScore,
            playerHits: match.playerHits ?? 0,
            computerHits: match.computerHits ?? 0,
            totalRallies: match.totalRallies ?? 0,
            difficulty: match.difficulty ?? "normal",
            date: new Date().toISOString()
        };

        history.unshift(newMatch);

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(history.slice(0, this.maxMatches))
        );

        return newMatch;
    }

    clearHistory() {
        localStorage.removeItem(this.storageKey);
    }

    getTotalMatches() {
        return this.getHistory().length;
    }

    getPlayerWins() {
        return this.getHistory().filter(
            match => match.winner === "PLAYER"
        ).length;
    }

    getComputerWins() {
        return this.getHistory().filter(
            match => match.winner === "COMPUTER"
        ).length;
    }

    getMatchesByDifficulty(difficulty) {
        return this.getHistory().filter(
            match => match.difficulty === difficulty
        );
    }

    getDifficultyStats(difficulty) {
        const matches = this.getMatchesByDifficulty(difficulty);

        const totalMatches = matches.length;

        const wins = matches.filter(
            match => match.winner === "PLAYER"
        ).length;

        const losses = matches.filter(
            match => match.winner === "COMPUTER"
        ).length;

        const winRate = totalMatches > 0
            ? (wins / totalMatches) * 100
            : 0;

        return {
            difficulty,
            totalMatches,
            wins,
            losses,
            winRate: Number(winRate.toFixed(1))
        };
    }

    getAllDifficultyStats() {
        return [
            this.getDifficultyStats("easy"),
            this.getDifficultyStats("normal"),
            this.getDifficultyStats("hard")
        ];
    }
}
