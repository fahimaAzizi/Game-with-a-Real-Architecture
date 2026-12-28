
import { SoundManager } from "./SoundManager.js";
import { GameState } from "./GameState.js";
import { StateManager } from "./StateManager.js";
import { InputManager } from "./InputManager.js";
import { HighScoreManager } from "./HighScoreManager.js";
import { MatchHistoryManager } from "./MatchHistoryManager.js";
import { SettingsManager } from "./SettingsManager.js";

import { PausedState } from "../states/PausedState.js";
import { MenuState } from "../states/MenuState.js";
import { DifficultyState } from "../states/DifficultyState.js";
import { PlayingState } from "../states/PlayingState.js";
import { GameOverState } from "../states/GameOverState.js";
import { HistoryState } from "../states/HistoryState.js";

const MAX_DELTA_TIME = 0.05;

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.settingsManager = new SettingsManager();
        const settings = this.settingsManager.getSettings();

        this.soundManager = new SoundManager();
        this.soundManager.enabled = settings.soundEnabled;

        this.stateManager = new StateManager();
        this.inputManager = new InputManager();
        this.highScoreManager = new HighScoreManager();
        this.matchHistoryManager = new MatchHistoryManager();

        this.currentStateName = null;
        this.currentDifficulty = settings.difficulty;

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

    openHistory() {
        const history = new HistoryState(
            this.ctx,
            this.canvas,
            this.matchHistoryManager,
            () => this.changeState(GameState.MENU)
        );

        this.stateManager.addState("HISTORY", history);
        this.changeState("HISTORY");
    }

    pauseGame() {
        if (this.currentStateName !== GameState.PLAYING) return;

        const paused = new PausedState(
            this.ctx,
            this.canvas,
            () => this.resumeGame(),
            () => this.changeState(GameState.MENU)
        );

        this.stateManager.addState("PAUSED", paused);
        this.changeState("PAUSED");
    }

    resumeGame() {
        if (this.currentStateName !== "PAUSED") return;

        this.changeState(GameState.PLAYING);
    }

    startGame(difficulty = this.currentDifficulty) {
        this.currentDifficulty = difficulty;

        this.settingsManager.setDifficulty(difficulty);

        const settings = this.settingsManager.getSettings();

        const playing = new PlayingState(
            this.ctx,
            this.canvas,
            this.inputManager,
            (winner, playerScore, opponentScore, statistics) => {
                this.finishGame(
                    winner,
                    playerScore,
                    opponentScore,
                    statistics
                );
            },
            difficulty,
            this.soundManager,
            settings.winningScore
        );

        this.stateManager.addState(GameState.PLAYING, playing);
        this.changeState(GameState.PLAYING);
    }

    finishGame(
        winner,
        playerScore,
        opponentScore,
        statistics = {}
    ) {
        this.highScoreManager.saveScore(playerScore);
        this.soundManager.gameOver();

        this.matchHistoryManager.saveMatch({
            winner,
            playerScore,
            opponentScore,
            playerHits: statistics.playerHits ?? 0,
            computerHits: statistics.computerHits ?? 0,
            totalRallies: statistics.totalRallies ?? 0,
            difficulty: this.currentDifficulty
        });

        const gameOver = new GameOverState(
            this.ctx,
            this.canvas,
            winner,
            playerScore,
            opponentScore,
            () => this.startGame(this.currentDifficulty),
            () => this.changeState(GameState.MENU),
            statistics
        );

        this.stateManager.addState(GameState.GAME_OVER, gameOver);
        this.changeState(GameState.GAME_OVER);
    }

    changeState(name) {
        this.currentStateName = name;
        this.stateManager.changeState(name);
    }

    handleKeyDown(event) {
        if (event.repeat) return;

        const key = event.key.toLowerCase();

        // Toggle sound and save the preference.
        if (key === "m") {
            const enabled = this.soundManager.toggle();

            this.settingsManager.setSoundEnabled(enabled);

            console.log(enabled ? "Sound ON" : "Sound OFF");
            return;
        }

        // Pause.
        if (
            this.currentStateName === GameState.PLAYING &&
            key === "p"
        ) {
            this.pauseGame();
            return;
        }

        // Resume.
        if (
            this.currentStateName === "PAUSED" &&
            key === "p"
        ) {
            this.resumeGame();
            return;
        }

        // Return to menu from pause.
        if (
            this.currentStateName === "PAUSED" &&
            event.key === "Escape"
        ) {
            this.changeState(GameState.MENU);
            return;
        }

        // Prevent unwanted browser scrolling.
        if (
            this.currentStateName !== GameState.PLAYING &&
            ["Enter", "Escape", "ArrowUp", "ArrowDown"].includes(event.key)
        ) {
            event.preventDefault();
        }

        if (this.currentStateName === GameState.MENU) {
            if (event.key === "Enter") {
                this.openDifficultyMenu();
            } else if (key === "h") {
                this.openHistory();
            } else {
                this.stateManager.currentState.handleKeyDown(event);
            }
        } else if (this.currentStateName === "HISTORY") {
            this.stateManager.currentState.handleKeyDown(event);
        } else if (this.currentStateName === "DIFFICULTY") {
            this.stateManager.currentState.handleKeyDown(event);
        } else if (this.currentStateName === GameState.GAME_OVER) {
            const state = this.stateManager.currentState;

            if (event.key === "Enter") {
                state.onRestart();
            } else if (event.key === "Escape") {
                state.onMenu();
            }
        }
    }

    gameLoop(timestamp) {
        if (!this.running) return;

        const deltaTime = this.lastTime
            ? Math.min(
                (timestamp - this.lastTime) / 1000,
                MAX_DELTA_TIME
            )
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
