/* JRS PUFFS — Christmas Patch 2026 */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function addSnow() {
    const home = document.getElementById("home");
    if (!home || prefersReducedMotion) return;
    const snow = document.createElement("div");
    snow.className = "christmas-snow";
    snow.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 14; index += 1) {
      const flake = document.createElement("i");
      flake.className = "christmas-snowflake";
      flake.style.setProperty("--snow-left", `${(index * 37) % 100}%`);
      flake.style.setProperty("--snow-size", `${2 + (index % 3)}px`);
      flake.style.setProperty("--snow-opacity", `${.18 + (index % 4) * .05}`);
      flake.style.setProperty("--snow-duration", `${18 + (index % 5) * 2}s`);
      flake.style.setProperty("--snow-delay", `${-index * 1.7}s`);
      flake.style.setProperty("--snow-drift", `${(index % 2 ? 1 : -1) * (8 + index % 4 * 5)}px`);
      snow.appendChild(flake);
    }
    home.appendChild(snow);
  }

  function addAmbientGlow() {
    const home = document.getElementById("home");
    if (!home || prefersReducedMotion) return;
    const ambient = document.createElement("div");
    ambient.className = "christmas-ambient-glow";
    ambient.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 8; index += 1) {
      const particle = document.createElement("i");
      particle.className = "christmas-ambient-particle";
      particle.style.setProperty("--ambient-left", `${index % 2 ? 88 - index * 3 : 5 + index * 3}%`);
      particle.style.setProperty("--ambient-top", `${18 + (index * 17) % 68}%`);
      particle.style.setProperty("--ambient-size", `${14 + (index % 3) * 8}px`);
      particle.style.setProperty("--ambient-delay", `${-index * 2.4}s`);
      const ambientColor = index % 4 === 0
        ? "rgba(185, 39, 57, .18)"
        : index % 4 === 1
          ? "rgba(30, 82, 51, .2)"
          : "rgba(255, 215, 99, .2)";
      particle.style.setProperty("--ambient-color", ambientColor);
      ambient.appendChild(particle);
    }
    home.appendChild(ambient);
  }

  function addGift() {
    if (!document.getElementById("home")) return;
    const gift = document.createElement("button");
    gift.type = "button";
    gift.className = "christmas-gift";
    gift.setAttribute("aria-label", "Abrir mensagem de Natal");
    gift.setAttribute("aria-expanded", "false");
    gift.textContent = "🎁";
    let hasOpened = false;
    const message = document.createElement("p");
    message.className = "christmas-gift-message";
    message.setAttribute("role", "status");
    message.textContent = "🎄 O clima de Natal chegou à JRS Puffs! Explore nosso catálogo e encontre seu favorito.";
    gift.addEventListener("click", () => {
      const isOpen = message.classList.toggle("is-visible");
      if (isOpen && !hasOpened) {
        gift.classList.add("is-open");
        hasOpened = true;
      }
      gift.setAttribute("aria-expanded", String(isOpen));
    });
    document.body.append(message, gift);
  }

  function setupChristmasCountdown() {
    const countdown = document.getElementById("christmas-countdown");
    if (!countdown || countdown.dataset.initialized === "true") return;
    countdown.dataset.initialized = "true";

    const targetTime = Date.parse("2026-12-25T00:00:00-03:00");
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
      countdown.innerHTML = '<p class="christmas-countdown-message"><strong>🎄 Feliz Natal!</strong>A JRS Puffs deseja um Natal cheio de alegria e momentos especiais.</p>';
    };

    const update = () => {
      const remaining = targetTime - Date.now();
      if (remaining <= 0) {
        finish();
        return;
      }

      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      units.days.textContent = String(days).padStart(2, "0");
      units.hours.textContent = String(hours).padStart(2, "0");
      units.minutes.textContent = String(minutes).padStart(2, "0");
      units.seconds.textContent = String(seconds).padStart(2, "0");
    };

    update();
    if (!countdown.classList.contains("is-finished")) {
      intervalId = window.setInterval(update, 1000);
    }
  }

  function initChristmasPatch() {
    if (!document.body.classList.contains("christmas-theme")) return;
    addSnow();
    addAmbientGlow();
    addGift();
    setupChristmasCountdown();
  }

  document.addEventListener("DOMContentLoaded", initChristmasPatch);
})();
