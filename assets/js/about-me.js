/* ==========================================================================
   THE EXHIBITION — Room 01 About Me interactions only
   3D flip card (click / Enter / Space) + subtle pointer tilt on desktop
   ========================================================================== */

(() => {
  "use strict";

  const section = document.getElementById("room-1");
  const card = document.getElementById("profileCard");
  if (!section || !card) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const front = card.querySelector(".profile-card__front");
  const back = card.querySelector(".profile-card__back");

  /* ---------------------------------------------------------------------
     Flip card: click / tap / Enter / Space
     --------------------------------------------------------------------- */
  const setFlipped = (flipped) => {
    card.classList.toggle("is-flipped", flipped);
    card.setAttribute("aria-pressed", flipped ? "true" : "false");
    if (front) front.setAttribute("aria-hidden", flipped ? "true" : "false");
    if (back) back.setAttribute("aria-hidden", flipped ? "false" : "true");
  };

  card.addEventListener("click", () => {
    setFlipped(!card.classList.contains("is-flipped"));
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      setFlipped(!card.classList.contains("is-flipped"));
    }
  });

  /* ---------------------------------------------------------------------
     Subtle pointer tilt (desktop / fine pointer only)
     --------------------------------------------------------------------- */
  const canTilt = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion.matches;

  let rect = null;
  let raf = null;

  const resetTilt = () => {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = null;
    }
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    rect = null;
  };

  const onEnter = () => {
    if (!canTilt()) return;
    rect = card.getBoundingClientRect();
  };

  const onMove = (event) => {
    if (!canTilt()) return;
    if (!rect) rect = card.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (raf) window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(() => {
      raf = null;
      if (!rect || !canTilt()) return;
      const px = (clientX - rect.left) / rect.width - 0.5;
      const py = (clientY - rect.top) / rect.height - 0.5;
      const max = 6.5;
      card.style.setProperty("--tilt-x", (-py * max * 2).toFixed(2) + "deg");
      card.style.setProperty("--tilt-y", (px * max * 2).toFixed(2) + "deg");
    });
  };

  card.addEventListener("pointerenter", onEnter);
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", resetTilt);
  card.addEventListener("pointercancel", resetTilt);
  card.addEventListener("blur", resetTilt);

  window.addEventListener("resize", () => { rect = null; }, { passive: true });

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", () => {
      if (reduceMotion.matches) resetTilt();
    });
  }
})();
