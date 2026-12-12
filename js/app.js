import { loadCurrentGame } from "./storage.js";
import { basketballAttributeNames } from "../data/playerConfig.js";

const gameSave = loadCurrentGame();
const tableBody = document.getElementById("player-database-table-body");
let selectedIds = [];

function renderTable(playerList) {
  tableBody.innerHTML = "";

  for (const player of playerList) {
    const row = document.createElement("tr");

    const selectCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = player.id;
    checkbox.checked = selectedIds.includes(player.id);
    checkbox.setAttribute(
      "aria-label",
      "Select " + player.firstName + " " + player.lastName,
    );
    selectCell.append(checkbox);

    const firstNameCell = document.createElement("td");
    firstNameCell.textContent = player.firstName;

    const lastNameCell = document.createElement("td");
    lastNameCell.textContent = player.lastName;

    const positionCell = document.createElement("td");
    positionCell.textContent = player.positions.join("/").toUpperCase();

    const ageCell = document.createElement("td");
    ageCell.textContent = player.age;

    row.append(selectCell, firstNameCell, lastNameCell, positionCell, ageCell);

    for (const attributeName of basketballAttributeNames) {
      const attributeCell = document.createElement("td");
      attributeCell.textContent = player[attributeName];
      row.append(attributeCell);
    }

    tableBody.append(row);
  }
}

// Returns the values ("pg", "c", ...) of all ticked position checkboxes.
function getCheckedPositions(positionCheckboxes) {
  const checkedPositions = [];

  for (const checkbox of positionCheckboxes) {
    if (checkbox.checked) {
      checkedPositions.push(checkbox.value);
    }
  }

  return checkedPositions;
}

// Returns true if the player matches both the search text and the positions.
function playerMatchesFilters(player, searchText, checkedPositions) {
  const matchesName =
    player.firstName.toLowerCase().includes(searchText) ||
    player.lastName.toLowerCase().includes(searchText);

  // No ticked positions means every player passes.
  const matchesPosition =
    checkedPositions.length === 0 ||
    player.positions.some(function (position) {
      return checkedPositions.includes(position);
    });

  return matchesName && matchesPosition;
}

// Sets up the page: draws the table and connects search and position filters.
function startPage() {
  const players = gameSave.playerDatabase;
  renderTable(players);

  const searchInput = document.getElementById("search-input");
  const positionCheckboxes = document.querySelectorAll(".position-checkbox");

  // Redraws the table with the players that match the current filters.
  function applyFilters() {
    const searchText = searchInput.value.toLowerCase();
    const checkedPositions = getCheckedPositions(positionCheckboxes);

    const filteredPlayers = players.filter(function (player) {
      return playerMatchesFilters(player, searchText, checkedPositions);
    });

    renderTable(filteredPlayers);
  }

  // Run applyFilters whenever the search text or a checkbox changes.
  searchInput.addEventListener("input", applyFilters);
  for (const checkbox of positionCheckboxes) {
    checkbox.addEventListener("change", applyFilters);
  }
}

if (gameSave === null) {
  window.location.href = "index.html";
} else {
  startPage();
}
