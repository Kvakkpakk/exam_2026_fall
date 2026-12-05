import { loadCurrentGame } from "./storage.js";
import { basketballAttributeNames } from "../data/playerConfig.js";

const gameSave = loadCurrentGame();
const tableBody = document.getElementById("playerDatabaseTableBody");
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
    checkbox.setAttribute("aria-label", "Select " + player.firstName + " " + player.lastName);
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

function startPage() {
  const players = gameSave.playerDatabase;
  renderTable(players);
}

if (gameSave === null) {
  window.location.href = "index.html";
} else {
  startPage();
}