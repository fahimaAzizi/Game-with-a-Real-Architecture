
export class PausedState {
    constructor(ctx, canvas, onResume, onMenu) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.onResume = onResume;
        this.onMenu = onMenu;
    }

    enter() {
        console.log("Game Paused");
    }

    update() {
        // Game is paused. No gameplay updates.
    }

    draw() {
        const ctx = this.ctx;

        ctx.fillStyle = "rgba(8, 13, 27, 0.85)";
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.textAlign = "center";

        ctx.font = "bold 60px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 20;
        ctx.fillText(
            "PAUSED",
            this.canvas.width / 2,
            this.canvas.height / 2 - 35
        );

        ctx.shadowBlur = 0;

        ctx.font = "22px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            "PRESS P TO RESUME",
            this.canvas.width / 2,
            this.canvas.height / 2 + 30
        );

        ctx.font = "18px Arial";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText(
            "PRESS ESC TO RETURN TO MENU",
            this.canvas.width / 2,
            this.canvas.height / 2 + 75
        );

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Game Resumed or Left");
    }
}
