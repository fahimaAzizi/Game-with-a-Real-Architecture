
export class MenuState {
    constructor(ctx, canvas, onStart, highScoreManager) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.onStart = onStart;
        this.highScoreManager = highScoreManager;

        this.confirmReset = false;
    }

    enter() {
        this.confirmReset = false;
        console.log("Menu State: Entered");
    }

    update() {}

    handleKeyDown(event) {
        const key = event.key.toLowerCase();

        if (this.confirmReset) {
            if (key === "y") {
                const success = this.highScoreManager.resetHighScore();

                if (success) {
                    console.log("High score reset successfully.");
                }

                this.confirmReset = false;
            } else if (key === "n" || event.key === "Escape") {
                this.confirmReset = false;
            }

            return;
        }

        if (key === "r") {
            this.confirmReset = true;
        }
    }

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.fillStyle = "#0b1224";
        ctx.fillRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        // Game title
        ctx.textAlign = "center";
        ctx.font = "bold 64px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#0284c7";
        ctx.shadowBlur = 25;

        ctx.fillText(
            "NEON PONG",
            centerX,
            centerY - 125
        );

        ctx.shadowBlur = 0;

        // Subtitle
        ctx.font = "20px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText(
            "THE ULTIMATE ARCADE CHALLENGE",
            centerX,
            centerY - 85
        );

        // Play
        ctx.font = "bold 24px Arial";
        ctx.fillStyle = "#ffffff";

        ctx.fillText(
            "PRESS ENTER TO PLAY",
            centerX,
            centerY - 20
        );

        // History
        ctx.font = "bold 20px Arial";
        ctx.fillStyle = "#38bdf8";

        ctx.fillText(
            "PRESS H FOR MATCH HISTORY",
            centerX,
            centerY + 30
        );

        // High score
        const highScore = this.highScoreManager.getHighScore();

        ctx.font = "bold 20px Arial";
        ctx.fillStyle = "#facc15";

        ctx.fillText(
            `YOUR HIGH SCORE: ${highScore}`,
            centerX,
            centerY + 85
        );

        // Reset confirmation
        ctx.font = "bold 16px Arial";

        if (this.confirmReset) {
            ctx.fillStyle = "#fbbf24";

            ctx.fillText(
                "RESET HIGH SCORE? PRESS Y TO CONFIRM OR N TO CANCEL",
                centerX,
                centerY + 120
            );
        } else {
            ctx.fillStyle = "#94a3b8";

            ctx.fillText(
                "R  RESET HIGH SCORE",
                centerX,
                centerY + 120
            );
        }

        // Controls
        ctx.font = "15px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText(
            "↑ / ↓  MOVE",
            centerX,
            centerY + 165
        );

        ctx.fillText(
            "P  PAUSE  |  M  SOUND ON/OFF",
            centerX,
            centerY + 190
        );

        ctx.textAlign = "left";
    }

    exit() {
        this.confirmReset = false;
        console.log("Menu State: Exited");
    }
}
