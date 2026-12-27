
export class HistoryState {
    constructor(ctx, canvas, historyManager, onBack) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.historyManager = historyManager;
        this.onBack = onBack;
        this.confirmClear = false;
    }

    // Draw reusable dashboard panels
    drawPanel(ctx, x, y, width, height) {
        ctx.save();

        ctx.fillStyle = "#111d35";
        ctx.strokeStyle = "#263b5e";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.roundRect(x, y, width, height, 12);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }

    // Draw difficulty win-rate chart
    drawDifficultyChart(ctx, stats) {
        const chartX = 405;
        const chartY = 185;
        const chartWidth = 350;
        const barHeight = 22;
        const gap = 38;

        stats.forEach((item, index) => {
            const y = chartY + index * gap;

            const percentage = Math.max(
                0,
                Math.min(100, item.winRate)
            );

            ctx.textAlign = "right";
            ctx.font = "bold 13px Arial";
            ctx.fillStyle = "#cbd5e1";

            ctx.fillText(
                item.difficulty.toUpperCase(),
                chartX - 15,
                y + 16
            );

            ctx.fillStyle = "#25334d";
            ctx.fillRect(
                chartX,
                y,
                chartWidth,
                barHeight
            );

            ctx.fillStyle = "#38bdf8";
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 8;

            ctx.fillRect(
                chartX,
                y,
                chartWidth * percentage / 100,
                barHeight
            );

            ctx.shadowBlur = 0;

            ctx.textAlign = "left";
            ctx.fillStyle = "#ffffff";

            ctx.fillText(
                `${item.winRate}%`,
                chartX + chartWidth + 10,
                y + 16
            );
        });
    }

    // Draw career summary
    drawSummary(ctx, totalMatches, wins, losses, winRate) {
        this.drawPanel(ctx, 55, 55, 790, 65);

        const summary = [
            ["MATCHES", totalMatches],
            ["WINS", wins],
            ["LOSSES", losses],
            ["WIN RATE", `${winRate}%`]
        ];

        summary.forEach((item, index) => {
            const x = 150 + index * 200;

            ctx.textAlign = "center";

            ctx.fillStyle = "#94a3b8";
            ctx.font = "bold 12px Arial";
            ctx.fillText(item[0], x, 80);

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 21px Arial";
            ctx.fillText(String(item[1]), x, 106);
        });
    }

    // Draw player profile
    drawProfile(ctx, totalMatches, wins, losses, winRate, bestDifficulty) {
        this.drawPanel(ctx, 55, 135, 300, 175);

        ctx.textAlign = "center";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 18px Arial";
        ctx.fillText("PLAYER PROFILE", 205, 165);

        const rows = [
            ["Total matches", totalMatches],
            ["Career wins", wins],
            ["Career losses", losses],
            ["Overall win rate", `${winRate}%`],
            [
                "Best difficulty",
                bestDifficulty
                    ? bestDifficulty.difficulty.toUpperCase()
                    : "N/A"
            ]
        ];

        rows.forEach((item, index) => {
            const y = 195 + index * 22;

            ctx.textAlign = "left";
            ctx.font = "13px Arial";
            ctx.fillStyle = "#94a3b8";
            ctx.fillText(item[0], 80, y);

            ctx.textAlign = "right";
            ctx.font = "bold 13px Arial";
            ctx.fillStyle = "#ffffff";
            ctx.fillText(String(item[1]), 330, y);
        });
    }

    // Draw difficulty statistics
    drawDifficultySection(ctx, difficultyStats) {
        this.drawPanel(ctx, 375, 135, 470, 175);

        ctx.textAlign = "center";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 18px Arial";
        ctx.fillText("DIFFICULTY WIN RATE", 610, 165);

        this.drawDifficultyChart(ctx, difficultyStats);
    }

    // Draw recent match history
    drawRecentMatches(ctx, history) {
        this.drawPanel(ctx, 55, 325, 790, 115);

        ctx.textAlign = "center";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 17px Arial";
        ctx.fillText("RECENT MATCHES", 450, 351);

        ctx.textAlign = "left";
        ctx.font = "bold 12px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText("DATE", 80, 375);
        ctx.fillText("RESULT", 300, 375);
        ctx.fillText("DIFFICULTY", 490, 375);
        ctx.fillText("SCORE", 730, 375);

        if (history.length === 0) {
            ctx.textAlign = "center";
            ctx.fillStyle = "#94a3b8";
            ctx.font = "14px Arial";
            ctx.fillText("No matches played yet.", 450, 410);
            return;
        }

        history.slice(0, 2).forEach((match, index) => {
            const y = 400 + index * 22;

            const date = new Date(match.date).toLocaleDateString();

            ctx.textAlign = "left";
            ctx.font = "12px Arial";

            ctx.fillStyle = "#ffffff";
            ctx.fillText(date, 80, y);

            ctx.fillStyle = match.winner === "PLAYER"
                ? "#22c55e"
                : "#f87171";

            ctx.fillText(match.winner, 300, y);

            ctx.fillStyle = "#cbd5e1";

            ctx.fillText(
                (match.difficulty || "normal").toUpperCase(),
                490,
                y
            );

            ctx.fillText(
                `${match.playerScore} - ${match.opponentScore}`,
                730,
                y
            );
        });
    }

    // Main dashboard drawing
    draw(ctx) {
        const history = this.historyManager.getHistory();

        const totalMatches = history.length;
        const wins = this.historyManager.getPlayerWins();
        const losses = this.historyManager.getComputerWins();

        const winRate = totalMatches > 0
            ? ((wins / totalMatches) * 100).toFixed(1)
            : "0.0";

        const difficultyStats =
            this.historyManager.getAllDifficultyStats();

        const playedDifficulties =
            difficultyStats.filter(
                item => item.totalMatches > 0
            );

        const bestDifficulty = playedDifficulties.length > 0
            ? [...playedDifficulties].sort(
                (a, b) => b.winRate - a.winRate
            )[0]
            : null;

        ctx.fillStyle = "#0b1224";
        ctx.fillRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        ctx.textAlign = "center";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 30px Arial";
        ctx.fillText("PLAYER DASHBOARD", 450, 40);

        this.drawSummary(
            ctx,
            totalMatches,
            wins,
            losses,
            winRate
        );

        this.drawProfile(
            ctx,
            totalMatches,
            wins,
            losses,
            winRate,
            bestDifficulty
        );

        this.drawDifficultySection(
            ctx,
            difficultyStats
        );

        this.drawRecentMatches(ctx, history);

        ctx.textAlign = "center";
        ctx.font = "13px Arial";
        ctx.fillStyle = "#94a3b8";

        if (this.confirmClear) {
            ctx.fillStyle = "#fbbf24";

            ctx.fillText(
                "Clear all history? Press Y to confirm or N to cancel.",
                450,
                470
            );
        } else {
            ctx.fillText(
                "C: Clear History     ESC: Return to Menu",
                450,
                470
            );
        }
    }

    // Keyboard controls
    handleKeyDown(event) {
        const key = event.key.toLowerCase();

        if (this.confirmClear) {
            if (key === "y") {
                this.historyManager.clearHistory();
                this.confirmClear = false;
            } else if (key === "n" || event.key === "Escape") {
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

    update() {
        // Dashboard does not need continuous updates.
    }

    enter() {
        this.confirmClear = false;
    }

    exit() {
        this.confirmClear = false;
    }
}
