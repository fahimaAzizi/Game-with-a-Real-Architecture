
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

        const highScore = this.highScoreManager.getHighScore();

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.textAlign = "center";

        // Title
        ctx.font = "bold 64px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 25;
        ctx.fillText("NEON PONG", centerX, centerY - 100);

        ctx.shadowBlur = 0;

        // Subtitle
        ctx.font = "20px Arial";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText(
            "THE CLASSIC ARCADE REIMAGINED",
            centerX,
            centerY - 55
        );

        // High score
        ctx.font = "bold 23px Arial";
        ctx.fillStyle = "#facc15";
        ctx.fillText(
            `PERSONAL BEST: ${highScore}`,
            centerX,
            centerY + 5
        );

        // Start
        ctx.font = "bold 25px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            "PRESS ENTER TO START",
            centerX,
            centerY + 75
        );

        // Controls
        ctx.font = "17px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
            "PLAYER CONTROLS",
            centerX,
            centerY + 135
        );

        ctx.fillStyle = "#cbd5e1";
        ctx.fillText(
            "↑ MOVE UP       ↓ MOVE DOWN",
            centerX,
            centerY + 165
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Menu State: Exited");
    }
}
