"use strict";

const delayButton = document.querySelector("#delay-button");
const delayedText = document.querySelector("#delayed-text");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
const secondsText = document.querySelector("#seconds");
const status = document.querySelector("#status");

const INITIAL_SECONDS = 10;
const initialDelayedText = delayedText.textContent;
const initialStatusText = status ? status.textContent : "";

let seconds = INITIAL_SECONDS;
let timeoutId = null;
let intervalId = null;

delayButton.addEventListener("click", () => {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
  }

  delayedText.textContent = "Ожидаем сообщение...";
  timeoutId = setTimeout(() => {
    delayedText.textContent = "Сообщение пришло!";
    timeoutId = null;
  }, 2000);
});

startButton.addEventListener("click", () => {
  if (intervalId !== null || seconds <= 0) return;

  if (status) status.textContent = "Отсчёт идёт...";

  intervalId = setInterval(() => {
    seconds -= 1;
    secondsText.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      if (status) status.textContent = "Время вышло!";
    }
  }, 1000);
});

pauseButton.addEventListener("click", () => {
  if (intervalId === null) return;

  clearInterval(intervalId);
  intervalId = null;
  if (status) status.textContent = `Пауза на ${seconds} сек.`;
});

resetButton.addEventListener("click", () => {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
  seconds = INITIAL_SECONDS;
  secondsText.textContent = seconds;
  delayedText.textContent = initialDelayedText;
  if (status) status.textContent = initialStatusText;
});
