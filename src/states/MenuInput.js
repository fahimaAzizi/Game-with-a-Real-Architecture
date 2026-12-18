
export class MenuInput {
    constructor(onStart) {
        this.onStart = onStart;
        this.handleKeyDown = this.handleKeyDown.bind(this);

        window.addEventListener("keydown", this.handleKeyDown);
    }

    handleKeyDown(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            this.onStart();
        }
    }

    destroy() {
        window.removeEventListener("keydown", this.handleKeyDown);
    }
}
