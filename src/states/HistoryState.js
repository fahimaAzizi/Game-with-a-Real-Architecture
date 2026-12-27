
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

    drawPanel(ctx, x, y, width, height, color = "#38bdf8") {
        ctx.save();

        ctx.fillStyle = "#111d35";
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;

        ctx.beginPath();
        ctx.roundRect(x, y, width, height, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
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

        // Background
        ctx.fillStyle = "#0b1224";
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Title
        ctx.textAlign = "center";
        ctx.font = "bold 34px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 18;
        ctx.fillText("MATCH HISTORY", centerX, 42);
        ctx.shadowBlur = 0;

        // Overall summary panel
        this.drawPanel(ctx, 55, 65, 790, 65);

        const summary = [
            { label: "MATCHES", value: total, color: "#38bdf8" },
            { label: "WINS", value: wins, color: "#4ade80" },
            { label: "LOSSES", value: losses, color: "#fb7185" },
            { label: "WIN RATE", value: `${winRate}%`, color: "#facc15" }
        ];

        summary.forEach((item, index) => {
            const x = 150 + index * 200;

            ctx.font = "12px Arial";
            ctx.fillStyle = "#94a3b8";
            ctx.textAlign = "center";
            ctx.fillText(item.label, x, 91);

            ctx.font = "bold 23px Arial";
            ctx.fillStyle = item.color;
            ctx.fillText(String(item.value), x, 116);
        });

        // Difficulty panels
        const difficultyStats =
            this.historyManager.getAllDifficultyStats();

        const panelPositions = [55, 335, 615];

        difficultyStats.forEach((stats, index) => {
            const x = panelPositions[index];

            this.drawPanel(ctx, x, 145, 230, 115);

            ctx.textAlign = "center";
            ctx.font = "bold 18px Arial";
            ctx.fillStyle = "#38bdf8";

            ctx.fillText(
                stats.difficulty.toUpperCase(),
                x + 115,
                174
            );

            ctx.font = "14px Arial";
            ctx.fillStyle = "#cbd5e1";

            ctx.fillText(
                `Matches: ${stats.totalMatches}`,
                x + 115,
                203
            );

            ctx.fillText(
                `Wins: ${stats.wins}  Losses: ${stats.losses}`,
                x + 115,
                225
            );

            ctx.fillStyle = "#4ade80";

            ctx.fillText(
                `Win Rate: ${stats.winRate}%`,
                x + 115,
                246
            );
        });

        // Recent match panel
        this.drawPanel(ctx, 55, 275, 790, 160);

        ctx.textAlign = "center";
        ctx.font = "bold 17px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("RECENT MATCHES", centerX, 301);

        ctx.font = "bold 13px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.textAlign = "left";
        ctx.fillText("DATE", 85, 327);

        ctx.textAlign = "center";
        ctx.fillText("RESULT", 365, 327);
        ctx.fillText("DIFFICULTY", 555, 327);

        ctx.textAlign = "right";
        ctx.fillText("SCORE", 815, 327);

        if (total === 0) {
            ctx.textAlign = "center";
            ctx.font = "17px Arial";
            ctx.fillStyle = "#cbd5e1";

            ctx.fillText(
                "No matches recorded yet.",
                centerX,
                380
            );
        } else {
            history.slice(0, 3).forEach((match, index) => {
                const y = 355 + index * 30;

                ctx.font = "13px Arial";

                ctx.textAlign = "left";
                ctx.fillStyle = "#cbd5e1";

                ctx.fillText(
                    new Date(match.date).toLocaleDateString(),
                    85,
                    y
                );

                ctx.textAlign = "center";
                ctx.fillStyle =
                    match.winner === "PLAYER"
                        ? "#4ade80"
                        : "#fb7185";

                ctx.fillText(
                    match.winner === "PLAYER" ? "WIN" : "LOSS",
                    365,
                    y
                );

                ctx.fillStyle = "#cbd5e1";

                ctx.fillText(
                    (match.difficulty || "Unknown").toUpperCase(),
                    555,
                    y
                );

                ctx.textAlign = "right";
                ctx.fillStyle = "#ffffff";

                ctx.fillText(
                    `${match.playerScore} - ${match.opponentScore}`,
                    815,
                    y
                );
            });
        }

        // Footer
        ctx.textAlign = "center";
        ctx.font = "bold 14px Arial";

        if (this.confirmClear) {
            ctx.fillStyle = "#fb7185";
            ctx.fillText(
                "CLEAR ALL HISTORY? PRESS Y TO CONFIRM OR N TO CANCEL",
                centerX,
                460
            );
        } else {
            ctx.fillStyle = "#facc15";
            ctx.fillText(
                "PRESS C TO CLEAR HISTORY",
                centerX,
                460
            );
        }

        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
            "PRESS ESC TO RETURN",
            centerX,
            485
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Match History: Exited");
    }
}
