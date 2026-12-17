/* ==========================================================================
   THE EXHIBITION — Shared interactions (vanilla JavaScript, no dependencies)
   1. Header state + reading progress
   2. Rooms overlay (native <dialog>, focus handled by the browser)
   3. Scroll reveals (IntersectionObserver, reduced-motion aware)
   4. Hero sculpture pointer parallax
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------------
     1. Header state + reading progress
     --------------------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("readProgress");
  let ticking = false;

  const updateScroll = () => {
    const scrollY = window.scrollY || 0;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (progressBar) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
      progressBar.style.width = pct + "%";
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScroll();

  /* ---------------------------------------------------------------------
     2. Rooms overlay
     --------------------------------------------------------------------- */
  const rooms = document.getElementById("roomsOverlay");
  const roomsTrigger = document.querySelector(".rooms-trigger");
  const roomsClose = rooms ? rooms.querySelector("[data-rooms-close]") : null;

  const openRooms = () => {
    if (!rooms || typeof rooms.showModal !== "function") return;
    rooms.showModal();
    root.classList.add("is-locked");
    if (roomsTrigger) roomsTrigger.setAttribute("aria-expanded", "true");
  };

  const closeRooms = () => {
    if (!rooms || !rooms.open) return;
    rooms.close();
  };

  if (rooms && roomsTrigger) {
    roomsTrigger.setAttribute("aria-expanded", "false");

    roomsTrigger.addEventListener("click", openRooms);
    if (roomsClose) roomsClose.addEventListener("click", closeRooms);

    // Close when a room link is chosen (navigation follows naturally).
    rooms.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link) closeRooms();
    });

    rooms.addEventListener("close", () => {
      root.classList.remove("is-locked");
      if (roomsTrigger) {
        roomsTrigger.setAttribute("aria-expanded", "false");
        roomsTrigger.focus({ preventScroll: true });
      }
    });
  }

  /* ---------------------------------------------------------------------
     3. Scroll reveals
     --------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  // Stagger children inside any [data-reveal-group]
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const children = group.querySelectorAll("[data-reveal]");
    children.forEach((el, index) => {
      el.style.setProperty("--reveal-delay", Math.min(index * 80, 480) + "ms");
    });
  });

  if (revealItems.length) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.04 }
      );

      revealItems.forEach((el) => observer.observe(el));
    }
  }

  /* ---------------------------------------------------------------------
     4. Hero sculpture pointer parallax (subtle, fine pointers only)
     --------------------------------------------------------------------- */
  const hero = document.querySelector(".hero");

  if (hero && window.matchMedia("(pointer: fine)").matches) {
    let raf = null;

    const setParallax = (clientX, clientY) => {
      if (reduceMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      hero.style.setProperty("--px", (x * 2).toFixed(3));
      hero.style.setProperty("--py", (y * 2).toFixed(3));
    };

    hero.addEventListener("pointermove", (event) => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        setParallax(event.clientX, event.clientY);
        raf = null;
      });
    });

    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--px", "0");
      hero.style.setProperty("--py", "0");
    });
  }
})();
