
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
            playerHits: match.playerHits,
            computerHits: match.computerHits,
            totalRallies: match.totalRallies,
            difficulty: match.difficulty ?? "normal",
            date: new Date().toISOString()
        };

        history.unshift(newMatch);

        const limitedHistory = history.slice(0, this.maxMatches);

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(limitedHistory)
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
}
