(function () {
  const storedTheme = localStorage.getItem("cinematic-theme");
  const initialTheme = storedTheme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = initialTheme;

  const state = {
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    theme: initialTheme
  };

  window.CinematicScroll = Object.assign(window.CinematicScroll || {}, { state });

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const menuButton = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    const themeButton = document.getElementById("theme-toggle");

    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      document.body.classList.toggle("menu-open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    const syncThemeButton = () => {
      if (!themeButton) return;
      const isLight = document.documentElement.dataset.theme === "light";
      themeButton.setAttribute("aria-pressed", String(isLight));
      themeButton.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    };

    themeButton?.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = nextTheme;
      state.theme = nextTheme;
      localStorage.setItem("cinematic-theme", nextTheme);
      syncThemeButton();
    });
    syncThemeButton();

    window.CinematicScroll.initScroll?.();
    window.CinematicScroll.initVideos?.();
    window.CinematicScroll.initCounters?.();
    window.CinematicScroll.initParticles?.();
    window.CinematicScroll.initAnimations?.();
  });
})();
