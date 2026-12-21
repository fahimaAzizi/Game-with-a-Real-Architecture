
export class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;

        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;

        this.radius = Math.random() * 3 + 2;
        this.life = 1;
        this.decay = Math.random() * 0.025 + 0.015;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        this.speedX *= 0.98;
        this.speedY *= 0.98;

        this.life -= this.decay;
    }

    draw(ctx) {
        if (this.life <= 0) return;

        ctx.save();

        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
    }

    isDead() {
        return this.life <= 0;
    }
}
