
export class Ball {

    constructor(canvas) {
        this.canvas = canvas;

        this.x = canvas.width / 2;
        this.y = canvas.height / 2;

        this.radius = 12;
        this.speedX = 5;
        this.speedY = 3;
    }

    update() {

        // Move ball
        this.x += this.speedX;
        this.y += this.speedY;

        // Top boundary
        if (this.y - this.radius <= 0) {
            this.y = this.radius;
            this.speedY = Math.abs(this.speedY);
        }

        // Bottom boundary
        if (this.y + this.radius >= this.canvas.height) {
            this.y = this.canvas.height - this.radius;
            this.speedY = -Math.abs(this.speedY);
        }
    }

    reset(direction) {

        this.x = this.canvas.width / 2;
        this.y = this.canvas.height / 2;

        this.speedX = 5 * direction;
        this.speedY = Math.random() < 0.5 ? 3 : -3;
    }

    draw(ctx) {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#38bdf8";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 20;

        ctx.fill();
        ctx.closePath();

        ctx.shadowBlur = 0;
    }
}
