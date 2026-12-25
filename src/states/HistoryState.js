
export class HistoryState {
    constructor(ctx, canvas, historyManager, onBack) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.historyManager = historyManager;
        this.onBack = onBack;
    }

    enter() {
        console.log("Match History: Entered");
    }

    update() {}

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.textAlign = "center";

        const history = this.historyManager.getHistory();

        const total = history.length;
        const playerWins = this.historyManager.getPlayerWins();
        const computerWins = this.historyManager.getComputerWins();

        const winRate = total > 0
            ? ((playerWins / total) * 100).toFixed(1)
            : "0.0";

        // Title
        ctx.font = "bold 38px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 15;
        ctx.fillText("MATCH HISTORY", centerX, 55);
        ctx.shadowBlur = 0;

        // Summary
        ctx.font = "17px Arial";
        ctx.fillStyle = "#ffffff";

        ctx.fillText(`MATCHES: ${total}`, 170, 105);
        ctx.fillText(`WINS: ${playerWins}`, 390, 105);
        ctx.fillText(`LOSSES: ${computerWins}`, 590, 105);

        ctx.fillStyle = "#4ade80";
        ctx.fillText(`WIN RATE: ${winRate}%`, centerX, 140);

        // Match list
        ctx.font = "bold 15px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.textAlign = "left";
        ctx.fillText("DATE", 90, 185);

        ctx.textAlign = "center";
        ctx.fillText("RESULT", centerX, 185);

        ctx.textAlign = "right";
        ctx.fillText("SCORE", this.canvas.width - 90, 185);

        if (total === 0) {
            ctx.textAlign = "center";
            ctx.font = "21px Arial";
            ctx.fillStyle = "#ffffff";
            ctx.fillText("No matches recorded yet.", centerX, 250);
        } else {
            history.slice(0, 5).forEach((match, index) => {
                const y = 225 + index * 43;
                const date = new Date(match.date).toLocaleDateString();

                ctx.textAlign = "left";
                ctx.font = "15px Arial";
                ctx.fillStyle = "#cbd5e1";
                ctx.fillText(date, 90, y);

                ctx.textAlign = "center";
                ctx.fillStyle =
                    match.winner === "PLAYER" ? "#4ade80" : "#fb7185";

                ctx.fillText(
                    match.winner === "PLAYER" ? "WIN" : "LOSS",
                    centerX,
                    y
                );

                ctx.textAlign = "right";
                ctx.fillStyle = "#ffffff";

                ctx.fillText(
                    `${match.playerScore} - ${match.opponentScore}`,
                    this.canvas.width - 90,
                    y
                );
            });
        }

        // Footer
        ctx.textAlign = "center";
        ctx.font = "bold 17px Arial";
        ctx.fillStyle = "#38bdf8";

        ctx.fillText(
            "PRESS ESC TO RETURN",
            centerX,
            this.canvas.height - 30
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Match History: Exited");
    }
}
