
export class HistoryState {
    constructor(ctx, canvas, historyManager, onBack) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.historyManager = historyManager;
        this.onBack = onBack;

        this.confirmClear = false;
    }

    enter() {
        console.log("Match History: Entered");
    }

    handleKeyDown(event) {
        const key = event.key.toLowerCase();

        if (this.confirmClear) {
            if (key === "y") {
                this.historyManager.clearHistory();
                this.confirmClear = false;
            } else if (key === "n") {
                this.confirmClear = false;
            }

            return;
        }

        if (key === "c") {
            this.confirmClear = true;
        } else if (event.key === "Escape") {
            this.onBack();
        }
    }

    update() {}

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const history = this.historyManager.getHistory();

        const total = history.length;
        const wins = this.historyManager.getPlayerWins();
        const losses = this.historyManager.getComputerWins();

        const winRate = total > 0
            ? ((wins / total) * 100).toFixed(1)
            : "0.0";

        // Title
        ctx.textAlign = "center";
        ctx.font = "bold 34px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 15;
        ctx.fillText("MATCH HISTORY", centerX, 45);
        ctx.shadowBlur = 0;

        // Overall statistics
        ctx.font = "15px Arial";
        ctx.fillStyle = "#ffffff";

        ctx.fillText(`MATCHES: ${total}`, 150, 90);
        ctx.fillText(`WINS: ${wins}`, 350, 90);
        ctx.fillText(`LOSSES: ${losses}`, 550, 90);

        ctx.fillStyle = "#4ade80";
        ctx.fillText(`WIN RATE: ${winRate}%`, centerX, 120);

        // Difficulty statistics
        const difficultyStats =
            this.historyManager.getAllDifficultyStats();

        const positions = [170, 450, 730];

        difficultyStats.forEach((stats, index) => {
            const x = positions[index];

            ctx.textAlign = "center";
            ctx.font = "bold 17px Arial";
            ctx.fillStyle = "#38bdf8";

            ctx.fillText(
                stats.difficulty.toUpperCase(),
                x,
                165
            );

            ctx.font = "13px Arial";
            ctx.fillStyle = "#cbd5e1";

            ctx.fillText(
                `Matches: ${stats.totalMatches}`,
                x,
                190
            );

            ctx.fillText(
                `Wins: ${stats.wins}  Losses: ${stats.losses}`,
                x,
                212
            );

            ctx.fillStyle = "#4ade80";

            ctx.fillText(
                `Win Rate: ${stats.winRate}%`,
                x,
                234
            );
        });

        // Recent match heading
        ctx.font = "bold 15px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.textAlign = "left";
        ctx.fillText("DATE", 90, 280);

        ctx.textAlign = "center";
        ctx.fillText("RESULT", 400, 280);

        ctx.fillText("DIFFICULTY", 570, 280);

        ctx.textAlign = "right";
        ctx.fillText("SCORE", 810, 280);

        // Recent matches
        if (total === 0) {
            ctx.textAlign = "center";
            ctx.font = "20px Arial";
            ctx.fillStyle = "#ffffff";

            ctx.fillText(
                "No matches recorded yet.",
                centerX,
                330
            );
        } else {
            history.slice(0, 4).forEach((match, index) => {
                const y = 320 + index * 38;

                ctx.font = "14px Arial";

                ctx.textAlign = "left";
                ctx.fillStyle = "#cbd5e1";

                ctx.fillText(
                    new Date(match.date).toLocaleDateString(),
                    90,
                    y
                );

                ctx.textAlign = "center";

                ctx.fillStyle =
                    match.winner === "PLAYER"
                        ? "#4ade80"
                        : "#fb7185";

                ctx.fillText(
                    match.winner === "PLAYER" ? "WIN" : "LOSS",
                    400,
                    y
                );

                ctx.fillStyle = "#cbd5e1";

                ctx.fillText(
                    (match.difficulty || "Unknown").toUpperCase(),
                    570,
                    y
                );

                ctx.textAlign = "right";
                ctx.fillStyle = "#ffffff";

                ctx.fillText(
                    `${match.playerScore} - ${match.opponentScore}`,
                    810,
                    y
                );
            });
        }

        // Footer
        ctx.textAlign = "center";
        ctx.font = "bold 15px Arial";

        if (this.confirmClear) {
            ctx.fillStyle = "#fb7185";
            ctx.fillText(
                "CLEAR ALL HISTORY? PRESS Y TO CONFIRM OR N TO CANCEL",
                centerX,
                450
            );
        } else {
            ctx.fillStyle = "#facc15";
            ctx.fillText(
                "PRESS C TO CLEAR HISTORY",
                centerX,
                450
            );
        }

        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
            "PRESS ESC TO RETURN",
            centerX,
            480
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Match History: Exited");
    }
}
