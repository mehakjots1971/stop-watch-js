let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let laps = [];

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");
const stopwatchCard = document.querySelector(".stopwatch-card");

/**
 * Converts time in milliseconds to a formatted string (HH:MM:SS.ms)
 * @param {number} time - Time in milliseconds
 * @returns {string} Formatted HTML string
 */
function timeToString(time) {
  // Calculate hours, minutes, seconds and milliseconds
  let diffInHrs = time / 3600000;
  let hh = Math.floor(diffInHrs);

  let diffInMin = (diffInHrs - hh) * 60;
  let mm = Math.floor(diffInMin);

  let diffInSec = (diffInMin - mm) * 60;
  let ss = Math.floor(diffInSec);

  let diffInMs = (diffInSec - ss) * 100;
  let ms = Math.floor(diffInMs);

  // Format as strings with leading zeros
  let formattedMM = mm.toString().padStart(2, "0");
  let formattedSS = ss.toString().padStart(2, "0");
  let formattedMS = ms.toString().padStart(2, "0");

  // Show hours only if they are greater than 0
  if (hh > 0) {
    let formattedHH = hh.toString().padStart(2, "0");
    return `${formattedHH}:${formattedMM}:${formattedSS}<span class="ms">.${formattedMS}</span>`;
  }
  return `${formattedMM}:${formattedSS}<span class="ms">.${formattedMS}</span>`;
}

function print(txt) {
  display.innerHTML = txt;
}

function start() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(function printTime() {
    elapsedTime = Date.now() - startTime;
    print(timeToString(elapsedTime));
  }, 10);
  showButton("PAUSE");
  stopwatchCard.classList.add("running");
  lapBtn.disabled = false;
  stopBtn.disabled = false;
  resetBtn.disabled = true;
}

function pause() {
  clearInterval(timerInterval);
  showButton("START");
  stopwatchCard.classList.remove("running");
  resetBtn.disabled = false;
}

function reset() {
  clearInterval(timerInterval);
  print('00:00:00<span class="ms">.00</span>');
  elapsedTime = 0;
  laps = [];
  lapsList.innerHTML = "";
  showButton("START");
  startPauseBtn.disabled = false;
  stopwatchCard.classList.remove("running");
  lapBtn.disabled = true;
  resetBtn.disabled = true;
}

function stop() {
  clearInterval(timerInterval);
  showButton("START");
  startPauseBtn.disabled = true;
  stopwatchCard.classList.remove("running");
  lapBtn.disabled = true;
  resetBtn.disabled = false;
}

function lap() {
  const lapTime = elapsedTime;
  const lapDuration =
    laps.length > 0 ? lapTime - laps[laps.length - 1].totalTime : lapTime;

  laps.push({
    lapNum: laps.length + 1,
    lapDuration: lapDuration,
    totalTime: lapTime,
  });

  const li = document.createElement("li");
  li.classList.add("lap-item");
  li.innerHTML = `
        <span>Lap ${laps.length}</span>
        <span>${timeToString(lapDuration)}</span>
        <span>${timeToString(lapTime)}</span>
    `;
  lapsList.prepend(li);
}

function showButton(buttonKey) {
  if (buttonKey === "PAUSE") {
    startPauseBtn.innerHTML = "Pause";
    startPauseBtn.classList.add("paused");
  } else {
    startPauseBtn.innerHTML = "Start";
    startPauseBtn.classList.remove("paused");
  }
}

startPauseBtn.addEventListener("click", function () {
  if (startPauseBtn.innerHTML === "Start") {
    start();
  } else {
    pause();
  }
});

resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
