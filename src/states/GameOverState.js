
export class GameOverState {
    constructor(ctx, canvas, winner, playerScore, opponentScore, onRestart, onMenu) {
        this.ctx = ctx;
        this.canvas = canvas;

        this.winner = winner;
        this.playerScore = playerScore;
        this.opponentScore = opponentScore;

        this.onRestart = onRestart;
        this.onMenu = onMenu;
    }

    enter() {
        console.log("Game Over State: Entered");
    }

    update() {
        // Wait for player input.
    }

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.textAlign = "center";

        // Game over title
        ctx.font = "bold 52px Arial";
        ctx.fillStyle = "#fb7185";
        ctx.shadowColor = "#fb7185";
        ctx.shadowBlur = 20;
        ctx.fillText("GAME OVER", centerX, centerY - 100);

        ctx.shadowBlur = 0;

        // Winner
        ctx.font = "bold 30px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(`${this.winner} WINS!`, centerX, centerY - 35);

        // Final score
        ctx.font = "24px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            `${this.playerScore}  -  ${this.opponentScore}`,
            centerX,
            centerY + 20
        );

        // Instructions
        ctx.font = "18px Arial";
        ctx.fillStyle = "#cbd5e1";
        ctx.fillText("PRESS ENTER TO PLAY AGAIN", centerX, centerY + 90);

        ctx.fillStyle = "#94a3b8";
        ctx.fillText("PRESS ESC TO RETURN TO MENU", centerX, centerY + 125);

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Game Over State: Exited");
    }
}
