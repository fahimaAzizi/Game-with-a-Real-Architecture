
export class MenuState {
    constructor(ctx, canvas, onStart, highScoreManager) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.onStart = onStart;
        this.highScoreManager = highScoreManager;
    }

    enter() {
        console.log("Menu State: Entered");
    }

    update() {}

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Game title
        ctx.textAlign = "center";
        ctx.font = "bold 64px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#0284c7";
        ctx.shadowBlur = 25;

        ctx.fillText("NEON PONG", centerX, centerY - 125);

        ctx.shadowBlur = 0;

        // Subtitle
        ctx.font = "20px Arial";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText("THE ULTIMATE ARCADE CHALLENGE", centerX, centerY - 85);

        // Start instruction
        ctx.font = "bold 24px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText("PRESS ENTER TO PLAY", centerX, centerY - 20);

        // Match history
        ctx.font = "bold 20px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("PRESS H FOR MATCH HISTORY", centerX, centerY + 30);

        // High score
        const highScore = this.highScoreManager.getHighScore();

        ctx.font = "18px Arial";
        ctx.fillStyle = "#facc15";
        ctx.fillText(`YOUR HIGH SCORE: ${highScore}`, centerX, centerY + 85);

        // Controls
        ctx.font = "16px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText("↑ / ↓  MOVE", centerX, centerY + 145);
        ctx.fillText("P  PAUSE  |  M  SOUND ON/OFF", centerX, centerY + 175);

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Menu State: Exited");
    }
}
