
// START GAME
const startButton = document.getElementById("start-button");
const status = document.getElementById("status");

startButton.addEventListener("click", function () {
    status.innerHTML = `
        <h2>Game Started!</h2>
        <p>Welcome to the Nautilus Alembic laboratory.</p>
        <p>Your mission: Control the temperature and pressure!</p>
    `;

    startButton.textContent = "Game Started";
    startButton.disabled = true;
});


// TEMPERATURE CONTROL
let temperature = 25;

const temperatureDisplay = document.getElementById("temperature");
const increaseTemp = document.getElementById("increase-temp");
const decreaseTemp = document.getElementById("decrease-temp");

increaseTemp.addEventListener("click", function () {
    temperature += 5;
    temperatureDisplay.textContent = temperature;
    updateMachineStatus();
});

decreaseTemp.addEventListener("click", function () {
    temperature -= 5;
    temperatureDisplay.textContent = temperature;
    updateMachineStatus();
});


// PRESSURE CONTROL
let pressure = 10;

const pressureDisplay = document.getElementById("pressure");
const increasePressure = document.getElementById("increase-pressure");
const decreasePressure = document.getElementById("decrease-pressure");

increasePressure.addEventListener("click", function () {
    pressure += 5;
    pressureDisplay.textContent = pressure;
    updateMachineStatus();
});

decreasePressure.addEventListener("click", function () {
    if (pressure > 0) {
        pressure -= 5;
        pressureDisplay.textContent = pressure;
    updateMachineStatus();
    }
});


// LIQUID LEVEL CONTROL
let liquidLevel = 50;

const liquidDisplay = document.getElementById("liquid-level");
const liquidFill = document.getElementById("liquid-fill");

const increaseLiquid = document.getElementById("increase-liquid");
const decreaseLiquid = document.getElementById("decrease-liquid");

increaseLiquid.addEventListener("click", function () {
    if (liquidLevel < 100) {
        liquidLevel += 10;
        liquidDisplay.textContent = liquidLevel;
        liquidFill.style.height = liquidLevel + "%";
    }
});

decreaseLiquid.addEventListener("click", function () {
    if (liquidLevel > 0) {
        liquidLevel -= 10;
        liquidDisplay.textContent = liquidLevel;
        liquidFill.style.height = liquidLevel + "%";
    }
});

const machineStatus = document.getElementById("machine-status");
function updateMachineStatus() {
    if (temperature >= 50 || pressure >= 30) {
        machineStatus.textContent = "⚠️ HEATING UP!";
        machineStatus.className = "heating";
    } 
    else if (temperature >= 35 || pressure >= 20) {
        machineStatus.textContent = "⚡ ACTIVE!";
        machineStatus.className = "active";
    } 
    else {
        machineStatus.textContent = "🟢 NORMAL";
        machineStatus.className = "normal";
    }
}

// SCORE SYSTEM

let score = 0;

const scoreDisplay = document.getElementById("score");

function updateScore() {
    if (temperature >= 35 && temperature <= 45 &&
        pressure >= 20 && pressure <= 25 &&
        liquidLevel >= 40 && liquidLevel <= 70) {

        score += 10;
        scoreDisplay.textContent = score;
    }
}


