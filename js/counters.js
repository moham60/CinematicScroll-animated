(function () {
  window.CinematicScroll = window.CinematicScroll || {};

  const formatValue = (value, decimals) => {
    if (decimals > 0) return value.toFixed(decimals);
    return Math.round(value).toLocaleString("en-US");
  };

  window.CinematicScroll.initCounters = function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    const reduceMotion = window.CinematicScroll.state?.reduceMotion;

    const complete = (counter) => {
      const value = Number(counter.dataset.counter || 0);
      const decimals = Number(counter.dataset.decimals || 0);
      counter.textContent = `${formatValue(value, decimals)}${counter.dataset.suffix || ""}`;
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(complete);
      return;
    }

    const animate = (counter) => {
      if (counter.dataset.counted) return;
      counter.dataset.counted = "true";
      const target = Number(counter.dataset.counter || 0);
      const suffix = counter.dataset.suffix || "";
      const decimals = Number(counter.dataset.decimals || 0);
      const start = performance.now();
      const duration = 1300;

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${formatValue(target * eased, decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach((counter) => observer.observe(counter));
  };
})();
