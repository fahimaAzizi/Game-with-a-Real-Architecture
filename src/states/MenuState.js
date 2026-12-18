
export class MenuState {
    constructor(ctx, canvas, onStart) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.onStart = onStart;
    }

    enter() {
        console.log("Menu State: Entered");
    }

    update() {
        // Menu waits for the player to start.
    }

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.textAlign = "center";

        // Game title
        ctx.font = "bold 64px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 25;
        ctx.fillText("NEON PONG", centerX, centerY - 90);

        // Subtitle
        ctx.shadowBlur = 0;
        ctx.font = "20px Arial";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText("THE CLASSIC ARCADE REIMAGINED", centerX, centerY - 45);

        // Start instruction
        ctx.font = "bold 25px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText("PRESS ENTER TO START", centerX, centerY + 35);

        // Controls
        ctx.font = "17px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("PLAYER CONTROLS", centerX, centerY + 100);

        ctx.fillStyle = "#cbd5e1";
        ctx.fillText("↑  Move Up     ↓  Move Down", centerX, centerY + 130);

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Menu State: Exited");
    }
}
