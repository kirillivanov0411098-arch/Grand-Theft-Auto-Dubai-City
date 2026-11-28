
import { createWorld } from "./world.js";
import { missions, getMission } from "./missions.js";

const $ = (id) => document.getElementById(id);

const menu = $("main-menu");
const settings = $("settings-menu");
const gameUI = $("game-ui");
const loading = $("loading");
const pauseMenu = $("pause-menu");

let world = null;
let gameStarted = false;
let paused = false;

let currentMission = 0;
let money = 500;
let health = 100;
let wanted = 0;

function showMessage(message) {
  const element = $("message");

  element.textContent = message;
  element.classList.remove("hidden");

  clearTimeout(showMessage.timer);

  showMessage.timer = setTimeout(() => {
    element.textContent = "";
  }, 3000);
}

function updateInterface() {
  const mission = getMission(currentMission);

  if (mission) {
    $("mission-title").textContent =
      mission.title.toUpperCase();

    $("mission-description").textContent =
      mission.description;
  }

  $("money").textContent = money;
  $("wanted").textContent = wanted;
  $("health-fill").style.width = health + "%";

  $("vehicle-name").textContent =
    world?.driving ? "SPORTS CAR" : "ПЕШКОМ";

  $("speed").textContent =
    (world?.speed || 0) + " KM/H";
}

function startGame(saved = false) {
  loading.classList.remove("hidden");
  menu.classList.add("hidden");
  settings.classList.add("hidden");

  setTimeout(() => {
    try {
      if (!world) {
        world = createWorld($("game-container"));
      }

      if (saved) {
        loadGameData();
      } else {
        currentMission = 0;
        money = 500;
        health = 100;
        wanted = 0;
      }

      gameStarted = true;
      paused = false;

      gameUI.classList.remove("hidden");
      loading.classList.add("hidden");

      updateInterface();

      showMessage("Добро пожаловать в Дубай!");
    } catch (error) {
      console.error(error);

      loading.classList.add("hidden");
      menu.classList.remove("hidden");

      alert(
        "Ошибка запуска игры. Проверь файлы и подключение интернета."
      );
    }
  }, 500);
}

function saveGame() {
  const data = {
    currentMission,
    money,
    health,
    wanted
  };

  localStorage.setItem(
    "dubaiCitySave",
    JSON.stringify(data)
  );

  showMessage("Игра сохранена!");
}

function loadGameData() {
  const saved = localStorage.getItem("dubaiCitySave");

  if (!saved) {
    showMessage("Сохранение не найдено!");
    return;
  }

  try {
    const data = JSON.parse(saved);

    currentMission = Math.max(
      0,
      Math.min(29, Number(data.currentMission) || 0)
    );

    money = Number(data.money) || 500;
    health = Number(data.health) || 100;
    wanted = Number(data.wanted) || 0;

  } catch (error) {
    console.error("Ошибка сохранения:", error);
    currentMission = 0;
    money = 500;
    health = 100;
    wanted = 0;
  }
}

function completeMission() {
  if (currentMission >= missions.length - 1) {
    showMessage("НОВАЯ ИМПЕРИЯ. 10 ЛЕТ СПУСТЯ...");
    return;
  }

  currentMission++;

  money += 500;

  updateInterface();

  saveGame();

  showMessage(
    "Миссия завершена: " +
    missions[currentMission - 1].title
  );
}

function togglePause() {
  if (!gameStarted) return;

  paused = !paused;

  pauseMenu.classList.toggle("hidden", !paused);
}

function exitGame() {
  saveGame();

  gameStarted = false;
  paused = false;

  gameUI.classList.add("hidden");
  pauseMenu.classList.add("hidden");
  menu.classList.remove("hidden");
}

// Кнопки меню

$("start-game").addEventListener("click", () => {
  startGame(false);
});

$("continue-game").addEventListener("click", () => {
  if (!localStorage.getItem("dubaiCitySave")) {
    showMessage("Сохранение не найдено!");
    return;
  }

  startGame(true);
});

$("settings-button").addEventListener("click", () => {
  menu.classList.add("hidden");
  settings.classList.remove("hidden");
});

$("close-settings").addEventListener("click", () => {
  settings.classList.add("hidden");
  menu.classList.remove("hidden");
});

// Пауза

$("pause-button").addEventListener("click", togglePause);

$("resume-game").addEventListener("click", togglePause);

$("save-game").addEventListener("click", saveGame);

$("exit-game").addEventListener("click", exitGame);

// Посадка в автомобиль

window.addEventListener("keydown", (event) => {
  if (!gameStarted || paused) return;

  if (event.code === "KeyE" && world) {
    if (world.toggleVehicle()) {
      showMessage(
        world.driving
          ? "Вы сели в автомобиль"
          : "Вы вышли из автомобиля"
      );

      updateInterface();
    } else {
      showMessage("Подойдите ближе к автомобилю");
    }
  }

  if (event.code === "Escape") {
    togglePause();
  }

  if (event.code === "KeyJ") {
    completeMission();
  }
});

// Обновление интерфейса

function gameLoop() {
  requestAnimationFrame(gameLoop);

  if (!gameStarted || paused) return;

  updateInterface();
}

gameLoop();

// Подготовка интерфейса
$("health-fill").style.width = "100%";

console.log("Grand Theft Auto Dubai City");
console.log("30 сюжетных миссий загружено");
console.log("Игровой интерфейс готов");
