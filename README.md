# CinematicScroll

Static cinematic scrolling site built with Vanilla JS, GSAP ScrollTrigger, Lenis, particles.js, lazy video loading, animated counters, semantic HTML, and reduced-motion fallbacks.

## Structure

- `index.html` contains SEO metadata, JSON-LD, semantic sections, and real text content.
- `css/styles.css` defines the visual system, responsive layout, and `prefers-reduced-motion` fallback.
- `js/scroll.js` connects Lenis smooth scrolling with ScrollTrigger.
- `js/animations.js` contains scroll reveals, parallax motion, and pinned section behavior.
- `js/video-manager.js` lazy-loads section videos with Intersection Observer.
- `particles.js-master/particles.min.js` provides the local particles.js library.
- `js/particles.js` initializes the hero particle layer and disables it for reduced motion.
- `js/counters.js` animates statistic counters when they enter the viewport.
- `js/main.js` coordinates navigation, header state, and module startup.

## Theme and Motion

The default experience is dark cinematic mode. The navigation includes a light/dark toggle that stores the preference in `localStorage` using the `cinematic-theme` key. Theme colors are controlled through CSS variables on `:root` and `:root[data-theme="light"]`.

Text reveals are handled by `js/animations.js`. Headings and paragraphs with `.reveal-line` are split into rendered lines, then animated with a staggered GSAP reveal as each section enters the viewport.

## Replacing Assets

Put replacement videos in `assets/videos/` and update each section's `data-video` attribute in `index.html`. If mobile-specific loops are provided, put them in `assets/videos/mobile/` and set `data-video-mobile` on the same section. If `data-video-mobile` is empty, the desktop loop center-crops on mobile.

For best performance, keep only the hero video preloaded. Section videos should stay `preload="none"` and be loaded by `js/video-manager.js`.

The current source folder includes one very large loop: `assets/videos/15377744_1920_1080_24fps.mp4`. It is lazy-loaded, but it should be compressed or replaced with a WebM/optimized MP4 before client review if the target is interactive in under 3 seconds on 4G.

## Editing Copy

All visible copy lives directly in `index.html` for SEO. Section headings use real `h1` and `h2` elements, and each major region has an accessible label.

## Notes

The site is static and can be hosted on Netlify, Vercel, GitHub Pages, or any standard file host. GSAP and Lenis are loaded from CDNs; particles.js is loaded locally from `particles.js-master/particles.min.js`.
