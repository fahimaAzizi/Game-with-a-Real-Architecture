
export class StateManager {
    constructor() {
        this.currentState = null;
        this.states = {};
    }

    addState(name, state) {
        this.states[name] = state;
    }

    changeState(name) {
        const nextState = this.states[name];

        if (!nextState) {
            throw new Error(`State "${name}" does not exist.`);
        }

        if (this.currentState && this.currentState.exit) {
            this.currentState.exit();
        }

        this.currentState = nextState;

        if (this.currentState.enter) {
            this.currentState.enter();
        }
    }

    update(deltaTime) {
        if (this.currentState?.update) {
            this.currentState.update(deltaTime);
        }
    }

    draw(ctx) {
        if (this.currentState?.draw) {
            this.currentState.draw(ctx);
        }
    }
}
