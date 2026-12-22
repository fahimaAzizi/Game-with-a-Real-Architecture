
import { Particle } from "./Particle.js";

export class ParticleSystem {
    constructor() {
        this.particles = [];
        this.maxParticles = 300;
    }

    createBurst(x, y, color, count = 15) {
        for (let i = 0; i < count; i++) {
            if (this.particles.length >= this.maxParticles) {
                break;
            }

            this.particles.push(
                new Particle(x, y, color)
            );
        }
    }

    update() {
        this.particles.forEach(particle => {
            particle.update();
        });

        this.particles = this.particles.filter(
            particle => !particle.isDead()
        );
    }

    draw(ctx) {
        this.particles.forEach(particle => {
            particle.draw(ctx);
        });
    }

    clear() {
        this.particles = [];
    }
}
