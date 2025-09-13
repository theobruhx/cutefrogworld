document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const loader   = document.getElementById("loader");
  const main     = document.getElementById("main");
  const music    = document.getElementById("bg-music");

  function showMain() {
    if (loader) loader.style.display = "none";
    if (main)   main.style.display   = "block";

    if (music) {
      music.volume = 0.5;
      music.muted = false;
      music.play().catch(() => {});
    }

    initHearts(); // ← запускаем сердечки между жабами
  }

  startBtn?.addEventListener("click", showMain);
});

/* ===== Сердечки между жабами ===== */

function initHearts() {
  const layer = document.getElementById("hearts-layer");
  if (!layer) return;

  // каждые 2.5 сек выпускаем тройку сердечек
  spawnTrio(layer); // сразу первая тройка
  setInterval(() => spawnTrio(layer), 2500);
}

function spawnTrio(layer) {
  // три сердечка со сдвигом по X и небольшой задержкой
  const offsets = [-20, 0, 20];
  offsets.forEach((dx, i) => {
    setTimeout(() => spawnHeart(layer, dx), i * 200);
  });
}

function spawnHeart(layer, offsetX = 0) {
  const heart = document.createElement("img");
  heart.src = "./img/heart11.png"; // ← твой файл
  heart.alt = "";
  heart.className = "heart-burst";

  // задаём параметры анимации через CSS-переменные
  heart.style.setProperty("--dx", `${offsetX}px`);
  heart.style.setProperty("--dur", `${(2 + Math.random()).toFixed(1)}s`);

  layer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}