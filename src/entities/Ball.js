
export class Ball {
    constructor(canvas) {
        this.canvas = canvas;
        this.radius = 12;
        this.baseSpeedX = 300;
        this.baseSpeedY = 180;
        this.reset(1);
    }

    reset(direction = 1) {
        this.x = this.canvas.width / 2;
        this.y = this.canvas.height / 2;
        this.speedX = this.baseSpeedX * direction;
        this.speedY =
            (Math.random() < 0.5 ? 1 : -1) * this.baseSpeedY;
    }

    update(deltaTime = 1 / 60) {
        this.x += this.speedX * deltaTime;
        this.y += this.speedY * deltaTime;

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
