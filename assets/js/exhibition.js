/* ==========================================================================
   THE EXHIBITION — Single-page interactions (vanilla JS, no dependencies)
   Reference layout: bar label/clock/progress · dock state · index dialog ·
   project & vault dialogs · career doors + career detail dialog with tabs ·
   skill showcase filters · evidence filters · scroll reveals · smooth anchors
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
  const secEls = Array.from(document.querySelectorAll("section[id^='room-'], #top"));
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
     Shared modal helpers
     --------------------------------------------------------------------- */
  const modalOpeners = new WeakMap();
  const openModal = (dialog, opener) => {
    if (!dialog || typeof dialog.showModal !== "function") return;
    if (dialog.open) return;
    modalOpeners.set(dialog, opener || document.activeElement);
    dialog.showModal();
    root.classList.add("is-locked");
  };
  const closeModal = (dialog) => {
    if (dialog && dialog.open) dialog.close();
  };
  const closeAllDialogs = () => {
    document.querySelectorAll("dialog[open]").forEach((d) => closeModal(d));
    root.classList.remove("is-locked");
  };

  /* ---------------------------------------------------------------------
     Directory dialog (the >_ index)
     --------------------------------------------------------------------- */
  const dir = document.getElementById("indexDialog");

  document.querySelectorAll("[data-open-index]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(dir, btn));
  });

  if (dir) {
    dir.querySelectorAll("[data-close-index]").forEach((btn) => btn.addEventListener("click", () => closeModal(dir)));
    dir.addEventListener("click", (event) => {
      if (event.target === dir) closeModal(dir);
      if (event.target.closest("a")) closeModal(dir);
    });
    dir.addEventListener("close", () => {
      root.classList.remove("is-locked");
      const opener = modalOpeners.get(dir);
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------------------
     Project + Skill Vault dialogs (all use .proj-dialog)
     --------------------------------------------------------------------- */
  document.querySelectorAll("[data-project-open], [data-vault-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project-open") || btn.getAttribute("data-vault-open");
      openModal(document.getElementById(id), btn);
    });
  });

  document.querySelectorAll(".proj-dialog").forEach((d) => {
    d.querySelectorAll("[data-project-close]").forEach((btn) => btn.addEventListener("click", () => closeModal(d)));
    d.addEventListener("click", (event) => {
      if (event.target === d) closeModal(d);
    });
    d.addEventListener("close", () => {
      root.classList.remove("is-locked");
      const opener = modalOpeners.get(d);
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
  });

  /* ---------------------------------------------------------------------
     Generic tabs (About topics)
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
      evGroups.forEach((g) => {
        if (!g.hidden) g.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      });
    });
  });

  /* ---------------------------------------------------------------------
     Room 05 — Four career doors → full-screen career detail dialog + tabs
     --------------------------------------------------------------------- */
  const careerDialog = document.getElementById("careerDialog");
  if (careerDialog) {
    const cfgEl = document.getElementById("careerConfig");
    let cfg = {};
    try { cfg = cfgEl ? JSON.parse(cfgEl.textContent) : {}; } catch (err) { cfg = {}; }
    const titleEl = document.getElementById("careerTitle");
    const tabsEl = document.getElementById("careerTabs");
    const bodyEl = careerDialog.querySelector(".career-dialog__body");
    const pages = Array.from(careerDialog.querySelectorAll("[data-career-panel]"));

    const showPage = (key, focusTab) => {
      pages.forEach((p) => { p.hidden = p.getAttribute("data-career-panel") !== key; });
      const tabButtons = tabsEl ? Array.from(tabsEl.querySelectorAll(".career-tab")) : [];
      tabButtons.forEach((b) => {
        const selected = b.getAttribute("data-career-tab") === key;
        b.setAttribute("aria-selected", selected ? "true" : "false");
        b.setAttribute("tabindex", selected ? "0" : "-1");
        if (selected && focusTab) b.focus({ preventScroll: true });
      });
      if (bodyEl) bodyEl.scrollTop = 0;
    };

    const openCareer = (key, opener) => {
      const conf = cfg[key];
      if (!conf) return;
      if (titleEl) titleEl.textContent = conf.title;
      if (tabsEl) {
        tabsEl.innerHTML = "";
        conf.tabs.forEach(([tabKey, label], idx) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "career-tab";
          b.textContent = label;
          b.setAttribute("role", "tab");
          b.setAttribute("data-career-tab", tabKey);
          b.setAttribute("aria-controls", "cp-" + tabKey);
          b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
          b.id = "ctab-" + tabKey;
          b.tabIndex = idx === 0 ? 0 : -1;
          b.addEventListener("click", () => showPage(tabKey, false));
          b.addEventListener("keydown", (event) => {
            const all = Array.from(tabsEl.querySelectorAll(".career-tab"));
            const i = all.indexOf(b);
            let next = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") next = all[(i + 1) % all.length];
            if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = all[(i - 1 + all.length) % all.length];
            if (event.key === "Home") next = all[0];
            if (event.key === "End") next = all[all.length - 1];
            if (next) {
              event.preventDefault();
              showPage(next.getAttribute("data-career-tab"), true);
            }
          });
          tabsEl.appendChild(b);
        });
        tabsEl.hidden = conf.tabs.length < 2;
      }
      pages.forEach((p) => { p.hidden = true; });
      showPage(conf.tabs[0][0], false);
      if (bodyEl) bodyEl.scrollTop = 0;
      openModal(careerDialog, opener);
      const back = careerDialog.querySelector("[data-career-close]");
      if (back) back.focus({ preventScroll: true });
    };

    document.querySelectorAll("[data-career-open]").forEach((btn) => {
      btn.addEventListener("click", () => openCareer(btn.getAttribute("data-career-open"), btn));
    });

    careerDialog.querySelectorAll("[data-career-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(careerDialog));
    });

    careerDialog.addEventListener("close", () => {
      root.classList.remove("is-locked");
      const opener = modalOpeners.get(careerDialog);
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------------------
     Room 03 — Skill categories, compact tiles, detail panel
     --------------------------------------------------------------------- */
  const skillTiles = Array.from(document.querySelectorAll("[data-skill-tile]"));
  const skillCats = Array.from(document.querySelectorAll("[data-skill-category]"));
  const skillTilesWrap = document.getElementById("skillTiles");
  const skillDetail = document.getElementById("skillDetail");
  const detail = {
    icon: document.getElementById("skillDetailIcon"),
    cat: document.getElementById("skillDetailCat"),
    name: document.getElementById("skillDetailName"),
    badgeRow: document.getElementById("skillDetailBadgeRow"),
    badge: document.getElementById("skillDetailBadge"),
    note: document.getElementById("skillDetailNote"),
    context: document.getElementById("skillDetailContext"),
    where: document.getElementById("skillDetailWhere"),
  };

  const retrigger = (el, cls) => {
    if (!el || reduceMotion.matches) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  };

  const paintSkill = (tile) => {
    if (!tile || !detail.name) return;
    const tileIcon = tile.querySelector(".skill-tile__icon");
    if (detail.icon && tileIcon) detail.icon.innerHTML = tileIcon.innerHTML;
    if (detail.cat) detail.cat.textContent = tile.getAttribute("data-skill-catname") || "";
    detail.name.textContent = tile.getAttribute("data-skill-name") || "";
    if (detail.badge) detail.badge.textContent = tile.getAttribute("data-skill-badge") || "";
    if (detail.badgeRow) detail.badgeRow.setAttribute("data-status", tile.getAttribute("data-skill-status") || "");
    if (detail.note) detail.note.textContent = tile.getAttribute("data-skill-note") || "";
    if (detail.context) detail.context.textContent = tile.getAttribute("data-skill-context") || "";
    if (detail.where) detail.where.textContent = tile.getAttribute("data-skill-where") || "";
  };

  const selectSkill = (tile, focus) => {
    if (!tile || tile.hidden) return;
    skillTiles.forEach((t) => t.setAttribute("aria-pressed", t === tile ? "true" : "false"));
    paintSkill(tile);
    retrigger(skillDetail, "is-updating");
    if (focus) tile.focus({ preventScroll: true });
  };

  const showCategory = (cat) => {
    skillCats.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-skill-category") === cat ? "true" : "false"));
    skillTiles.forEach((t) => {
      t.hidden = t.getAttribute("data-skill-cat") !== cat;
    });
    const visible = skillTiles.filter((t) => !t.hidden);
    visible.forEach((t, i) => t.style.setProperty("--i", i));
    const chosen = skillCats.find((b) => b.getAttribute("data-skill-category") === cat);
    if (skillTilesWrap && chosen) {
      const name = chosen.querySelector(".skill-cat__label");
      if (name) skillTilesWrap.setAttribute("aria-label", name.textContent.trim() + " skills");
      retrigger(skillTilesWrap, "is-switching");
    }
    const current = visible.find((t) => t.getAttribute("aria-pressed") === "true");
    selectSkill(current || visible[0], false);
  };

  if (skillTiles.length) {
    skillTiles.forEach((tile) => {
      tile.addEventListener("click", () => selectSkill(tile, false));
    });
    skillCats.forEach((btn) => {
      btn.addEventListener("click", () => showCategory(btn.getAttribute("data-skill-category")));
    });
    const initial =
      skillTiles.find((t) => t.getAttribute("aria-pressed") === "true" && !t.hidden) ||
      skillTiles.find((t) => !t.hidden) ||
      skillTiles[0];
    paintSkill(initial);
  }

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
     Smooth anchor scrolling (close dialogs first)
     --------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      closeAllDialogs();
      const scroll = () => {
        const y = target.getBoundingClientRect().top + window.scrollY - (id === "#top" ? 0 : barH);
        window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion.matches ? "auto" : "smooth" });
        if (history.pushState) history.pushState(null, "", id);
      };
      window.requestAnimationFrame(scroll);
    });
  });
})();
