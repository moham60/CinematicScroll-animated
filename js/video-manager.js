(function () {
  window.CinematicScroll = window.CinematicScroll || {};

  window.CinematicScroll.initVideos = function initVideos() {
    const reduceMotion = window.CinematicScroll.state?.reduceMotion;
    const lazyVideos = document.querySelectorAll(".lazy-video");
    const mobileQuery = window.matchMedia("(max-width: 760px)");

    if (reduceMotion) {
      document.querySelectorAll("video").forEach((video) => {
        video.pause();
        video.removeAttribute("src");
        video.load();
      });
      return;
    }

    const loadVideo = (video) => {
      if (video.dataset.loaded) return;
      const section = video.closest("[data-video]");
      const source = document.createElement("source");
      const mobileSource = section.dataset.videoMobile;
      source.src = mobileQuery.matches && mobileSource ? mobileSource : section.dataset.video;
      source.type = "video/mp4";
      video.appendChild(source);
      video.dataset.loaded = "true";
      video.load();
      video.play().catch(() => {});
    };

    if (!("IntersectionObserver" in window)) {
      lazyVideos.forEach(loadVideo);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          loadVideo(video);
          video.play().catch(() => {});
        } else if (video.dataset.loaded) {
          video.pause();
        }
      });
    }, { rootMargin: "260px 0px", threshold: 0.08 });

    lazyVideos.forEach((video) => observer.observe(video));
  };
})();
