
export class Paddle {
    constructor(x, y, width, height, speed, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;

        this.reactionTimer = 0;
        this.targetY = y + height / 2;
    }

    movePlayer(keys, canvasHeight, deltaTime = 1 / 60) {
        if (keys.ArrowUp) {
            this.y -= this.speed * deltaTime;
        }

        if (keys.ArrowDown) {
            this.y += this.speed * deltaTime;
        }

        this.keepInsideCanvas(canvasHeight);
    }

    moveAI(ball, canvasHeight, deltaTime = 1 / 60) {
        this.reactionTimer -= deltaTime;

        // AI periodically updates its target.
        if (this.reactionTimer <= 0) {
            this.reactionTimer = 0.18;

            const ballMovingTowardAI = ball.speedX > 0;

            if (ballMovingTowardAI) {
                const distance = this.x - ball.x;
                const timeToReach = distance / ball.speedX;

                this.targetY =
                    ball.y + ball.speedY * timeToReach;
            } else {
                // Return toward the center when the ball moves away.
                this.targetY = canvasHeight / 2;
            }

            // Add a little prediction error.
            const difficultyError = this.speed < 200 ? 65 : 30;

            this.targetY +=
                (Math.random() * 2 - 1) * difficultyError;
        }

        const paddleCenter = this.y + this.height / 2;

        if (paddleCenter < this.targetY - 10) {
            this.y += this.speed * deltaTime;
        } else if (paddleCenter > this.targetY + 10) {
            this.y -= this.speed * deltaTime;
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
