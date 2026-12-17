
export class GameOverInput {
    constructor(onRestart, onMenu) {
        this.onRestart = onRestart;
        this.onMenu = onMenu;

        this.handleKeyDown = this.handleKeyDown.bind(this);

        window.addEventListener("keydown", this.handleKeyDown);
    }

    handleKeyDown(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            this.onRestart();
        }

        if (event.key === "Escape") {
            event.preventDefault();
            this.onMenu();
        }
    }

    destroy() {
        window.removeEventListener("keydown", this.handleKeyDown);
    }
}
