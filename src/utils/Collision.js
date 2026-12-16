
export class Collision {
    static checkPaddle(ball, paddle) {
        return (
            ball.x + ball.radius >= paddle.x &&
            ball.x - ball.radius <= paddle.x + paddle.width &&
            ball.y + ball.radius >= paddle.y &&
            ball.y - ball.radius <= paddle.y + paddle.height
        );
    }

    static resolvePaddle(ball, paddle, direction) {
        if (!this.checkPaddle(ball, paddle)) {
            return false;
        }

        // Prevent repeated collision while moving away.
        if (direction === "left" && ball.speedX >= 0) {
            return false;
        }

        if (direction === "right" && ball.speedX <= 0) {
            return false;
        }

        // Move the ball outside the paddle.
        if (direction === "left") {
            ball.x = paddle.x + paddle.width + ball.radius;
        } else {
            ball.x = paddle.x - ball.radius;
        }

        // Reverse horizontal movement.
        ball.speedX *= -1;

        // Change vertical movement depending on hit position.
        const paddleCenter = paddle.y + paddle.height / 2;
        const hitPosition =
            (ball.y - paddleCenter) / (paddle.height / 2);

        ball.speedY = hitPosition * 5;

        return true;
    }
}
