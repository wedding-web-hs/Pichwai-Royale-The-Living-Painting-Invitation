/* ==========================================================================
   PICHWAI ROYALE — GSAP SCROLL & ARTWORK ANIMATIONS
   - Scroll-driven painting atmosphere transitions & camera zoom coupling
   - Smooth reveal of hand-painted artwork
   - Animated blooming SVG lotus flowers
   - Interactive rotating ornamental mandala frames
   - 3D invitation-card tilt & dynamic gold foil glare
   ========================================================================== */

(function (global) {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setup3DCardTilt() {
    if (prefersReducedMotion) return;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 9.5;
        const rotX = -(y - 0.5) * 9.5;

        card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(4px)`;
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
        card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
        setTimeout(() => {
          card.style.transition = "";
        }, 550);
      });
    });
  }

  function setupInteractiveMandalas() {
    const mandalas = document.querySelectorAll("[data-interactive-mandala]");
    if (!mandalas.length || prefersReducedMotion || typeof gsap === "undefined") return;

    mandalas.forEach((wrap) => {
      const outer = wrap.querySelector(".mandala-ring-outer") || wrap;
      const inner = wrap.querySelector(".mandala-ring-inner");

      const outerTween = gsap.to(outer, {
        rotation: 360,
        duration: 54,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%"
      });

      let innerTween = null;
      if (inner) {
        innerTween = gsap.to(inner, {
          rotation: -360,
          duration: 38,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%"
        });
      }

      // Interactive speed-up & tilt angle response on hover/pointer move
      wrap.addEventListener("pointermove", (e) => {
        const rect = wrap.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        outerTween.timeScale(1 + Math.abs(dx) * 3.5);
        if (innerTween) innerTween.timeScale(1 + Math.abs(dx) * 4.5);
      });

      wrap.addEventListener("pointerleave", () => {
        gsap.to(outerTween, { timeScale: 1, duration: 0.8 });
        if (innerTween) gsap.to(innerTween, { timeScale: 1, duration: 0.8 });
      });
    });
  }

  function setupLotusBloomsAndPeacocks() {
    if (prefersReducedMotion || typeof gsap === "undefined") return;

    // Gentle living breathing sway on Hero Peacocks
    gsap.to(".left-peacock", {
      y: -8,
      rotation: 1.4,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    gsap.to(".right-peacock", {
      y: -8,
      rotation: -1.4,
      duration: 3.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Pond lotus gentle float
    document.querySelectorAll(".pond-lotus-cluster").forEach((el, idx) => {
      gsap.to(el, {
        y: "+=5",
        duration: 2.6 + (idx % 3) * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: idx * 0.25
      });
    });

    if (typeof ScrollTrigger === "undefined") return;

    // Animate each [data-lotus-bloom] divider petals from bud -> open bloom on scroll
    document.querySelectorAll("[data-lotus-bloom]").forEach((host) => {
      const petals = host.querySelectorAll(".lotus-petal");
      const stamens = host.querySelector(".gold-stamens");
      if (!petals.length) return;

      gsap.set(petals, { scale: 0.35, opacity: 0.25, transformOrigin: "50% 90%" });
      if (stamens) gsap.set(stamens, { scale: 0, opacity: 0, transformOrigin: "50% 90%" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: host,
          start: "top 88%",
          once: true
        }
      });

      tl.to(petals, {
        scale: 1,
        opacity: 1,
        duration: 1.05,
        stagger: 0.08,
        ease: "back.out(1.4)"
      });
      if (stamens) {
        tl.to(stamens, { scale: 1, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.55");
      }
    });
  }

  function setupScrollTransitions() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Scroll-driven Three.js camera zoom & header glass state
    ScrollTrigger.create({
      trigger: "#invitation-main",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (global.PichwaiScene3D) {
          global.PichwaiScene3D.setScrollProgress(self.progress);
        }
        const topbar = document.getElementById("royal-topbar");
        if (topbar) {
          topbar.classList.toggle("is-scrolled", window.scrollY > 48);
        }
      }
    });

    // 2. Scroll-driven painting atmosphere transitions per section
    const sections = document.querySelectorAll(".section[data-atmosphere]");
    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => setAtmosphere(sec),
        onEnterBack: () => setAtmosphere(sec)
      });
    });

    // 3. Smooth reveal of hand-painted artwork & editorial blocks
    if (!prefersReducedMotion) {
      document.querySelectorAll(".reveal-fade").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });

      document.querySelectorAll(".reveal-painting").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36, clipPath: "inset(8% 0% 10% 0% round 18px)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true
            }
          }
        );
      });
    }

    // 4. Love Story Golden Thread vertical scroll progress
    const thread = document.getElementById("story-thread-progress");
    const storyTimeline = document.querySelector(".story-timeline");
    if (thread && storyTimeline) {
      gsap.to(thread, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: storyTimeline,
          start: "top 70%",
          end: "bottom 65%",
          scrub: 0.4
        }
      });
    }
  }

  function setAtmosphere(sec) {
    const atm = sec.getAttribute("data-atmosphere") || "emerald";
    document.body.setAttribute("data-atm", atm);

    const id = sec.getAttribute("id");
    document.querySelectorAll(".royal-nav a[data-nav]").forEach((a) => {
      const href = a.getAttribute("href");
      a.classList.toggle("active", href === `#${id}`);
    });
  }

  function init() {
    setup3DCardTilt();
    setupInteractiveMandalas();
    setupLotusBloomsAndPeacocks();
    setupScrollTransitions();
  }

  global.PichwaiAnimations = {
    init
  };
})(window);
