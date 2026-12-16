"use client";

import { useEffect, useRef } from "react";

// Only animate newly seen, below-fold collections. Content never depends on the observer.
function revealCards(root: HTMLElement) {
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  const playing = new Set<Animation>();
  const observer = new IntersectionObserver(entries => {
    const rows = new Map<number, number>();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const { top } = entry.boundingClientRect;
      if (top < 100 || reduced.matches || entry.target.matches(":focus-within, :target")) continue;
      const row = Math.round(top);
      const index = rows.get(row) ?? 0;
      rows.set(row, index + 1);
      const animation = entry.target.animate(
        [{ opacity: .32, translate: "0 12px" }, { opacity: 1, translate: "0 0" }],
        { duration: 360, delay: Math.min(index, 2) * 55, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
      );
      playing.add(animation);
      animation.onfinish = () => playing.delete(animation);
    }
  });
  const cards = root.querySelectorAll(
    ".studio-works-section li, .studio-tool-card, .wi-card, .wi-board, .wi-highlight, [data-light='cover']"
  );
  for (const card of cards) if (card.getBoundingClientRect().top >= innerHeight) observer.observe(card);
  function stop() {
    observer.disconnect();
    playing.forEach(animation => animation.cancel());
    playing.clear();
    reduced.removeEventListener("change", stop);
  }
  reduced.addEventListener("change", stop);
  return stop;
}

// The page stays fully visible and navigable without JS.
export function StudioMotion() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;
    const mast = document.querySelector<HTMLElement>(".studio-mast");
    const stopReveals = revealCards(root);
    const controller = new AbortController();
    const { signal } = controller;
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const hero = root.querySelector<HTMLElement>(".studio-hero");
    const art = hero?.querySelector<HTMLElement>(".studio-orbit");
    const chapters = Array.from(root.querySelectorAll<HTMLAnchorElement>("aside nav a[href^='#']"))
      .map(link => ({ link, target: document.getElementById(link.hash.slice(1)) }));
    const menu = document.querySelector<HTMLDetailsElement>(".studio-mobile-menu");
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    let lit = new Set<HTMLElement>();
    let layoutChanged = true;

    const paint = () => {
      frame = 0;
      if (layoutChanged) {
        layoutChanged = false;
        mast?.toggleAttribute("data-compact", scrollY > 80);
        mast?.toggleAttribute("data-scrolled", scrollY > innerHeight);
        const max = document.documentElement.scrollHeight - innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        if (progress.current) progress.current.style.transform = "scaleX(" + ratio + ")";
        // Align the reading marker with the compact header, including short screens.
        const readingLine = Math.max(124, Math.min(innerHeight * .25, 210));
        let current: HTMLAnchorElement | undefined;
        for (const { link, target } of chapters) {
          if (target && (target.getBoundingClientRect().top <= readingLine || ratio === 1)) current = link;
        }
        for (const { link } of chapters) {
          if (link === current) {
            if (!link.hasAttribute("aria-current")) link.setAttribute("aria-current", "location");
          } else if (link.hasAttribute("aria-current")) link.removeAttribute("aria-current");
        }
      }

      const next = new Set<HTMLElement>();
      const updates = [];
      if (pointer && fine.matches && !document.querySelector("dialog[open]")) {
        const { x, y } = pointer;
        // Query at paint time so late-loading covers and newly uploaded images work too.
        const surfaces = root.querySelectorAll<HTMLElement>("[data-light], .yc-photo-view, .ys-art, .studio-tool-card, .wi-highlight");
        for (const surface of surfaces) {
          const box = surface.getBoundingClientRect();
          const dx = Math.max(box.left - x, x - box.right, 0);
          const dy = Math.max(box.top - y, y - box.bottom, 0);
          const distance = Math.hypot(dx, dy);
          if (distance >= 84 || !box.width || !box.height) continue;
          updates.push({ surface, x: x - box.left, y: y - box.top, light: 1 - distance / 84 });
          next.add(surface);
        }
      }
      // Batch writes so proximity checks never force a layout for each tile.
      for (const {surface, x, y, light} of updates) {
        surface.style.setProperty("--beam-x", x + "px");
        surface.style.setProperty("--beam-y", y + "px");
        surface.style.setProperty("--light", String(light));
      }
      for (const surface of lit) if (!next.has(surface)) surface.style.removeProperty("--light");
      lit = next;
      if (hero && art) {
        const box = hero.getBoundingClientRect();
        const active = pointer && fine.matches && pointer.y >= box.top && pointer.y <= box.bottom;
        const x = active && pointer ? (pointer.x - box.left) / box.width - .5 : 0;
        const y = active && pointer ? (pointer.y - box.top) / box.height - .5 : 0;
        art.style.transform = `perspective(800px) rotateX(${-14*y}deg) rotateY(${18*x}deg) rotateZ(${12*x}deg)`;
      }
    };
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    function layout() { layoutChanged = true; schedule(); }
    function clear() { pointer = null; schedule(); }
    window.addEventListener("pointermove", e => {
      if (e.pointerType === "touch" || !fine.matches || pointer?.x === e.clientX && pointer.y === e.clientY) return;
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    }, { passive: true, signal });
    document.documentElement.addEventListener("pointerleave", clear, { signal });
    window.addEventListener("blur", clear, { signal });
    window.addEventListener("pointercancel", clear, { signal });
    fine.addEventListener("change", clear, { signal });
    window.addEventListener("scroll", layout, { passive: true, signal });
    window.addEventListener("resize", layout, { signal });
    window.addEventListener("pageshow", layout, { signal });
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    if (menu) {
      // Closing on click (after hit testing) avoids triggering content behind the menu.
      document.addEventListener("click", e => {
        if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
      }, { signal });
      document.addEventListener("focusin", e => {
        if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
      }, { signal });
      document.addEventListener("keydown", e => {
        if (menu.open && e.key === "Escape") {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      }, { signal });
    }
    schedule();
    return () => {
      stopReveals?.();
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={progress} className="studio-progress" aria-hidden="true" />;
}
