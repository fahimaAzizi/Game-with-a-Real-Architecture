
import { Ball } from "./objects/Ball.js";
import { Paddle } from "./objects/Paddle.js";

// ============================
// CANVAS
// ============================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ============================
// CREATE GAME OBJECTS
// ============================

const ball = new Ball(canvas);

const player = new Paddle(
    30, 200, 15, 100, 7, "#a78bfa"
);

const opponent = new Paddle(
    canvas.width - 45, 200, 15, 100, 4, "#fb7185"
);

// ============================
// SCORE SYSTEM
// ============================

let playerScore = 0;
let opponentScore = 0;

const winningScore = 5;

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
// COLLISION DETECTION
// ============================

function checkCollision(paddle) {

    const hit =
        ball.x + ball.radius >= paddle.x &&
        ball.x - ball.radius <= paddle.x + paddle.width &&
        ball.y + ball.radius >= paddle.y &&
        ball.y - ball.radius <= paddle.y + paddle.height;

    if (!hit) return;

    if (paddle === player && ball.speedX >= 0) return;
    if (paddle === opponent && ball.speedX <= 0) return;

    // Push ball outside paddle
    if (paddle === player) {
        ball.x = paddle.x + paddle.width + ball.radius;
    } else {
        ball.x = paddle.x - ball.radius;
    }

    ball.speedX *= -1;

    const center = paddle.y + paddle.height / 2;

    const hitPosition =
        (ball.y - center) / (paddle.height / 2);

    ball.speedY = hitPosition * 5;
}

// ============================
// UPDATE GAME
// ============================

function update() {

    if (
        playerScore >= winningScore ||
        opponentScore >= winningScore
    ) return;

    ball.update();

    player.movePlayer(keys, canvas.height);

    opponent.followBall(ball, canvas.height);

    checkCollision(player);
    checkCollision(opponent);

    // Player scores
    if (ball.x - ball.radius > canvas.width) {
        playerScore++;
        ball.reset(-1);
    }

    // Computer scores
    if (ball.x + ball.radius < 0) {
        opponentScore++;
        ball.reset(1);
    }
}

// ============================
// DRAW SCOREBOARD
// ============================

function drawScoreboard() {

    ctx.textAlign = "center";
    ctx.font = "bold 42px Arial";

    ctx.fillStyle = "#38bdf8";
    ctx.fillText(playerScore, canvas.width / 2 - 70, 55);

    ctx.fillStyle = "#fb7185";
    ctx.fillText(opponentScore, canvas.width / 2 + 70, 55);

    ctx.font = "14px Arial";
    ctx.fillStyle = "#94a3b8";

    ctx.fillText("PLAYER", canvas.width / 2 - 70, 80);
    ctx.fillText("COMPUTER", canvas.width / 2 + 70, 80);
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

    // Scoreboard
    drawScoreboard();

    // Game objects
    ball.draw(ctx);
    player.draw(ctx);
    opponent.draw(ctx);

    // Winner
    if (
        playerScore >= winningScore ||
        opponentScore >= winningScore
    ) {

        const winner =
            playerScore >= winningScore
                ? "PLAYER WINS!"
                : "COMPUTER WINS!";

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 38px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            winner,
            canvas.width / 2,
            canvas.height / 2
        );
    }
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
