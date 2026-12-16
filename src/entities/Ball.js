
export class Ball {
    constructor(canvas) {
        this.canvas = canvas;
        this.radius = 12;
        this.reset(1);
    }

    reset(direction = 1) {
        this.x = this.canvas.width / 2;
        this.y = this.canvas.height / 2;
        this.speedX = 5 * direction;
        this.speedY = Math.random() < 0.5 ? 3 : -3;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off the top and bottom walls.
        if (this.y - this.radius <= 0) {
            this.y = this.radius;
            this.speedY = Math.abs(this.speedY);
        }

        if (this.y + this.radius >= this.canvas.height) {
            this.y = this.canvas.height - this.radius;
            this.speedY = -Math.abs(this.speedY);
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 20;
        ctx.fill();

        ctx.shadowBlur = 0;
    }
}
