
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ============================
// BALL
// ============================

const ball = {
    x: 450,
    y: 250,
    radius: 12,
    speedX: 5,
    speedY: 3
};

// ============================
// PLAYER PADDLE
// ============================

const paddle = {
    x: 30,
    y: 200,
    width: 15,
    height: 100,
    speed: 7
};

// ============================
// COMPUTER PADDLE
// ============================

const opponent = {
    x: canvas.width - 45,
    y: 200,
    width: 15,
    height: 100,
    speed: 4
};

// ============================
// KEYBOARD INPUT
// ============================

const keys = {
    ArrowUp: false,
    ArrowDown: false
};

document.addEventListener("keydown", (event) => {
    if (event.key in keys) {
        keys[event.key] = true;
        event.preventDefault();
    }
});

document.addEventListener("keyup", (event) => {
    if (event.key in keys) {
        keys[event.key] = false;
    }
});

// ============================
// PADDLE COLLISION
// ============================

function checkCollision(currentPaddle) {

    const hit =
        ball.x + ball.radius >= currentPaddle.x &&
        ball.x - ball.radius <= currentPaddle.x + currentPaddle.width &&
        ball.y + ball.radius >= currentPaddle.y &&
        ball.y - ball.radius <= currentPaddle.y + currentPaddle.height;

    if (!hit) return;

    // Prevent repeated collision
    if (
        currentPaddle === paddle && ball.speedX >= 0
    ) return;

    if (
        currentPaddle === opponent && ball.speedX <= 0
    ) return;

    // Push ball outside paddle
    if (currentPaddle === paddle) {
        ball.x = currentPaddle.x + currentPaddle.width + ball.radius;
    } else {
        ball.x = currentPaddle.x - ball.radius;
    }

    // Reverse ball direction
    ball.speedX *= -1;

    // Calculate bounce angle
    const center = currentPaddle.y + currentPaddle.height / 2;
    const hitPosition = (ball.y - center) / (currentPaddle.height / 2);

    ball.speedY = hitPosition * 5;
}

// ============================
// UPDATE GAME
// ============================

function update() {

    // Move ball
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Top and bottom collision
    if (ball.y - ball.radius <= 0) {
        ball.y = ball.radius;
        ball.speedY = Math.abs(ball.speedY);
    }

    if (ball.y + ball.radius >= canvas.height) {
        ball.y = canvas.height - ball.radius;
        ball.speedY = -Math.abs(ball.speedY);
    }

    // Player movement
    if (keys.ArrowUp) {
        paddle.y -= paddle.speed;
    }

    if (keys.ArrowDown) {
        paddle.y += paddle.speed;
    }

    paddle.y = Math.max(
        0,
        Math.min(canvas.height - paddle.height, paddle.y)
    );

    // Computer movement
    const opponentCenter = opponent.y + opponent.height / 2;

    if (opponentCenter < ball.y - 10) {
        opponent.y += opponent.speed;
    }

    if (opponentCenter > ball.y + 10) {
        opponent.y -= opponent.speed;
    }

    opponent.y = Math.max(
        0,
        Math.min(canvas.height - opponent.height, opponent.y)
    );

    // Paddle collisions
    checkCollision(paddle);
    checkCollision(opponent);

    // Reset ball when it passes a paddle
    if (ball.x + ball.radius < 0 || ball.x - ball.radius > canvas.width) {
        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;
        ball.speedX = ball.x < 0 ? 5 : -5;
        ball.speedY = 3;
    }
}

// ============================
// DRAW GAME
// ============================

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Middle line
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 10]);

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();

    ctx.setLineDash([]);

    // Left boundary
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.lineTo(5, canvas.height);
    ctx.stroke();

    // Right boundary
    ctx.strokeStyle = "#fb7185";

    ctx.beginPath();
    ctx.moveTo(canvas.width - 5, 0);
    ctx.lineTo(canvas.width - 5, canvas.height);
    ctx.stroke();

    // Ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);

    ctx.fillStyle = "#38bdf8";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 20;
    ctx.fill();

    // Player paddle
    ctx.fillStyle = "#a78bfa";
    ctx.shadowColor = "#a78bfa";

    ctx.fillRect(
        paddle.x,
        paddle.y,
        paddle.width,
        paddle.height
    );

    // Computer paddle
    ctx.fillStyle = "#fb7185";
    ctx.shadowColor = "#fb7185";

    ctx.fillRect(
        opponent.x,
        opponent.y,
        opponent.width,
        opponent.height
    );

    ctx.shadowBlur = 0;
}

// ============================
// GAME LOOP
// ============================

function gameLoop() {
    update();
    draw();

    requestAnimationFrame(gameLoop);
}

gameLoop();
