(() => {
  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const browserColor = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    browserColor?.setAttribute("content", theme === "dark" ? "#0f1622" : "#f7f8fa");
  }

  applyTheme("light");

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    let changing = false;

    function updateButton() {
      button.setAttribute("aria-checked", String(root.dataset.theme === "dark"));
    }

    function finishChange() {
      root.classList.remove("theme-changing", "theme-colors");
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
      changing = false;
    }

    button.addEventListener("click", () => {
      if (changing) return;

      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";

      const update = () => {
        applyTheme(nextTheme);
        updateButton();
      };

      if (reducedMotion.matches) {
        update();
        return;
      }

      changing = true;
      root.classList.add("theme-changing");

      if (typeof document.startViewTransition === "function") {
        const bounds = button.getBoundingClientRect();
        const x = bounds.left + bounds.width / 2;
        const y = bounds.top + bounds.height / 2;
        const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
        root.style.setProperty("--theme-origin", x + "px " + y + "px");
        root.style.setProperty("--theme-radius", radius + "px");
        const transition = document.startViewTransition(update);
        transition.ready.catch(() => {});
        transition.finished.catch(() => {}).finally(finishChange);
        return;
      }

      root.classList.add("theme-colors");
      requestAnimationFrame(() => {
        update();
        const duration = parseFloat(getComputedStyle(root).getPropertyValue("--theme-duration"));
        setTimeout(finishChange, duration + 35);
      });
    });

    updateButton();
    button.hidden = false;

    window.addEventListener("pageshow", event => {
      if (!event.persisted) return;
      finishChange();
      applyTheme("light");
      updateButton();
    });
  });
})();

