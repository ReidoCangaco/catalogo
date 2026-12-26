/* JRS PUFFS — campanha de Ano-Novo 2027 */
(() => {
  "use strict";

  function addSparkles() {
    const hero = document.getElementById("home");
    if (!hero || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    for (let index = 0; index < 12; index += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "new-year-sparkle";
      sparkle.setAttribute("aria-hidden", "true");
      sparkle.textContent = index % 3 === 0 ? "✧" : "·";
      sparkle.style.setProperty("--sparkle-left", `${(index * 37 + 8) % 96}%`);
      sparkle.style.setProperty("--sparkle-top", `${12 + (index * 23) % 76}%`);
      sparkle.style.setProperty("--sparkle-size", `${12 + index % 3 * 5}px`);
      sparkle.style.setProperty("--sparkle-duration", `${2.2 + index % 4 * .45}s`);
      sparkle.style.setProperty("--sparkle-delay", `${-index * .38}s`);
      hero.appendChild(sparkle);
    }
  }

  function setupNewYearCountdown() {
    const countdown = document.getElementById("new-year-countdown");
    if (!countdown || countdown.dataset.initialized === "true") return;
    countdown.dataset.initialized = "true";

    const targetTime = Date.parse("2027-01-01T00:00:00-03:00");
    const units = {
      days: countdown.querySelector('[data-countdown="days"]'),
      hours: countdown.querySelector('[data-countdown="hours"]'),
      minutes: countdown.querySelector('[data-countdown="minutes"]'),
      seconds: countdown.querySelector('[data-countdown="seconds"]'),
    };
    let intervalId;

    const finish = () => {
      if (intervalId) window.clearInterval(intervalId);
      countdown.classList.add("is-finished");
      countdown.innerHTML = '<p class="new-year-countdown-message"><strong>✨ Feliz 2027!</strong>Que o novo ano venha cheio de boas escolhas. Conte com a JRS Puffs!</p>';
    };

    const update = () => {
      const remaining = targetTime - Date.now();
      if (remaining <= 0) { finish(); return; }
      const totalSeconds = Math.floor(remaining / 1000);
      const values = {
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      };
      Object.entries(values).forEach(([unit, value]) => {
        units[unit].textContent = String(value).padStart(2, "0");
      });
    };

    update();
    if (!countdown.classList.contains("is-finished")) intervalId = window.setInterval(update, 1000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.body.classList.contains("new-year-theme")) return;
    addSparkles();
    setupNewYearCountdown();
  });
})();
