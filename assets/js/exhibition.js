/* ==========================================================================
   THE EXHIBITION — Single-page interactions (vanilla JS, no dependencies)
   Bar label/clock/progress · dock state · directory dialog · project dialogs ·
   tabs · evidence filters · scroll reveals · smooth anchor navigation
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bar = document.getElementById("bar");
  const barH = bar ? bar.getBoundingClientRect().height : 56;

  /* ---------------------------------------------------------------------
     Clock (reference top bar: "08:00 AM")
     --------------------------------------------------------------------- */
  const clockEl = document.getElementById("clock");
  const tick = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now
      .toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
      .replace(/\s/g, " ");
  };
  tick();
  window.setInterval(tick, 15000);

  /* ---------------------------------------------------------------------
     Sections, bar label and active dock item
     --------------------------------------------------------------------- */
  const secEls = Array.from(document.querySelectorAll("section[id^='room-'], #top, #doors"));
  const dock = document.getElementById("dock");
  const dockLinks = dock ? Array.from(dock.querySelectorAll(".dock__link")) : [];
  const labels = {};
  dockLinks.forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (href.startsWith("#room-")) labels[href] = a.getAttribute("data-label") || "";
  });

  const barLabel = document.getElementById("barLabel");
  const pctEl = document.getElementById("pct");
  const progressEl = document.getElementById("barProgress");
  let ticking = false;

  const updateScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;

    if (pctEl && progressEl) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((y / max) * 100))) : 0;
      pctEl.textContent = pct + "%";
      progressEl.style.width = pct + "%";
    }

    let current = null;
    for (const s of secEls) {
      const top = s.getBoundingClientRect().top + y;
      if (y + barH + window.innerHeight * 0.32 >= top) current = s;
      else break;
    }

    if (current) {
      if (current.id === "top") {
        if (barLabel) barLabel.textContent = "Entrance";
      } else if (current.id === "doors") {
        if (barLabel) barLabel.textContent = "Four doors";
      } else {
        const num = current.id.replace("room-", "");
        const href = "#" + current.id;
        if (barLabel) barLabel.textContent = num.padStart(2, "0") + " · " + (labels[href] || "");
      }
    }

    dockLinks.forEach((a) => {
      const active = current && current.id !== "top" && a.getAttribute("href") === "#" + current.id;
      a.classList.toggle("is-active", !!active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateScroll();

  /* ---------------------------------------------------------------------
     Directory dialog
     --------------------------------------------------------------------- */
  const dir = document.getElementById("indexDialog");
  let dirOpener = null;

  const openDir = (trigger) => {
    if (!dir || typeof dir.showModal !== "function") return;
    dirOpener = trigger || null;
    dir.showModal();
    root.classList.add("is-locked");
  };

  const closeDir = () => {
    if (dir && dir.open) dir.close();
  };

  document.querySelectorAll("[data-open-index]").forEach((btn) => {
    btn.addEventListener("click", () => openDir(btn));
  });

  if (dir) {
    dir.querySelectorAll("[data-close-index]").forEach((btn) => btn.addEventListener("click", closeDir));
    dir.addEventListener("click", (event) => {
      if (event.target === dir) closeDir();
      const link = event.target.closest("a");
      if (link) closeDir();
    });
    dir.addEventListener("close", () => {
      root.classList.remove("is-locked");
      if (dirOpener && dirOpener.isConnected) dirOpener.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------------------
     Project dialogs
     --------------------------------------------------------------------- */
  let projOpener = null;
  document.querySelectorAll("[data-project-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = document.getElementById(btn.getAttribute("data-project-open"));
      if (!d || typeof d.showModal !== "function") return;
      projOpener = btn;
      d.showModal();
      root.classList.add("is-locked");
    });
  });

  document.querySelectorAll(".proj-dialog").forEach((d) => {
    d.querySelectorAll("[data-project-close]").forEach((btn) => btn.addEventListener("click", () => d.close()));
    d.addEventListener("click", (event) => {
      if (event.target === d) d.close();
    });
    d.addEventListener("close", () => {
      root.classList.remove("is-locked");
      if (projOpener && projOpener.isConnected) projOpener.focus({ preventScroll: true });
    });
  });

  /* ---------------------------------------------------------------------
     Generic tabs (About topics, Career pathways)
     --------------------------------------------------------------------- */
  document.querySelectorAll("[data-tabs]").forEach((rootEl) => {
    const tabs = Array.from(rootEl.querySelectorAll("[role='tab']"));
    const panels = Array.from(rootEl.querySelectorAll("[role='tabpanel']"));
    if (!tabs.length) return;

    const activate = (tab, focus) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.setAttribute("tabindex", selected ? "0" : "-1");
      });
      panels.forEach((p) => {
        p.hidden = p.id !== tab.getAttribute("aria-controls");
      });
      if (focus) tab.focus({ preventScroll: true });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });
  });

  /* ---------------------------------------------------------------------
     Evidence filters
     --------------------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const evGroups = Array.from(document.querySelectorAll("[data-ev-group]"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      evGroups.forEach((g) => {
        g.hidden = filter !== "all" && g.getAttribute("data-ev-group") !== filter;
      });
      // reveal newly shown cards
      evGroups.forEach((g) => {
        if (!g.hidden) g.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      });
    });
  });

  /* ---------------------------------------------------------------------
     Door dialogs (Four main exhibition doors)
     --------------------------------------------------------------------- */
  const doorDialogs = Array.from(document.querySelectorAll(".door-dialog"));
  let doorOpener = null;

  document.querySelectorAll("[data-door-open]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const d = document.getElementById(trigger.getAttribute("data-door-open"));
      if (!d || typeof d.showModal !== "function") return;
      event.preventDefault();
      doorOpener = trigger;
      d.showModal();
      root.classList.add("is-locked");
    });
  });

  doorDialogs.forEach((d) => {
    d.querySelectorAll("[data-door-close]").forEach((btn) => d.addEventListener("click", (event) => {
      if (event.target.closest("[data-door-close]")) d.close();
    }));
    d.addEventListener("click", (event) => {
      if (event.target === d) d.close();
    });
    d.addEventListener("close", () => {
      root.classList.remove("is-locked");
      if (doorOpener && doorOpener.isConnected) doorOpener.focus({ preventScroll: true });
    });
  });

  /* ---------------------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    group.querySelectorAll("[data-reveal]").forEach((el, index) => {
      el.style.setProperty("--reveal-delay", Math.min(index * 70, 420) + "ms");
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
        { rootMargin: "0px 0px 8% 0px", threshold: 0.01 }
      );
      revealItems.forEach((el) => observer.observe(el));
    }
  }

  /* ---------------------------------------------------------------------
     Smooth anchor scrolling (CSS smooth + native; close dialogs first)
     --------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (event) => {
      if (event.defaultPrevented || a.hasAttribute("data-door-open")) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      document.querySelectorAll("dialog[open]").forEach((d) => {
        if (typeof d.close === "function") d.close();
      });
      root.classList.remove("is-locked");
      const scroll = () => {
        const y = target.getBoundingClientRect().top + window.scrollY - (id === "#top" ? 0 : barH);
        window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion.matches ? "auto" : "smooth" });
        if (history.pushState) history.pushState(null, "", id);
      };
      window.requestAnimationFrame(scroll);
    });
  });
})();
