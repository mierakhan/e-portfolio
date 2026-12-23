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
  const barH = bar
    ? bar.getBoundingClientRect().height
    : parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 56;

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

  /* Project screenshot galleries expose these sync hooks once initialised. */
  const pjGalleryApi = { setLightboxFromCard: null, resetCase: null };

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
     Animated dialogs: project case studies, preview lightbox, milestone plans
     (open/close animation, Escape, backdrop click, focus return, scroll lock)
     --------------------------------------------------------------------- */
  const closeAnimatedDialog = (dialog) => {
    if (!dialog || !dialog.open || dialog.classList.contains("is-closing")) return;
    if (reduceMotion.matches) {
      dialog.close();
      return;
    }
    dialog.classList.add("is-closing");
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
    }, 230);
  };

  const openAnimatedDialog = (dialog, opener) => {
    if (!dialog) return;
    dialog.classList.remove("is-closing");
    dialog.querySelectorAll("[data-case-scroll], [data-plan-scroll]").forEach((scroller) => {
      scroller.scrollTop = 0;
    });
    openModal(dialog, opener);
  };

  document.querySelectorAll("[data-case-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.getAttribute("data-case-open"));
      if (pjGalleryApi.resetCase) pjGalleryApi.resetCase(dialog);
      openAnimatedDialog(dialog, btn);
    });
  });

  document.querySelectorAll("[data-lightbox-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.getAttribute("data-lightbox-open"));
      if (pjGalleryApi.setLightboxFromCard) pjGalleryApi.setLightboxFromCard(btn, dialog);
      openAnimatedDialog(dialog, btn);
    });
  });

  document.querySelectorAll("[data-plan-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openAnimatedDialog(document.getElementById(btn.getAttribute("data-plan-open")), btn);
    });
  });

  document.querySelectorAll(".case-dialog, .lightbox-dialog, .plan-dialog").forEach((dialog) => {
    dialog.querySelectorAll("[data-case-close], [data-lightbox-close], [data-plan-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeAnimatedDialog(dialog));
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeAnimatedDialog(dialog);
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeAnimatedDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      dialog.classList.remove("is-closing");
      if (!document.querySelector("dialog[open]")) root.classList.remove("is-locked");
      const opener = modalOpeners.get(dialog);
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
     Room 09 — Evidence galleries: per-card image collections, 3D tilt,
     keyboard arrows and the enlarged image viewer (lightbox).
     --------------------------------------------------------------------- */
  const egCards = Array.from(document.querySelectorAll("[data-eg-gallery]"));
  const egLightbox = document.getElementById("evidenceLightbox");
  if (egCards.length && egLightbox) {
    const egFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const lbImg = egLightbox.querySelector("#egLightboxImg");
    const lbTitle = egLightbox.querySelector("#egLightboxTitle");
    const lbCaption = egLightbox.querySelector("[data-eg-lb-caption]");
    const lbCounter = egLightbox.querySelector("[data-eg-lb-counter]");
    const lbPrev = egLightbox.querySelector("[data-eg-lb-prev]");
    const lbNext = egLightbox.querySelector("[data-eg-lb-next]");
    const lbStage = egLightbox.querySelector("[data-eg-lb-stage]");

    const egSlides = (card) => Array.from(card.querySelectorAll(".eg-slide"));
    const egShow = (card, index, dir) => {
      const slides = egSlides(card);
      if (!slides.length) return;
      const total = slides.length;
      const next = ((index % total) + total) % total;
      slides.forEach((slide, i) => {
        const active = i === next;
        slide.classList.toggle("is-active", active);
        if (active) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
      });
      const counter = card.querySelector("[data-eg-counter]");
      const captionEl = card.querySelector(".eg-caption");
      const stageBtn = card.querySelector("[data-eg-open]");
      const caption = slides[next].getAttribute("data-eg-caption") || "";
      if (counter) counter.textContent = (next + 1) + " / " + total;
      if (captionEl) captionEl.textContent = caption;
      if (stageBtn) stageBtn.setAttribute("aria-label", "Open larger image: " + caption);
      card.dataset.egIndex = String(next);
      card.dataset.egDir = String(dir || 1);
    };

    let lbCard = null;
    let lbIndex = 0;
    let lbTotal = 0;

    const egLbUpdate = () => {
      if (!lbCard) return;
      const slides = egSlides(lbCard);
      lbTotal = slides.length;
      lbIndex = ((lbIndex % lbTotal) + lbTotal) % lbTotal;
      const slide = slides[lbIndex];
      const titleEl = lbCard.querySelector(".eg-body h4");
      lbImg.setAttribute("src", slide.getAttribute("src") || "");
      lbImg.setAttribute("alt", slide.getAttribute("alt") || "");
      lbTitle.textContent = titleEl ? titleEl.textContent : "Supporting evidence";
      lbCaption.textContent = slide.getAttribute("data-eg-caption") || "";
      lbCounter.textContent = (lbIndex + 1) + " / " + lbTotal;
      const single = lbTotal <= 1;
      lbPrev.hidden = single;
      lbNext.hidden = single;
    };

    const egLbStep = (delta) => {
      if (!lbCard || !egLightbox.open) return;
      lbIndex += delta;
      egLbUpdate();
    };

    const egLbOpen = (card, index, opener) => {
      lbCard = card;
      lbIndex = index;
      egLbUpdate();
      openAnimatedDialog(egLightbox, opener);
    };

    egCards.forEach((card) => {
      const slides = egSlides(card);
      if (!slides.length) return;
      const prev = card.querySelector("[data-eg-prev]");
      const next = card.querySelector("[data-eg-next]");
      const stageBtn = card.querySelector("[data-eg-open]");
      const inner = card.querySelector(".eg-card__inner");
      card.dataset.egIndex = "0";
      const total = slides.length;
      if (prev) prev.addEventListener("click", () => egShow(card, Number(card.dataset.egIndex || 0) - 1, -1));
      if (next) next.addEventListener("click", () => egShow(card, Number(card.dataset.egIndex || 0) + 1, 1));
      if (stageBtn) {
        stageBtn.addEventListener("click", () => egLbOpen(card, Number(card.dataset.egIndex || 0), stageBtn));
      }
      if (total > 1) {
        card.addEventListener("keydown", (event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          if (!event.target.closest("[data-eg-open], [data-eg-prev], [data-eg-next]")) return;
          event.preventDefault();
          egShow(card, Number(card.dataset.egIndex || 0) + (event.key === "ArrowLeft" ? -1 : 1), event.key === "ArrowLeft" ? -1 : 1);
        });
      }
      if (inner) {
        card.addEventListener("pointermove", (event) => {
          if (event.pointerType === "touch" || reduceMotion.matches || !egFine.matches) return;
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
          const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
          inner.style.setProperty("--eg-ry", ((px - 0.5) * 4.6).toFixed(2) + "deg");
          inner.style.setProperty("--eg-rx", ((0.5 - py) * 3.8).toFixed(2) + "deg");
          card.classList.add("is-tilting");
        });
        const resetTilt = () => {
          card.classList.remove("is-tilting");
          inner.style.removeProperty("--eg-rx");
          inner.style.removeProperty("--eg-ry");
        };
        card.addEventListener("pointerleave", resetTilt);
        card.addEventListener("pointercancel", resetTilt);
        card.addEventListener("blur", resetTilt);
      }
    });

    if (lbPrev) lbPrev.addEventListener("click", () => egLbStep(-1));
    if (lbNext) lbNext.addEventListener("click", () => egLbStep(1));
    if (lbStage) {
      lbStage.addEventListener("click", (event) => {
        if (event.target === lbStage) closeAnimatedDialog(egLightbox);
      });
    }
    egLightbox.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (lbTotal <= 1) return;
      event.preventDefault();
      egLbStep(event.key === "ArrowLeft" ? -1 : 1);
    });
    egLightbox.addEventListener("close", () => {
      lbCard = null;
      lbIndex = 0;
      lbTotal = 0;
    });
  }

  /* ---------------------------------------------------------------------
     Job advertisements — per-role screenshot galleries in the shared lightbox
     --------------------------------------------------------------------- */
  const jobPanels = Array.from(document.querySelectorAll("[data-job-panel]"));
  if (jobPanels.length && egLightbox) {
    const jLbImg = egLightbox.querySelector("#egLightboxImg");
    const jLbTitle = egLightbox.querySelector("#egLightboxTitle");
    const jLbCaption = egLightbox.querySelector("[data-eg-lb-caption]");
    const jLbCounter = egLightbox.querySelector("[data-eg-lb-counter]");
    const jLbPrev = egLightbox.querySelector("[data-eg-lb-prev]");
    const jLbNext = egLightbox.querySelector("[data-eg-lb-next]");
    const jLbStage = egLightbox.querySelector("[data-eg-lb-stage]");
    let jPanel = null;
    let jShots = [];
    let jIndex = 0;

    const jUpdate = () => {
      if (!jPanel || !jShots.length) return;
      jIndex = ((jIndex % jShots.length) + jShots.length) % jShots.length;
      const shot = jShots[jIndex];
      const img = shot.querySelector("img");
      const titleEl = jPanel.querySelector(".job-panel__title");
      jLbImg.setAttribute("src", img ? img.getAttribute("src") || "" : "");
      jLbImg.setAttribute("alt", img ? img.getAttribute("alt") || "" : "");
      jLbTitle.textContent = titleEl ? titleEl.textContent : "Job advertisement";
      jLbCaption.textContent = img ? img.getAttribute("alt") || "" : "";
      jLbCounter.textContent = (jIndex + 1) + " / " + jShots.length;
      const single = jShots.length <= 1;
      if (jLbPrev) jLbPrev.hidden = single;
      if (jLbNext) jLbNext.hidden = single;
    };

    const jStep = (delta) => {
      if (!jPanel || !egLightbox.open || jShots.length <= 1) return;
      jIndex += delta;
      jUpdate();
    };

    jobPanels.forEach((panel) => {
      const shots = Array.from(panel.querySelectorAll("[data-job-open]"));
      shots.forEach((btn, i) => {
        btn.addEventListener("click", () => {
          jPanel = panel;
          jShots = shots;
          jIndex = i;
          jUpdate();
          openAnimatedDialog(egLightbox, btn);
        });
      });
    });

    if (jLbPrev) jLbPrev.addEventListener("click", () => jStep(-1));
    if (jLbNext) jLbNext.addEventListener("click", () => jStep(1));
    egLightbox.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (!jPanel || jShots.length <= 1) return;
      event.preventDefault();
      jStep(event.key === "ArrowLeft" ? -1 : 1);
    });
    if (jLbStage) {
      jLbStage.addEventListener("click", (event) => {
        if (event.target === jLbStage && jPanel) closeAnimatedDialog(egLightbox);
      });
    }
    egLightbox.addEventListener("close", () => {
      jPanel = null;
      jShots = [];
      jIndex = 0;
    });
  }

  /* ---------------------------------------------------------------------
     Room 05 — Four career doors → cinematic doorway → career detail dialog
     Float is isolated on a wrapper; tilt/lift live on the frame; the
     original door PNGs are never modified. Career tabs/content unchanged.
     --------------------------------------------------------------------- */
  const careerDialog = document.getElementById("careerDialog");
  if (careerDialog) {
    const section5 = document.getElementById("room-5");
    const cfgEl = document.getElementById("careerConfig");
    let cfg = {};
    try { cfg = cfgEl ? JSON.parse(cfgEl.textContent) : {}; } catch (err) { cfg = {}; }
    const titleEl = document.getElementById("careerTitle");
    const leadEl = document.getElementById("careerLead");
    const numberEl = document.getElementById("careerNumber");
    const pathwayEl = document.getElementById("careerPathway");
    const categoryEl = document.getElementById("careerCategory");
    const badgeEl = document.getElementById("careerBadge");
    const badgeTextEl = document.getElementById("careerBadgeText");
    const tabsEl = document.getElementById("careerTabs");
    const pages = Array.from(careerDialog.querySelectorAll("[data-career-panel]"));
    const doors = Array.from(document.querySelectorAll("#room-5 [data-career-open]"));
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    let phase = "idle"; // idle | opening | open | closing | closing
    let seq = 0;
    let timers = [];
    let activeDoor = null;
    let savedGeometry = null;
    let cinema = null;
    let cinemaParts = null;

    /* Idle float wrapper + ground shadow (created once around the existing frame) */
    doors.forEach((door) => {
      const frame = door.querySelector(".door__frame");
      if (!frame) return;
      if (frame.parentElement && frame.parentElement.classList.contains("door__float")) return;
      const floatWrap = document.createElement("span");
      floatWrap.className = "door__float";
      frame.parentNode.insertBefore(floatWrap, frame);
      floatWrap.appendChild(frame);
      const shadow = document.createElement("span");
      shadow.className = "door__shadow";
      shadow.setAttribute("aria-hidden", "true");
      floatWrap.appendChild(shadow);
    });

    const resetDoorTilt = (door) => {
      if (!door) return;
      door.classList.remove("is-tilting");
      door.style.removeProperty("--tilt-x");
      door.style.removeProperty("--tilt-y");
    };
    const resetAllTilt = () => doors.forEach(resetDoorTilt);

    /* Pointer-only 3D tilt (no hover/tilt on touch devices or reduced motion) */
    doors.forEach((door) => {
      let raf = 0;
      let lastEvent = null;
      const applyTilt = () => {
        raf = 0;
        if (!lastEvent) return;
        const rect = door.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.max(0, Math.min(1, (lastEvent.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (lastEvent.clientY - rect.top) / rect.height));
        door.style.setProperty("--tilt-y", ((px - 0.5) * 9).toFixed(2) + "deg");
        door.style.setProperty("--tilt-x", ((0.5 - py) * 7).toFixed(2) + "deg");
        door.classList.add("is-tilting");
      };
      door.addEventListener("pointermove", (event) => {
        if (phase !== "idle" || reduceMotion.matches || !finePointer.matches) return;
        if (event.pointerType === "touch") return;
        lastEvent = event;
        if (!raf) raf = window.requestAnimationFrame(applyTilt);
      });
      const clearTilt = () => {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        lastEvent = null;
        resetDoorTilt(door);
      };
      door.addEventListener("pointerleave", clearTilt);
      door.addEventListener("pointercancel", clearTilt);
      door.addEventListener("blur", clearTilt);
    });

    const resetCareerScroll = () => {
      careerDialog.scrollTop = 0;
      careerDialog.classList.remove("is-scrolled");
    };

    let scrollRaf = 0;
    careerDialog.addEventListener("scroll", () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        careerDialog.classList.toggle("is-scrolled", careerDialog.scrollTop > 18);
      });
    }, { passive: true });

    const showPage = (key, focusTab) => {
      pages.forEach((p) => { p.hidden = p.getAttribute("data-career-panel") !== key; });
      const tabButtons = tabsEl ? Array.from(tabsEl.querySelectorAll(".career-tab")) : [];
      tabButtons.forEach((b) => {
        const selected = b.getAttribute("data-career-tab") === key;
        b.setAttribute("aria-selected", selected ? "true" : "false");
        b.setAttribute("tabindex", selected ? "0" : "-1");
        if (selected && focusTab) b.focus({ preventScroll: true });
      });
      resetCareerScroll();
    };

    const prepareCareer = (key) => {
      const conf = cfg[key];
      if (!conf) return null;
      if (titleEl) titleEl.textContent = conf.title;
      if (leadEl) leadEl.textContent = conf.lead || "";
      if (numberEl) numberEl.textContent = conf.number || "";
      if (pathwayEl) pathwayEl.textContent = conf.pathway || "";
      if (categoryEl) categoryEl.textContent = conf.category || "";
      if (badgeEl) badgeEl.hidden = !conf.badge;
      if (badgeTextEl && conf.badge) badgeTextEl.textContent = conf.badge;
      careerDialog.dataset.visual = conf.visual || "overview";
      careerDialog.dataset.career = key;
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
      resetCareerScroll();
      return conf;
    };

    const stopTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };
    const nextSeq = () => {
      stopTimers();
      seq += 1;
      return seq;
    };
    const after = (token, ms, fn) => {
      timers.push(window.setTimeout(() => { if (token === seq) fn(); }, ms));
    };

    const ensureCinema = () => {
      if (cinema) return;
      cinema = document.createElement("div");
      cinema.className = "door-cinema";
      cinema.setAttribute("aria-hidden", "true");
      cinema.innerHTML = `
        <div class="door-cinema__veil"></div>
        <div class="door-cinema__stage">
          <div class="door-cinema__doorway">
            <div class="door-cinema__portal">
              <div class="door-cinema__glow"></div>
              <div class="door-cinema__spill"></div>
              <div class="door-cinema__motes">
                <i style="--mx:31%;--md:0.14s;--mx-drift:-12px"></i>
                <i style="--mx:44%;--md:0.22s;--mx-drift:9px"></i>
                <i style="--mx:58%;--md:0.3s;--mx-drift:-8px"></i>
                <i style="--mx:69%;--md:0.18s;--mx-drift:14px"></i>
                <i style="--mx:50%;--md:0.38s;--mx-drift:4px"></i>
              </div>
            </div>
            <div class="door-cinema__leaf">
              <img class="door-cinema__leaf-img" alt="" decoding="async">
              <span class="door-cinema__leaf-shade"></span>
            </div>
          </div>
        </div>
        <div class="door-cinema__flash"></div>
      `;
      document.body.appendChild(cinema);
      cinemaParts = {
        stage: cinema.querySelector(".door-cinema__stage"),
        doorway: cinema.querySelector(".door-cinema__doorway"),
        leaf: cinema.querySelector(".door-cinema__leaf"),
        leafImg: cinema.querySelector(".door-cinema__leaf-img"),
      };
      cinema.addEventListener("click", () => {
        if (phase === "opening") cancelOpening();
        else if (phase === "closing") finishClosing();
      });
    };

    const clearCinemaWillChange = () => {
      if (!cinemaParts) return;
      cinemaParts.stage.style.willChange = "";
      cinemaParts.doorway.style.willChange = "";
      cinemaParts.leaf.style.willChange = "";
    };

    const resetCinema = () => {
      if (!cinema) return;
      cinema.classList.add("is-resetting");
      cinema.classList.remove("is-active", "is-leaving", "is-centred", "is-portal", "is-open", "is-zooming", "is-pulling", "is-closing-leaf", "is-fading-portal", "is-flashing", "is-returning");
      void cinema.offsetWidth;
      cinema.classList.remove("is-resetting");
      clearCinemaWillChange();
    };

    /* Freeze float (paused by #room-5.is-cinema) BEFORE measuring the door. */
    const measureDoor = (door) => {
      const img = door.querySelector(".door__img");
      const rect = (img || door).getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const aspect = img && img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : (rect.width && rect.height ? rect.width / rect.height : 2 / 3);
      const maxW = vw * (vw <= 640 ? 0.72 : 0.5);
      const maxH = vh * (vw <= 640 ? 0.56 : 0.68);
      let toH = Math.min(maxH, vw <= 640 ? 420 : 600);
      let toW = toH * aspect;
      if (toW > maxW) {
        toW = maxW;
        toH = toW / aspect;
      }
      const toLeft = (vw - toW) / 2;
      let toTop = Math.max(18, (vh - toH) / 2 - (vh > 700 ? 6 : 0));
      if (toTop + toH > vh - 18) toTop = Math.max(18, vh - 18 - toH);
      return {
        rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
        toLeft,
        toTop,
        toW,
        toH,
        travelX: rect.left - toLeft,
        travelY: rect.top - toTop,
        travelS: rect.width ? rect.width / toW : 1,
      };
    };

    const applyGeometry = (geo) => {
      if (!cinema) return;
      const st = cinema.style;
      st.setProperty("--to-left", `${geo.toLeft}px`);
      st.setProperty("--to-top", `${geo.toTop}px`);
      st.setProperty("--to-w", `${geo.toW}px`);
      st.setProperty("--to-h", `${geo.toH}px`);
      st.setProperty("--travel-x", `${geo.travelX}px`);
      st.setProperty("--travel-y", `${geo.travelY}px`);
      st.setProperty("--travel-s", `${geo.travelS}`);
    };

    const openReduced = (key, door) => {
      if (!cfg[key]) return;
      activeDoor = door;
      phase = "opening";
      openModal(careerDialog, door);
      careerDialog.classList.add("is-reduced-enter", "is-room-enter");
      const back = careerDialog.querySelector("[data-career-close]");
      if (back) back.focus({ preventScroll: true });
      phase = "open";
      const token = nextSeq();
      after(token, 230, () => careerDialog.classList.remove("is-reduced-enter", "is-room-enter"));
    };

    const startOpen = (key, door) => {
      if (!cfg[key]) return;
      if (!prepareCareer(key)) return;
      activeDoor = door;
      resetAllTilt();
      if (reduceMotion.matches) {
        openReduced(key, door);
        return;
      }
      phase = "opening";
      const token = nextSeq();
      ensureCinema();

      /* Pause the idle float and dim the siblings; then measure the frozen door. */
      if (section5) section5.classList.add("is-cinema");
      section5.classList.remove("is-finishing");
      doors.forEach((d) => d.classList.remove("is-launching"));
      door.classList.add("is-launching");
      void section5.offsetWidth;
      const geo = measureDoor(door);
      savedGeometry = geo;

      cinema.classList.add("is-resetting");
      cinema.classList.remove("is-hidden", "is-active", "is-leaving", "is-centred", "is-portal", "is-open", "is-zooming", "is-pulling", "is-closing-leaf", "is-fading-portal", "is-flashing", "is-returning");
      const imgEl = door.querySelector(".door__img");
      const src = imgEl ? imgEl.getAttribute("src") : "";
      if (src && cinemaParts.leafImg) cinemaParts.leafImg.src = src;
      applyGeometry(geo);
      void cinema.offsetWidth;
      cinema.classList.remove("is-resetting");
      cinemaParts.stage.style.willChange = "transform";
      cinemaParts.doorway.style.willChange = "transform";
      cinemaParts.leaf.style.willChange = "transform";

      root.classList.add("is-locked");
      cinema.classList.add("is-active");
      void cinema.offsetWidth;

      after(token, 20, () => cinema.classList.add("is-centred"));
      after(token, 360, () => cinema.classList.add("is-open", "is-portal"));
      after(token, 900, () => cinema.classList.add("is-zooming"));
      after(token, 1040, () => cinema.classList.add("is-flashing"));
      after(token, 1220, () => {
        if (phase !== "opening") return;
        openModal(careerDialog, door);
        careerDialog.classList.add("is-room-enter");
        phase = "open";
        const back = careerDialog.querySelector("[data-career-close]");
        if (back) back.focus({ preventScroll: true });
        after(token, 1100, () => careerDialog.classList.remove("is-room-enter"));
      });
      after(token, 1580, () => {
        if (!cinema) return;
        cinema.classList.remove("is-flashing", "is-active");
        cinema.classList.add("is-hidden");
        clearCinemaWillChange();
      });
    };

    const cancelOpening = () => {
      if (phase !== "opening") return;
      stopTimers();
      seq += 1;
      const opener = activeDoor;
      if (cinema) {
        cinema.classList.add("is-hidden");
        resetCinema();
      }
      careerDialog.classList.remove("is-room-enter", "is-closing", "is-reduced-leave", "is-reduced-enter");
      if (careerDialog.open) closeModal(careerDialog);
      if (section5) section5.classList.remove("is-cinema", "is-finishing");
      doors.forEach((d) => d.classList.remove("is-launching"));
      root.classList.remove("is-locked");
      activeDoor = null;
      phase = "idle";
      resetAllTilt();
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    };

    const finishClosing = () => {
      stopTimers();
      seq += 1;
      const opener = modalOpeners.get(careerDialog) || activeDoor;
      if (cinema) {
        cinema.classList.add("is-hidden");
        resetCinema();
      }
      if (section5) section5.classList.remove("is-cinema", "is-finishing");
      doors.forEach((d) => d.classList.remove("is-launching"));
      careerDialog.classList.remove("is-closing", "is-reduced-leave", "is-reduced-enter", "is-room-enter");
      root.classList.remove("is-locked");
      activeDoor = null;
      phase = "idle";
      if (careerDialog.open) closeModal(careerDialog);
      resetAllTilt();
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    };

    const startClose = () => {
      if (phase === "opening") {
        cancelOpening();
        return;
      }
      if (phase !== "open") return;
      if (reduceMotion.matches) {
        phase = "closing";
        const token = nextSeq();
        careerDialog.classList.remove("is-room-enter", "is-reduced-enter");
        careerDialog.classList.add("is-closing", "is-reduced-leave");
        after(token, 170, finishClosing);
        return;
      }

      phase = "closing";
      const token = nextSeq();
      careerDialog.classList.remove("is-room-enter");
      careerDialog.classList.add("is-closing");
      ensureCinema();

      if (activeDoor) {
        const fresh = measureDoor(activeDoor);
        savedGeometry = fresh;
        applyGeometry(fresh);
      }

      /* Restore the zoomed-open doorway behind the fading room, then reverse. */
      cinema.classList.add("is-resetting");
      cinema.classList.remove("is-hidden", "is-leaving", "is-flashing", "is-pulling", "is-closing-leaf", "is-fading-portal", "is-returning");
      cinema.classList.add("is-active", "is-centred", "is-portal", "is-open", "is-zooming");
      if (activeDoor && cinemaParts.leafImg) {
        const im = activeDoor.querySelector(".door__img");
        const src = im ? im.getAttribute("src") : "";
        if (src) cinemaParts.leafImg.src = src;
      }
      void cinema.offsetWidth;
      cinema.classList.remove("is-resetting");
      cinemaParts.stage.style.willChange = "transform";
      cinemaParts.doorway.style.willChange = "transform";
      cinemaParts.leaf.style.willChange = "transform";
      root.classList.add("is-locked");

      after(token, 200, () => {
        cinema.classList.remove("is-zooming");
        cinema.classList.add("is-pulling", "is-closing-leaf", "is-fading-portal");
      });
      after(token, 660, () => {
        if (!savedGeometry) return;
        const st = cinema.style;
        st.setProperty("--travel-x", `${savedGeometry.travelX}px`);
        st.setProperty("--travel-y", `${savedGeometry.travelY}px`);
        st.setProperty("--travel-s", `${savedGeometry.travelS}`);
        cinema.classList.remove("is-centred");
        cinema.classList.add("is-returning");
      });
      after(token, 900, () => {
        cinema.classList.add("is-leaving");
        if (section5) section5.classList.add("is-finishing");
      });
      after(token, 960, () => { if (activeDoor) activeDoor.classList.remove("is-launching"); });
      after(token, 1180, finishClosing);
    };

    doors.forEach((door) => {
      door.addEventListener("click", () => {
        if (phase === "opening") {
          cancelOpening();
          return;
        }
        if (phase === "closing") {
          finishClosing();
          return;
        }
        if (phase !== "idle") return;
        startOpen(door.getAttribute("data-career-open"), door);
      });
    });

    careerDialog.querySelectorAll("[data-career-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (phase === "open") startClose();
        else if (phase === "closing") finishClosing();
      });
    });

    careerDialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      if (phase === "open") startClose();
      else if (phase === "closing") finishClosing();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (phase === "opening") {
        event.preventDefault();
        cancelOpening();
      } else if (phase === "closing") {
        event.preventDefault();
        finishClosing();
      }
    });

    document.addEventListener("pointerdown", () => {
      if (phase === "closing" && !reduceMotion.matches) finishClosing();
    }, true);

    careerDialog.addEventListener("close", () => {
      if (phase !== "idle") return;
      if (cinema) {
        cinema.classList.add("is-hidden");
        resetCinema();
      }
      if (section5) section5.classList.remove("is-cinema", "is-finishing");
      doors.forEach((d) => d.classList.remove("is-launching"));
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
     Room 04 — Projects: vertical scroll → horizontal exhibition
     - Desktop/fine-pointer: pinned stage, vertical scroll drives the track.
     - Mobile/tablet/touch & reduced motion: natural horizontal swipe.
     --------------------------------------------------------------------- */
  const pjSection = document.getElementById("room-4");
  if (pjSection) {
    const pjScroll = pjSection.querySelector("[data-pj-scroll]");
    const pjStage = pjSection.querySelector("[data-pj-stage]");
    const pjViewport = pjSection.querySelector("[data-pj-viewport]");
    const pjTrack = pjSection.querySelector("[data-pj-track]");
    const pjCards = Array.from(pjSection.querySelectorAll("[data-pj-card]"));
    const pjProgress = pjSection.querySelector("[data-pj-progress]");
    const pjBar = pjSection.querySelector("[data-pj-bar]");
    const pjNow = pjSection.querySelector("[data-pj-now]");
    const pjTotal = pjSection.querySelector("[data-pj-total]");
    const pjHint = pjSection.querySelector("[data-pj-hint]");
    const pjCount = pjSection.querySelector("[data-pj-count]");
    const mqNarrow = window.matchMedia("(max-width: 900px)");
    const mqTouch = window.matchMedia("(hover: none) and (pointer: coarse)");
    let pjPinned = false;
    let pjMetrics = { top: 0, distance: 0, stageH: 0 };
    let pjFrame = 0;
    let pjMeasureFrame = 0;
    let lastCount = -1;

    if (pjTotal) pjTotal.textContent = String(pjCards.length).padStart(2, "0");

    const setPjProgress = (p) => {
      const clamped = Math.max(0, Math.min(1, Number.isFinite(p) ? p : 0));
      if (pjBar) pjBar.style.transform = "scaleX(" + clamped.toFixed(4) + ")";
      if (pjProgress) pjProgress.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      const count = pjCards.length
        ? Math.min(pjCards.length, Math.max(1, Math.round(clamped * (pjCards.length - 1)) + 1))
        : 1;
      if (pjNow && count !== lastCount) {
        lastCount = count;
        pjNow.textContent = String(count).padStart(2, "0");
        if (pjCount) pjCount.setAttribute("aria-label", "Project " + count + " of " + pjCards.length);
      }
      if (pjHint) {
        if (clamped >= 0.985) pjHint.textContent = "Continue to the next room ↓";
        else if (clamped <= 0.015) pjHint.textContent = pjPinned ? "Scroll to explore" : "Swipe to explore";
        else pjHint.textContent = pjPinned ? "Keep scrolling" : "Keep swiping";
      }
    };

    const applyPjPinned = () => {
      if (!pjPinned) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const raw = pjMetrics.distance > 0 ? (y - pjMetrics.top) / pjMetrics.distance : 1;
      const p = Math.max(0, Math.min(1, raw));
      if (pjTrack) pjTrack.style.transform = "translate3d(" + (-p * pjMetrics.distance).toFixed(2) + "px,0,0)";
      setPjProgress(p);
    };

    const updateNativeProgress = () => {
      if (pjPinned || !pjViewport) return;
      const max = pjViewport.scrollWidth - pjViewport.clientWidth;
      setPjProgress(max > 0 ? pjViewport.scrollLeft / max : 0);
    };

    const canPin = () => window.innerWidth > 900 && !mqTouch.matches && !reduceMotion.matches;

    const measureProjects = () => {
      if (!pjScroll || !pjStage || !pjViewport || !pjTrack) return;
      if (!canPin()) {
        pjSection.classList.remove("pj--pinned");
        pjPinned = false;
        pjScroll.style.height = "";
        pjTrack.style.transform = "";
        pjStage.style.removeProperty("--pj-vh");
        updateNativeProgress();
        return;
      }
      pjSection.classList.add("pj--pinned");
      pjStage.style.setProperty("--pj-vh", window.innerHeight + "px");
      const vw = pjViewport.clientWidth;
      const trackStyle = window.getComputedStyle(pjTrack);
      const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
      const cardsWidth = pjCards.reduce((sum, card) => sum + card.getBoundingClientRect().width, 0);
      const contentWidth = cardsWidth + Math.max(0, pjCards.length - 1) * gap;
      const distance = Math.max(0, Math.round(contentWidth - vw));
      if (distance < 40) {
        pjSection.classList.remove("pj--pinned");
        pjPinned = false;
        pjScroll.style.height = "";
        pjTrack.style.transform = "";
        pjStage.style.removeProperty("--pj-vh");
        updateNativeProgress();
        return;
      }
      const stageH = pjStage.offsetHeight || window.innerHeight;
      pjScroll.style.height = (stageH + distance) + "px";
      pjMetrics = {
        top: pjScroll.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0),
        distance,
        stageH,
      };
      pjPinned = true;
      pjViewport.scrollLeft = 0;
      applyPjPinned();
    };

    const scheduleMeasure = () => {
      if (pjMeasureFrame) return;
      pjMeasureFrame = window.requestAnimationFrame(() => {
        pjMeasureFrame = 0;
        measureProjects();
      });
    };

    window.addEventListener("scroll", () => {
      if (!pjPinned) return;
      if (pjFrame) return;
      pjFrame = window.requestAnimationFrame(() => {
        pjFrame = 0;
        applyPjPinned();
      });
    }, { passive: true });

    if (pjViewport) {
      pjViewport.addEventListener("scroll", updateNativeProgress, { passive: true });
    }

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure);
    window.addEventListener("pageshow", scheduleMeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleMeasure);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(scheduleMeasure);
      if (pjTrack) ro.observe(pjTrack);
      if (pjViewport) ro.observe(pjViewport);
    }
    const onPjMediaChange = () => scheduleMeasure();
    [mqNarrow, mqTouch, reduceMotion].forEach((mq) => {
      if (mq.addEventListener) mq.addEventListener("change", onPjMediaChange);
    });

    // Trackpad / horizontal wheel while pinned: map horizontal intent to vertical
    // progress, but never intercept at either boundary.
    pjSection.addEventListener("wheel", (event) => {
      if (!pjPinned || event.ctrlKey) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) + 1) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const dx = event.deltaX * unit;
      const y = window.scrollY || window.pageYOffset || 0;
      const raw = pjMetrics.distance > 0 ? (y - pjMetrics.top) / pjMetrics.distance : 1;
      const atStart = raw <= 0.001;
      const atEnd = raw >= 0.999;
      if ((atStart && dx < 0) || (atEnd && dx > 0)) return;
      event.preventDefault();
      window.scrollBy({ top: dx, behavior: "auto" });
    }, { passive: false });

    // Keep keyboard-focused cards visible while tabbing through the pinned track.
    if (pjTrack) {
      pjTrack.addEventListener("focusin", (event) => {
        if (!pjPinned) return;
        const card = event.target.closest("[data-pj-card]");
        if (!card) return;
        const idx = pjCards.indexOf(card);
        if (idx < 0) return;
        const cardRect = card.getBoundingClientRect();
        const viewRect = pjViewport.getBoundingClientRect();
        if (cardRect.left < viewRect.left - 2 || cardRect.right > viewRect.right + 2) {
          const target = pjMetrics.top + (pjCards.length > 1 ? (idx / (pjCards.length - 1)) * pjMetrics.distance : 0);
          window.scrollTo({ top: target, left: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
        }
      });
    }

    // Subtle pointer-driven 3D tilt on cards (desktop fine pointer, motion allowed).
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const resetTilt = (card) => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--pj-rx");
      card.style.removeProperty("--pj-ry");
    };
    pjCards.forEach((card) => {
      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        if (!finePointer.matches || reduceMotion.matches) return;
        card.classList.add("is-tilting");
      });
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        if (!finePointer.matches || reduceMotion.matches) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--pj-ry", (px * 4.2).toFixed(2) + "deg");
        card.style.setProperty("--pj-rx", (-py * 3.2).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => resetTilt(card));
      card.addEventListener("pointercancel", () => resetTilt(card));
    });
    const onMotionPrefChange = () => {
      if (reduceMotion.matches) pjCards.forEach(resetTilt);
      scheduleMeasure();
    };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", onMotionPrefChange);

    /* Project screenshot galleries: cards, case-study heroes and lightboxes.
       One engine drives prev/next arrows, counters, captions, thumbnails and
       keyboard arrows; single-image and placeholder projects render no arrows. */
    const pjGalleryInstances = new WeakMap();
    const setupPjGallery = (galleryRoot) => {
      const slides = Array.from(galleryRoot.querySelectorAll(".pj-slide"));
      if (!slides.length) return;
      const kind = galleryRoot.getAttribute("data-pj-gallery-kind") || "";
      const title = galleryRoot.getAttribute("data-pj-gallery-title") || "Project";
      const count = slides.length;
      const counter = galleryRoot.querySelector("[data-pj-counter]");
      const captionEl = galleryRoot.querySelector("[data-pj-caption]");
      const prev = galleryRoot.querySelector("[data-pj-prev]");
      const next = galleryRoot.querySelector("[data-pj-next]");
      const thumbs = Array.from(galleryRoot.querySelectorAll("[data-pj-thumb]"));
      const preview = galleryRoot.querySelector(".pj-card__preview-btn");
      const dialog = galleryRoot.closest("dialog");
      let index = 0;

      const apply = (i) => {
        index = ((i % count) + count) % count;
        slides.forEach((slide, k) => {
          const on = k === index;
          slide.classList.toggle("is-active", on);
          slide.setAttribute("aria-hidden", on ? "false" : "true");
        });
        thumbs.forEach((thumb, k) => {
          const on = k === index;
          thumb.classList.toggle("is-active", on);
          thumb.setAttribute("aria-pressed", on ? "true" : "false");
        });
        const cap = slides[index].getAttribute("data-caption") || "";
        if (counter) counter.textContent = (index + 1) + " / " + count;
        if (captionEl) captionEl.textContent = cap;
        if (preview && preview.tagName === "BUTTON") preview.setAttribute("aria-label", "Enlarge " + title + " screenshot " + (index + 1) + " of " + count + ": " + cap);
        const active = slides[index];
        if (active && active.loading === "lazy") active.loading = "eager";
        galleryRoot.setAttribute("data-pj-index", String(index));
      };

      if (prev) prev.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        apply(index - 1);
      });
      if (next) next.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        apply(index + 1);
      });
      thumbs.forEach((thumb, k) => {
        thumb.addEventListener("click", () => apply(Number(thumb.getAttribute("data-pj-thumb")) || k));
      });
      const onGalleryKey = (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const tag = event.target && event.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        event.preventDefault();
        apply(index + (event.key === "ArrowRight" ? 1 : -1));
      };
      if ((kind === "case" || kind === "lightbox") && dialog) {
        dialog.addEventListener("keydown", onGalleryKey);
      } else {
        galleryRoot.addEventListener("keydown", onGalleryKey);
      }
      if (kind === "lightbox" && dialog) {
        const stage = galleryRoot.querySelector(".lightbox-dialog__stage");
        if (stage) {
          stage.addEventListener("click", (event) => {
            if (event.target === stage) closeAnimatedDialog(dialog);
          });
        }
      }
      apply(0);
      pjGalleryInstances.set(galleryRoot, { apply, getIndex: () => index, count });
    };
    document.querySelectorAll("[data-pj-gallery]").forEach(setupPjGallery);

    pjGalleryApi.setLightboxFromCard = (btn, dialog) => {
      if (!dialog) return;
      const cardGallery = btn.closest("[data-pj-gallery]");
      const cardInst = cardGallery ? pjGalleryInstances.get(cardGallery) : null;
      const lbRoot = dialog.matches("[data-pj-gallery]") ? dialog : dialog.querySelector('[data-pj-gallery-kind="lightbox"]');
      const lbInst = lbRoot ? pjGalleryInstances.get(lbRoot) : null;
      if (cardInst && lbInst) lbInst.apply(cardInst.getIndex());
    };
    pjGalleryApi.resetCase = (dialog) => {
      if (!dialog) return;
      const caseRoot = dialog.querySelector('[data-pj-gallery-kind="case"]');
      const caseInst = caseRoot ? pjGalleryInstances.get(caseRoot) : null;
      if (caseInst) caseInst.apply(0);
    };

    measureProjects();
    window.setTimeout(scheduleMeasure, 250);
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
        const offset = id === "#top" || id === "#room-4" || id === "#room-1" ? 0 : barH;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion.matches ? "auto" : "smooth" });
        if (history.pushState) history.pushState(null, "", id);
      };
      window.requestAnimationFrame(scroll);
    });
  });
})();
