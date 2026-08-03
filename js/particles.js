(function () {
  window.CinematicScroll = window.CinematicScroll || {};

  const initCanvasParticles = (target) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    const cursor = document.getElementById("hero-cursor");
    const pointer = { x: 0, y: 0, active: false };
    const particles = [];
    let width = 0;
    let height = 0;
    let animationFrame = 0;

    canvas.setAttribute("aria-hidden", "true");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    target.replaceChildren(canvas);

    const resize = () => {
      const rect = target.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.max(34, Math.min(74, Math.floor(width / 18)));
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: 1 + Math.random() * 2.2,
          alpha: 0.24 + Math.random() * 0.42
        });
      }
    };

    const movePointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      target.style.setProperty("--particle-x", `${pointer.x}px`);
      target.style.setProperty("--particle-y", `${pointer.y}px`);
      if (cursor) {
        cursor.style.left = `${event.clientX}px`;
        cursor.style.top = `${event.clientY}px`;
        cursor.classList.add("is-visible");
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 150 && distance > 0.01) {
            const force = (150 - distance) / 150;
            particle.vx += (dx / distance) * force * 0.012;
            particle.vy += (dy / distance) * force * 0.012;

            context.beginPath();
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(particle.x, particle.y);
            context.strokeStyle = `rgba(88, 229, 209, ${0.34 * force})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const next = particles[nextIndex];
          const dx = particle.x - next.x;
          const dy = particle.y - next.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 130) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(next.x, next.y);
            context.strokeStyle = `rgba(214, 168, 79, ${(1 - distance / 130) * 0.2})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.992;
        particle.vy *= 0.992;

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = index % 3 === 0
          ? `rgba(88, 229, 209, ${particle.alpha})`
          : `rgba(255, 221, 143, ${particle.alpha})`;
        context.fill();
      });

      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
    canvas.addEventListener("pointermove", movePointer, { passive: true });
    canvas.addEventListener("pointerleave", () => {
      pointer.active = false;
      cursor?.classList.remove("is-visible");
    });

    return () => cancelAnimationFrame(animationFrame);
  };

  window.CinematicScroll.initParticles = function initParticles() {
    const reduceMotion = window.CinematicScroll.state?.reduceMotion;
    const target = document.getElementById("hero-particles");
    const cursor = document.getElementById("hero-cursor");
    const hero = document.getElementById("hero");
    if (reduceMotion || !target) return;

    const syncHeroCursor = (event) => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--particle-x", `${event.clientX - rect.left}px`);
      target.style.setProperty("--particle-y", `${event.clientY - rect.top}px`);
      if (cursor) {
        cursor.style.left = `${event.clientX}px`;
        cursor.style.top = `${event.clientY}px`;
        cursor.classList.add("is-visible");
      }
    };

    const hideHeroCursor = () => {
      cursor?.classList.remove("is-visible");
    };

    target.addEventListener("pointermove", syncHeroCursor, { passive: true });
    target.addEventListener("pointerleave", hideHeroCursor);
    hero?.addEventListener("pointermove", syncHeroCursor, { passive: true });
    hero?.addEventListener("pointerleave", hideHeroCursor);

    if (!window.particlesJS) {
      initCanvasParticles(target);
      return;
    }

    try {
      particlesJS("hero-particles", {
        particles: {
          number: {
            value: 58,
            density: {
              enable: true,
              value_area: 900
            }
          },
          color: {
            value: ["#ffdd8f", "#58e5d1", "#ffffff"]
          },
          shape: {
            type: "circle"
          },
          opacity: {
            value: 0.42,
            random: true,
            anim: {
              enable: true,
              speed: 0.35,
              opacity_min: 0.16,
              sync: false
            }
          },
          size: {
            value: 2.6,
            random: true
          },
          line_linked: {
            enable: true,
            distance: 145,
            color: "#d6a84f",
            opacity: 0.28,
            width: 1
          },
          move: {
            enable: true,
            speed: 0.75,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false
          }
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: {
              enable: true,
              mode: "grab"
            },
            onclick: {
              enable: true,
              mode: "push"
            },
            resize: true
          },
          modes: {
            grab: {
              distance: 155,
              line_linked: {
                opacity: 0.55
              }
            },
            push: {
              particles_nb: 3
            }
          }
        },
        retina_detect: true
      });
    } catch (error) {
      initCanvasParticles(target);
    }
  };
})();
