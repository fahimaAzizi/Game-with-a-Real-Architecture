
export class Paddle {
    constructor(x, y, width, height, speed, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
    }

    movePlayer(keys, canvasHeight, deltaTime = 1 / 60) {
        const step = this.speed * deltaTime;

        if (keys.ArrowUp) {
            this.y -= step;
        }

        if (keys.ArrowDown) {
            this.y += step;
        }

        this.keepInsideCanvas(canvasHeight);
    }

    moveAI(ball, canvasHeight, deltaTime = 1 / 60) {
        const step = this.speed * deltaTime;
        const paddleCenter = this.y + this.height / 2;

        if (paddleCenter < ball.y - 10) {
            this.y += step;
        }

        if (paddleCenter > ball.y + 10) {
            this.y -= step;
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
