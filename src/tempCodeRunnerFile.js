
import { Game } from "./core/Game.js";

// Find the game canvas.
const canvas = document.getElementById("gameCanvas");

// Check that the canvas exists.
if (!canvas) {
    throw new Error("Game canvas was not found!");
}

// Create the game.
const game = new Game(canvas);

// Start the game.
game.start();

// Clean up if the page is closed.
window.addEventListener("beforeunload", () => {
    game.stop();
});
