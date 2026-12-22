
export class BallTrail {
    constructor(maxPoints = 12) {
        this.points = [];
        this.maxPoints = maxPoints;
    }

    update(ball) {
        this.points.push({
            x: ball.x,
            y: ball.y,
            radius: ball.radius
        });

        if (this.points.length > this.maxPoints) {
            this.points.shift();
        }
    }

    draw(ctx, color = "#38bdf8") {
        this.points.forEach((point, index) => {
            const progress = (index + 1) / this.points.length;

            ctx.beginPath();
            ctx.arc(
                point.x,
                point.y,
                point.radius * progress,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = color;
            ctx.globalAlpha = progress * 0.35;
            ctx.shadowColor = color;
            ctx.shadowBlur = 12;
            ctx.fill();
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    clear() {
        this.points = [];
    }
}
