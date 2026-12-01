(() => {
  "use strict";

  const cards = [...document.querySelectorAll(".sector-card")];
  const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const supportsWipe = window.CSS?.supports("clip-path", "inset(0 30% 0 0)");

  if (!location.hash || location.hash === "#top") {
    document.body.classList.add("hero-entry");
  }
  if (!supportsWipe || !cards.length) return;

  let pendingFrame = null;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function drawSectorWipe() {
    pendingFrame = null;
    const viewport = window.innerHeight;
    const positions = cards.map(card => card.getBoundingClientRect().top);

    cards.forEach((card, index) => {
      const top = positions[index];
      const progress = clamp((viewport * 0.99 - top) / (viewport * 0.42), 0, 1);
      const reveal = 1 - (1 - progress) ** 2;
      const edge = Math.sin(Math.PI * progress) * 0.9;
      const offset = clamp((top / viewport - 0.35) * 24, -12, 12);
      card.style.setProperty("--photo-cut", ((1 - reveal) * 100).toFixed(2) + "%");
      card.style.setProperty("--shutter-light", edge.toFixed(2));
      card.style.setProperty("--photo-shift", offset.toFixed(1) + "px");
    });
  }

  function schedule() {
    if (motionPreference.matches && pendingFrame === null) {
      pendingFrame = requestAnimationFrame(drawSectorWipe);
    }
  }

  function syncPreference() {
    document.documentElement.classList.toggle("sector-motion", motionPreference.matches);
    if (motionPreference.matches) schedule();
    else if (pendingFrame !== null) {
      cancelAnimationFrame(pendingFrame);
      pendingFrame = null;
    }
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  motionPreference.addEventListener("change", syncPreference);
  const layout = new ResizeObserver(schedule);
  layout.observe(document.querySelector(".front"));
  layout.observe(document.querySelector(".sector-grid"));
  syncPreference();
})();
