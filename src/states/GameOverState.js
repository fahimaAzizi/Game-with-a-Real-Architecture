
export class GameOverState {
    constructor(
        ctx,
        canvas,
        winner,
        playerScore,
        opponentScore,
        onRestart,
        onMenu,
        statistics = {}
    ) {
        this.ctx = ctx;
        this.canvas = canvas;

        this.winner = winner;
        this.playerScore = playerScore;
        this.opponentScore = opponentScore;

        this.onRestart = onRestart;
        this.onMenu = onMenu;

        this.statistics = {
            playerHits: statistics.playerHits ?? 0,
            computerHits: statistics.computerHits ?? 0,
            totalRallies: statistics.totalRallies ?? 0
        };
    }

    enter() {
        console.log("Game Over State: Entered");
    }

    update() {}

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        ctx.textAlign = "center";

        // Game over title
        ctx.font = "bold 48px Arial";
        ctx.fillStyle = "#fb7185";
        ctx.shadowColor = "#fb7185";
        ctx.shadowBlur = 20;

        ctx.fillText(
            "GAME OVER",
            centerX,
            centerY - 150
        );

        ctx.shadowBlur = 0;

        // Winner
        ctx.font = "bold 30px Arial";
        ctx.fillStyle = "#38bdf8";

        ctx.fillText(
            `${this.winner} WINS!`,
            centerX,
            centerY - 100
        );

        // Final score
        ctx.font = "bold 32px Arial";
        ctx.fillStyle = "#ffffff";

        ctx.fillText(
            `${this.playerScore}  -  ${this.opponentScore}`,
            centerX,
            centerY - 55
        );

        // Statistics heading
        ctx.font = "bold 21px Arial";
        ctx.fillStyle = "#facc15";

        ctx.fillText(
            "MATCH STATISTICS",
            centerX,
            centerY - 5
        );

        // Statistics
        ctx.font = "18px Arial";
        ctx.fillStyle = "#cbd5e1";

        ctx.fillText(
            `PLAYER HITS: ${this.statistics.playerHits}`,
            centerX,
            centerY + 35
        );

        ctx.fillText(
            `COMPUTER HITS: ${this.statistics.computerHits}`,
            centerX,
            centerY + 70
        );

        ctx.fillText(
            `TOTAL RALLIES: ${this.statistics.totalRallies}`,
            centerX,
            centerY + 105
        );

        // Instructions
        ctx.font = "bold 17px Arial";
        ctx.fillStyle = "#38bdf8";

        ctx.fillText(
            "PRESS ENTER TO PLAY AGAIN",
            centerX,
            centerY + 160
        );

        ctx.fillStyle = "#94a3b8";

        ctx.fillText(
            "PRESS ESC TO RETURN TO MENU",
            centerX,
            centerY + 195
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Game Over State: Exited");
    }
}
