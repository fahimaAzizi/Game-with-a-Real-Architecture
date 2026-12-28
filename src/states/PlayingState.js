
import { BallTrail } from "../entities/BallTrail.js";
import { Ball } from "../entities/Ball.js";
import { Paddle } from "../entities/Paddle.js";
import { ParticleSystem } from "../entities/ParticleSystem.js";
import { Collision } from "../utils/Collision.js";

export class PlayingState {
    constructor(
        ctx,
        canvas,
        inputManager,
        onGameOver,
        difficulty = "normal",
        soundManager,
        winningScore = 5
    ) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.inputManager = inputManager;
        this.onGameOver = onGameOver;
        this.soundManager = soundManager;

        this.winningScore = winningScore;
        this.playerScore = 0;
        this.opponentScore = 0;
        this.gameFinished = false;

        this.stats = {
            playerHits: 0,
            computerHits: 0,
            totalRallies: 0
        };

        this.ball = new Ball(canvas);
        this.particles = new ParticleSystem();
        this.ballTrail = new BallTrail(14);

        this.player = new Paddle(
            30, 200, 15, 100, 420, "#a78bfa"
        );

        const aiSpeed = {
            easy: 150,
            normal: 240,
            hard: 330
        };

        this.opponent = new Paddle(
            canvas.width - 45,
            200,
            15,
            100,
            aiSpeed[difficulty] ?? 240,
            "#fb7185"
        );
    }

    enter() {
        console.log("Playing State: Entered");
    }

    update(deltaTime = 1 / 60) {
        if (this.gameFinished) return;

        this.particles.update();

        const hitWall =
            (this.ball.y - this.ball.radius <= 0 &&
                this.ball.speedY < 0) ||
            (this.ball.y + this.ball.radius >= this.canvas.height &&
                this.ball.speedY > 0);

        this.ball.update(deltaTime);
        this.ballTrail.update(this.ball);

        if (hitWall) {
            this.soundManager?.wallHit();

            this.particles.createBurst(
                this.ball.x,
                this.ball.y,
                "#38bdf8",
                12
            );
        }

        this.player.movePlayer(
            this.inputManager.getKeys(),
            this.canvas.height,
            deltaTime
        );

        this.opponent.moveAI(
            this.ball,
            this.canvas.height,
            deltaTime
        );

        const playerHit = Collision.resolvePaddle(
            this.ball,
            this.player,
            "left"
        );

        const opponentHit = Collision.resolvePaddle(
            this.ball,
            this.opponent,
            "right"
        );

        if (playerHit) {
            this.stats.playerHits++;
            this.stats.totalRallies++;

            this.soundManager?.paddleHit();

            this.particles.createBurst(
                this.ball.x,
                this.ball.y,
                "#a78bfa",
                20
            );
        }

        if (opponentHit) {
            this.stats.computerHits++;
            this.stats.totalRallies++;

            this.soundManager?.paddleHit();

            this.particles.createBurst(
                this.ball.x,
                this.ball.y,
                "#fb7185",
                20
            );
        }

        if (this.ball.x - this.ball.radius > this.canvas.width) {
            this.playerScore++;
            this.soundManager?.playerScored();

            this.particles.createBurst(
                this.canvas.width / 2,
                this.canvas.height / 2,
                "#38bdf8",
                35
            );

            this.ball.reset(-1);
            this.ballTrail.clear();
        }

        if (this.ball.x + this.ball.radius < 0) {
            this.opponentScore++;
            this.soundManager?.opponentScored();

            this.particles.createBurst(
                this.canvas.width / 2,
                this.canvas.height / 2,
                "#fb7185",
                35
            );

            this.ball.reset(1);
            this.ballTrail.clear();
        }

        if (
            this.playerScore >= this.winningScore ||
            this.opponentScore >= this.winningScore
        ) {
            this.gameFinished = true;

            const winner =
                this.playerScore >= this.winningScore
                    ? "PLAYER"
                    : "COMPUTER";

            this.onGameOver(
                winner,
                this.playerScore,
                this.opponentScore,
                this.getStatistics()
            );
        }
    }

    getStatistics() {
        return {
            playerHits: this.stats.playerHits,
            computerHits: this.stats.computerHits,
            totalRallies: this.stats.totalRallies,
            playerScore: this.playerScore,
            opponentScore: this.opponentScore
        };
    }

    draw() {
        const ctx = this.ctx;

        ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 10]);

        ctx.beginPath();
        ctx.moveTo(this.canvas.width / 2, 0);
        ctx.lineTo(this.canvas.width / 2, this.canvas.height);
        ctx.stroke();

        ctx.setLineDash([]);

        ctx.textAlign = "center";
        ctx.font = "bold 42px Arial";

        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
            this.playerScore,
            this.canvas.width / 2 - 70,
            55
        );

        ctx.fillStyle = "#fb7185";
        ctx.fillText(
            this.opponentScore,
            this.canvas.width / 2 + 70,
            55
        );

        ctx.font = "14px Arial";
        ctx.fillStyle = "#94a3b8";

        ctx.fillText(
            "PLAYER",
            this.canvas.width / 2 - 70,
            80
        );

        ctx.fillText(
            "COMPUTER",
            this.canvas.width / 2 + 70,
            80
        );

        this.particles.draw(ctx);
        this.ballTrail.draw(ctx);

        this.ball.draw(ctx);
        this.player.draw(ctx);
        this.opponent.draw(ctx);

        ctx.textAlign = "left";
    }

    exit() {
        console.log("Playing State: Exited");
        this.particles.clear();
        this.ballTrail.clear();
    }
}
