import { generatePlayers } from "./playerGenerator.js";
import { PLAYER_COUNT } from "../data/playerConfig.js";
import { saveGame, findEmptySlot } from "./storage.js";

const newGameButton = document.getElementById("new-game-button");

newGameButton.addEventListener("click", function () {
  const slot = findEmptySlot();
  if (slot === null) {
    return; // all slots full, handle later
  }
  const players = generatePlayers(PLAYER_COUNT);
  saveGame(slot, { playerDatabase: players });
  window.location.href = "playerDatabase.html";
});