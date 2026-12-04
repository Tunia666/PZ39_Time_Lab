"use strict";

const delayButton = document.querySelector("#delay-button");
const delayedText = document.querySelector("#delayed-text");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");
const resetButton = document.querySelector("#reset-button");
const secondsText = document.querySelector("#seconds");
const status = document.querySelector("#status");

let seconds = 10;
let timeoutId = null;
let intervalId = null;

// Задание 1: отложенное сообщение через 2000 мс
delayButton.addEventListener("click", () => {
  clearTimeout(timeoutId);
  delayedText.textContent = "Ожидаем сообщение...";

  timeoutId = setTimeout(() => {
    delayedText.textContent = "Сообщение появилось через 2 секунды!";
    timeoutId = null;
  }, 2000);
});

// Задания 2 и 3: обратный отсчёт с защитой от повторного запуска
startButton.addEventListener("click", () => {
  if (intervalId !== null) {
    return;
  }

  if (seconds <= 0) {
    seconds = 10;
    secondsText.textContent = seconds;
  }

  status.textContent = "Идёт обратный отсчёт...";

  intervalId = setInterval(() => {
    seconds -= 1;
    secondsText.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      status.textContent = "Время вышло! Отсчёт завершён.";
    }
  }, 1000);
});

// Задание 4: пауза без сброса секунд
pauseButton.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  status.textContent = "Пауза";
});

// Задание 5: полный сброс таймеров и исходных значений
resetButton.addEventListener("click", () => {
  clearTimeout(timeoutId);
  clearInterval(intervalId);

  timeoutId = null;
  intervalId = null;
  seconds = 10;

  secondsText.textContent = seconds;
  delayedText.textContent = "Нажмите кнопку, чтобы увидеть сообщение";
  status.textContent = "Готов к запуску";
});
