/* ==========================================================================
   MIERA — Shared top navigation + landing hero interaction
   - responsive mobile menu (toggle, Escape, outside click, resize, focus)
   - scroll state + active nav link mapped to existing sections
   - subtle pointer parallax / 3D depth on desktop fine pointers only
   Does not add routes, fonts, or dependencies.
   ========================================================================== */

(() => {
  "use strict";

  const nav = document.getElementById("siteNav");
  if (!nav) return;

  const toggle = nav.querySelector(".site-nav__toggle");
  const menu = document.getElementById("siteNavMenu");
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const mobileMq = window.matchMedia("(max-width: 760px)");
  const scrollLinks = menu
    ? Array.from(menu.querySelectorAll(".site-nav__link")).filter((a) => !a.classList.contains("site-nav__link--cta"))
    : [];

  /* ---------------------------------------------------------------------
     Mobile navigation menu
     --------------------------------------------------------------------- */
  const setMenu = (open, opts) => {
    const isMobile = mobileMq.matches;
    const next = !!open && isMobile;
    nav.classList.toggle("is-open", next);
    if (toggle) {
      toggle.setAttribute("aria-expanded", next ? "true" : "false");
      toggle.setAttribute("aria-label", next ? "Close navigation menu" : "Open navigation menu");
      if (opts && opts.focusToggle) toggle.focus({ preventScroll: true });
    }
    if (menu) {
      if (isMobile && !next) menu.setAttribute("inert", "");
      else menu.removeAttribute("inert");
    }
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      setMenu(!nav.classList.contains("is-open"));
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("pointerdown", (event) => {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !(toggle && toggle.contains(event.target))
      ) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        event.preventDefault();
        setMenu(false, { focusToggle: true });
      }
    });
    const syncMenuMode = () => setMenu(false);
    if (mobileMq.addEventListener) mobileMq.addEventListener("change", syncMenuMode);
    else if (mobileMq.addListener) mobileMq.addListener(syncMenuMode);
    setMenu(false);
  }

  /* ---------------------------------------------------------------------
     Scroll state + active navigation state
     --------------------------------------------------------------------- */
  const targetIds = ["top", "room-1", "room-3", "room-4", "room-5", "contact"];
  const targets = [];
  targetIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) targets.push({ id, href: "#" + id, el });
  });

  let ticking = false;
  const updateNav = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    nav.classList.toggle("is-scrolled", y > 18);

    let current = "top";
    const line = y + 84 + window.innerHeight * 0.34;
    targets.forEach((t) => {
      const top = t.el.getBoundingClientRect().top + y;
      if (line >= top) current = t.id;
    });
    if (window.innerHeight + y >= root.scrollHeight - 8) current = "contact";

    scrollLinks.forEach((a) => {
      const active = a.getAttribute("href") === "#" + current;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    ticking = false;
  };

  const requestNavUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateNav);
    }
  };

  window.addEventListener("scroll", requestNavUpdate, { passive: true });
  window.addEventListener("resize", requestNavUpdate, { passive: true });
  window.addEventListener("hashchange", requestNavUpdate);
  updateNav();

  /* ---------------------------------------------------------------------
     About anchor: land exactly at the top of Room 01 so the floating nav
     never leaves a strip of the landing hero above the section. Scoped to
     #room-1 only; every other anchor keeps the native scroll behaviour.
     --------------------------------------------------------------------- */
  const aboutSection = document.getElementById("room-1");
  const aboutOffsetTop = () =>
    aboutSection
      ? aboutSection.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0)
      : 0;
  const goToAbout = (smooth) => {
    if (!aboutSection) return;
    window.scrollTo({
      top: aboutOffsetTop(),
      left: 0,
      behavior: smooth && !reduceMotion.matches ? "smooth" : "auto",
    });
  };

  document.addEventListener("click", (event) => {
    if (!event.target || !event.target.closest) return;
    const link = event.target.closest('a[href="#room-1"]');
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    goToAbout(true);
    if (window.history && window.history.pushState) {
      window.history.pushState(null, "", "#room-1");
    } else {
      window.location.hash = "#room-1";
    }
    requestNavUpdate();
  });

  const alignAboutHash = () => {
    if (!aboutSection || window.location.hash !== "#room-1") return;
    goToAbout(false);
    requestNavUpdate();
  };

  window.addEventListener("hashchange", alignAboutHash);
  window.addEventListener("popstate", alignAboutHash);
  window.addEventListener("load", alignAboutHash);
  window.addEventListener("pageshow", alignAboutHash);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignAboutHash);

  /* ---------------------------------------------------------------------
     Landing hero: subtle pointer parallax + 3D depth (desktop, motion-safe)
     --------------------------------------------------------------------- */
  const hero = document.getElementById("top");
  if (hero && hero.classList.contains("hero--portfolio")) {
    let raf = 0;
    let lastEvent = null;

    const clearHeroDepth = () => {
      lastEvent = null;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      ["--bg-x", "--bg-y", "--copy-x", "--copy-y", "--copy-rx", "--copy-ry"].forEach((prop) => {
        hero.style.removeProperty(prop);
      });
    };

    const applyHeroDepth = () => {
      raf = 0;
      if (!lastEvent) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (lastEvent.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (lastEvent.clientY - rect.top) / rect.height - 0.5));
      hero.style.setProperty("--bg-x", (-nx * 16).toFixed(2) + "px");
      hero.style.setProperty("--bg-y", (-ny * 10).toFixed(2) + "px");
      hero.style.setProperty("--copy-x", (nx * 5).toFixed(2) + "px");
      hero.style.setProperty("--copy-y", (ny * 3).toFixed(2) + "px");
      hero.style.setProperty("--copy-ry", (nx * 1.6).toFixed(2) + "deg");
      hero.style.setProperty("--copy-rx", (-ny * 1.2).toFixed(2) + "deg");
    };

    hero.addEventListener("pointermove", (event) => {
      if (reduceMotion.matches || !finePointer.matches) return;
      if (event.pointerType && event.pointerType !== "mouse") return;
      lastEvent = event;
      if (!raf) raf = window.requestAnimationFrame(applyHeroDepth);
    });
    hero.addEventListener("pointerleave", clearHeroDepth);
    hero.addEventListener("pointercancel", clearHeroDepth);
    window.addEventListener("blur", clearHeroDepth);

    const onMotionChange = () => {
      if (reduceMotion.matches) clearHeroDepth();
    };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", onMotionChange);
    else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);
  }
})();
