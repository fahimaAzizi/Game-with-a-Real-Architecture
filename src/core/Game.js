import { SoundManager } from "./SoundManager.js";
import { GameState } from "./GameState.js";
import { StateManager } from "./StateManager.js";
import { InputManager } from "./InputManager.js";
import { HighScoreManager } from "./HighScoreManager.js";
import { PausedState } from "../states/PausedState.js";
import { MenuState } from "../states/MenuState.js";
import { DifficultyState } from "../states/DifficultyState.js";
import { PlayingState } from "../states/PlayingState.js";
import { GameOverState } from "../states/GameOverState.js";
import { SoundManager } from "./SoundManager.js";
const MAX_DELTA_TIME = 0.05;

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.soundManager = new SoundManager();

        this.stateManager = new StateManager();
        this.inputManager = new InputManager();
        this.highScoreManager = new HighScoreManager();

        this.currentStateName = null;
        this.currentDifficulty = "normal";

        this.lastTime = 0;
        this.running = false;

        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.gameLoop = this.gameLoop.bind(this);

        this.createMenuState();

        window.addEventListener("keydown", this.handleKeyDown);
    }

    createMenuState() {
        const menu = new MenuState(
            this.ctx,
            this.canvas,
            () => this.openDifficultyMenu(),
            this.highScoreManager
        );

        this.stateManager.addState(GameState.MENU, menu);
        this.changeState(GameState.MENU);
    }

    openDifficultyMenu() {
        const difficulty = new DifficultyState(
            this.ctx,
            this.canvas,
            (selectedDifficulty) => {
                this.startGame(selectedDifficulty);
            },
            () => {
                this.changeState(GameState.MENU);
            }
        );

        this.stateManager.addState("DIFFICULTY", difficulty);
        this.changeState("DIFFICULTY");
    }

    pauseGame() {
        if (this.currentStateName !== GameState.PLAYING) return;

        const paused = new PausedState(
            this.ctx,
            this.canvas,
            () => this.resumeGame(),
            () => this.changeState(GameState.MENU)
        );

        this.stateManager.addState(GameState.PAUSED, paused);
        this.changeState(GameState.PAUSED);
    }

    resumeGame() {
        if (this.currentStateName !== GameState.PAUSED) return;

        // Return to the same PlayingState object.
        this.changeState(GameState.PLAYING);
    }

    startGame(difficulty = this.currentDifficulty) {
        this.currentDifficulty = difficulty;

        const playing = new PlayingState(
            this.ctx,
            this.canvas,
            this.inputManager,
            (winner, playerScore, opponentScore) => {
                this.finishGame(winner, playerScore, opponentScore);
            },
            difficulty,
            this.soundManager
        );

        this.stateManager.addState(GameState.PLAYING, playing);
        this.changeState(GameState.PLAYING);
    }

    finishGame(winner, playerScore, opponentScore) {
        this.highScoreManager.saveScore(playerScore);
        this.soundManager.gameOver();

        const gameOver = new GameOverState(
            this.ctx,
            this.canvas,
            winner,
            playerScore,
            opponentScore,
            () => this.startGame(this.currentDifficulty),
            () => this.changeState(GameState.MENU)
        );

        this.stateManager.addState(GameState.GAME_OVER, gameOver);
        this.changeState(GameState.GAME_OVER);
    }

    changeState(name) {
        this.currentStateName = name;
        this.stateManager.changeState(name);
    }

 if (event.key.toLowerCase() === "m") {
    const enabled = this.soundManager.toggle();

    console.log(
        enabled ? "Sound ON" : "Sound OFF"
    );

    return;
}

    gameLoop(timestamp) {
        if (!this.running) return;

        const deltaTime = this.lastTime
            ? Math.min((timestamp - this.lastTime) / 1000, MAX_DELTA_TIME)
            : 0;

        this.lastTime = timestamp;

        this.stateManager.update(deltaTime);
        this.stateManager.draw(this.ctx);

        requestAnimationFrame(this.gameLoop);
    }

    start() {
        if (this.running) return;

        this.running = true;
        this.lastTime = 0;

        requestAnimationFrame(this.gameLoop);
    }

    stop() {
        this.running = false;
        window.removeEventListener("keydown", this.handleKeyDown);
        this.inputManager.destroy();
    }
}