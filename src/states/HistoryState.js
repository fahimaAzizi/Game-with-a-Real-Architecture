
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

        ctx.font = "bold 38px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 15;
        ctx.fillText("MATCH HISTORY", centerX, 65);
        ctx.shadowBlur = 0;

        const history = this.historyManager.getHistory();

        ctx.font = "17px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText(
            `TOTAL MATCHES: ${history.length}`,
            centerX,
            105
        );

        if (history.length === 0) {
            ctx.font = "22px Arial";
            ctx.fillStyle = "#ffffff";
            ctx.fillText(
                "No matches recorded yet.",
                centerX,
                240
            );
        } else {
            const visibleMatches = history.slice(0, 6);

            visibleMatches.forEach((match, index) => {
                const y = 155 + index * 48;

                const date = new Date(match.date).toLocaleDateString();

                ctx.textAlign = "left";
                ctx.font = "15px Arial";
                ctx.fillStyle = "#cbd5e1";

                ctx.fillText(
                    `${index + 1}. ${date}`,
                    90,
                    y
                );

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

        ctx.textAlign = "center";
        ctx.font = "bold 17px Arial";
        ctx.fillStyle = "#38bdf8";

        ctx.fillText(
            "PRESS ESC TO RETURN",
            centerX,
            this.canvas.height - 35
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Match History: Exited");
    }
}
