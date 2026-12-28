
export class InputManager {
    constructor() {
        this.keys = {
            ArrowUp: false,
            ArrowDown: false
        };

        this.touchButtons = {
            up: document.getElementById("moveUp"),
            down: document.getElementById("moveDown")
        };

        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.handleKeyUp = this.handleKeyUp.bind(this);

        this.handleUpStart = () => {
            this.keys.ArrowUp = true;
        };

        this.handleUpEnd = () => {
            this.keys.ArrowUp = false;
        };

        this.handleDownStart = () => {
            this.keys.ArrowDown = true;
        };

        this.handleDownEnd = () => {
            this.keys.ArrowDown = false;
        };

        window.addEventListener("keydown", this.handleKeyDown);
        window.addEventListener("keyup", this.handleKeyUp);

        this.attachTouchControls();
    }

    attachTouchControls() {
        const { up, down } = this.touchButtons;

        if (up) {
            up.addEventListener("pointerdown", this.handleUpStart);
            up.addEventListener("pointerup", this.handleUpEnd);
            up.addEventListener("pointercancel", this.handleUpEnd);
            up.addEventListener("lostpointercapture", this.handleUpEnd);
            up.addEventListener("pointerleave", this.handleUpEnd);
        }

        if (down) {
            down.addEventListener("pointerdown", this.handleDownStart);
            down.addEventListener("pointerup", this.handleDownEnd);
            down.addEventListener("pointercancel", this.handleDownEnd);
            down.addEventListener("lostpointercapture", this.handleDownEnd);
            down.addEventListener("pointerleave", this.handleDownEnd);
        }
    }

    handleKeyDown(event) {
        if (event.key in this.keys) {
            this.keys[event.key] = true;
            event.preventDefault();
        }
    }

    handleKeyUp(event) {
        if (event.key in this.keys) {
            this.keys[event.key] = false;
        }
    }

    getKeys() {
        return this.keys;
    }

    isPressed(key) {
        return this.keys[key] === true;
    }

    destroy() {
        window.removeEventListener("keydown", this.handleKeyDown);
        window.removeEventListener("keyup", this.handleKeyUp);

        const { up, down } = this.touchButtons;

        if (up) {
            up.removeEventListener("pointerdown", this.handleUpStart);
            up.removeEventListener("pointerup", this.handleUpEnd);
            up.removeEventListener("pointercancel", this.handleUpEnd);
            up.removeEventListener("lostpointercapture", this.handleUpEnd);
            up.removeEventListener("pointerleave", this.handleUpEnd);
        }

        if (down) {
            down.removeEventListener("pointerdown", this.handleDownStart);
            down.removeEventListener("pointerup", this.handleDownEnd);
            down.removeEventListener("pointercancel", this.handleDownEnd);
            down.removeEventListener("lostpointercapture", this.handleDownEnd);
            down.removeEventListener("pointerleave", this.handleDownEnd);
        }

        this.keys.ArrowUp = false;
        this.keys.ArrowDown = false;
    }
}
