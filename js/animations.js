(function () {
  window.CinematicScroll = window.CinematicScroll || {};

  const splitIntoLines = (element) => {
    if (element.dataset.linesReady) return;
    const words = element.textContent.trim().split(/\s+/);
    const originalVisibility = element.style.visibility;
    element.textContent = "";
    element.style.visibility = "hidden";

    const lines = [];
    let current = [];
    let previousTop = null;

    words.forEach((word) => {
      const span = document.createElement("span");
      span.textContent = `${word} `;
      element.appendChild(span);
      const top = span.offsetTop;
      if (previousTop !== null && top !== previousTop) {
        lines.push(current);
        current = [];
      }
      current.push(word);
      previousTop = top;
    });
    if (current.length) lines.push(current);

    element.textContent = "";
    element.style.visibility = originalVisibility;
    lines.forEach((lineWords) => {
      const line = document.createElement("span");
      const inner = document.createElement("span");
      line.className = "text-line";
      inner.textContent = lineWords.join(" ");
      line.appendChild(inner);
      element.appendChild(line);
    });
    element.dataset.linesReady = "true";
  };

  window.CinematicScroll.initAnimations = function initAnimations() {
    const reduceMotion = window.CinematicScroll.state?.reduceMotion;
    if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
    
    // Update active nav link on scroll
    const navLinks = document.querySelectorAll('.site-nav a');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
      let currentSection = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop - 200 && 
            window.scrollY < sectionTop + sectionHeight - 200) {
          currentSection = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initialize on load

    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll("h1.reveal-line, h2.reveal-line, p.reveal-line").forEach(splitIntoLines);

    document.querySelectorAll(".reveal-group").forEach((group) => {
      const targets = group.querySelectorAll(".text-line > span, .reveal-line:not(h1):not(h2):not(p)");
      gsap.set(targets, { yPercent: 110, opacity: 0 });

      const reveal = gsap.timeline({ paused: true })
        .to(targets, {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.075
        });

      ScrollTrigger.create({
        trigger: group,
        start: "top 90%",
        end: "top 30%",
        onEnter: () => reveal.restart(),
        onEnterBack: () => reveal.restart(),
        markers: false
      });
    });

    document.querySelectorAll(".scene").forEach((scene) => {
      const targets = scene.querySelectorAll(".text-line > span, .reveal-line");
      gsap.set(targets, { yPercent: 110, opacity: 0 });

      const reveal = gsap.timeline({ paused: true })
        .to(targets, {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.075
        });

      ScrollTrigger.create({
        trigger: scene,
        start: "top 90%",
        end: "top 30%",
        onEnter: () => reveal.restart(),
        onEnterBack: () => reveal.restart(),
        markers: false
      });
    });

    document.querySelectorAll(".pinned").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=75%",
        pin: true,
        pinSpacing: true
      });
    });
  };
})();
