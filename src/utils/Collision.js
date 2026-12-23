
export class Collision {
    static resolvePaddle(ball, paddle, side) {
        const overlaps =
            ball.x + ball.radius > paddle.x &&
            ball.x - ball.radius < paddle.x + paddle.width &&
            ball.y + ball.radius > paddle.y &&
            ball.y - ball.radius < paddle.y + paddle.height;

        if (!overlaps) return false;

        // Prevent the ball from getting stuck inside the paddle.
        if (side === "left") {
            if (ball.speedX < 0) {
                ball.x = paddle.x + paddle.width + ball.radius;
            } else {
                return false;
            }
        } else {
            if (ball.speedX > 0) {
                ball.x = paddle.x - ball.radius;
            } else {
                return false;
            }
        }

        // Calculate where the ball hits the paddle.
        const paddleCenter = paddle.y + paddle.height / 2;
        const difference = ball.y - paddleCenter;

        const normalizedHit = Math.max(
            -1,
            Math.min(1, difference / (paddle.height / 2))
        );

        // Convert the hit position into a bounce angle.
        const maxAngle = Math.PI / 3;
        const angle = normalizedHit * maxAngle;

        const currentSpeed = Math.hypot(ball.speedX, ball.speedY);

const MAX_BALL_SPEED = 650;

const speed = Math.min(
    currentSpeed * 1.05,
    MAX_BALL_SPEED
);

        const direction = side === "left" ? 1 : -1;

        ball.speedX = Math.cos(angle) * speed * direction;
        ball.speedY = Math.sin(angle) * speed;

        return true;
    }
}
