
export class Paddle {
    constructor(x, y, width, height, speed, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
    }

    movePlayer(keys, canvasHeight) {
        if (keys.ArrowUp) {
            this.y -= this.speed;
        }

        if (keys.ArrowDown) {
            this.y += this.speed;
        }

        this.keepInsideCanvas(canvasHeight);
    }

    moveAI(ball, canvasHeight) {
        const paddleCenter = this.y + this.height / 2;

        if (paddleCenter < ball.y - 10) {
            this.y += this.speed;
        }

        if (paddleCenter > ball.y + 10) {
            this.y -= this.speed;
        }

        this.keepInsideCanvas(canvasHeight);
    }

    keepInsideCanvas(canvasHeight) {
        this.y = Math.max(
            0,
            Math.min(canvasHeight - this.height, this.y)
        );
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;

        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );

        ctx.shadowBlur = 0;
    }
}
