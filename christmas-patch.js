/* JRS PUFFS — Christmas Patch 2026 */
(() => {
  "use strict";

  const LIGHT_COLORS = ["#14FAF1", "#E95656", "#48C774", "#FFD763"];
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function addLights() {
    document.querySelectorAll(".christmas-theme .bunting").forEach((wave) => {
      const lights = document.createElement("span");
      lights.className = "christmas-lights";
      lights.setAttribute("aria-hidden", "true");
      for (let index = 0; index < 12; index += 1) {
        const light = document.createElement("i");
        light.className = "christmas-light";
        light.style.left = `${(index / 11) * 100}%`;
        light.style.setProperty("--christmas-light-color", LIGHT_COLORS[index % LIGHT_COLORS.length]);
        light.style.setProperty("--christmas-light-delay", `${(index % 5) * .55}s`);
        lights.appendChild(light);
      }
      wave.appendChild(lights);
    });
  }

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

  function initChristmasPatch() {
    if (!document.body.classList.contains("christmas-theme")) return;
    addLights();
    addSnow();
    addGift();
  }

  document.addEventListener("DOMContentLoaded", initChristmasPatch);
})();
