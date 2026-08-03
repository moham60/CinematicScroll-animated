(function () {
  window.CinematicScroll = window.CinematicScroll || {};

  window.CinematicScroll.initScroll = function initScroll() {
    const reduceMotion = window.CinematicScroll.state?.reduceMotion;
    if (reduceMotion || !window.Lenis) return;

    const lenis = new Lenis({
      duration: 1.25,
      lerp: 0.07,
      smoothWheel: true,
      smoothTouch: false
    });

    window.CinematicScroll.lenis = lenis;

    if (window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  };
})();
