
export class DifficultyState {
    constructor(ctx, canvas, onSelectDifficulty, onBack) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.onSelectDifficulty = onSelectDifficulty;
        this.onBack = onBack;

        this.options = [
            { name: "EASY", value: "easy", color: "#22c55e" },
            { name: "NORMAL", value: "normal", color: "#38bdf8" },
            { name: "HARD", value: "hard", color: "#fb7185" }
        ];

        this.selectedIndex = 1;
    }

    enter() {
        console.log("Difficulty State: Entered");
    }

    update() {
        // Wait for keyboard input.
    }

    draw() {
        const ctx = this.ctx;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.textAlign = "center";

        ctx.font = "bold 46px Arial";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("SELECT DIFFICULTY", centerX, centerY - 120);

        this.options.forEach((option, index) => {
            const y = centerY - 30 + index * 65;
            const selected = index === this.selectedIndex;

            ctx.font = selected ? "bold 30px Arial" : "24px Arial";
            ctx.fillStyle = selected ? option.color : "#94a3b8";

            ctx.fillText(
                `${selected ? "▶ " : ""}${option.name}`,
                centerX,
                y
            );
        });

        ctx.font = "17px Arial";
        ctx.fillStyle = "#cbd5e1";
        ctx.fillText(
            "UP / DOWN TO SELECT   •   ENTER TO CONFIRM",
            centerX,
            centerY + 190
        );

        ctx.fillStyle = "#94a3b8";
        ctx.fillText("ESC TO RETURN", centerX, centerY + 225);

        ctx.textAlign = "left";
    }

    handleKeyDown(event) {
        if (event.key === "ArrowUp") {
            this.selectedIndex =
                (this.selectedIndex - 1 + this.options.length) %
                this.options.length;
        }

        if (event.key === "ArrowDown") {
            this.selectedIndex =
                (this.selectedIndex + 1) % this.options.length;
        }

        if (event.key === "Enter") {
            const selected = this.options[this.selectedIndex];
            this.onSelectDifficulty(selected.value);
        }

        if (event.key === "Escape") {
            this.onBack();
        }
    }

    exit() {
        console.log("Difficulty State: Exited");
    }
}
