"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { loadGsap } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/** Smooth-scrolls to an element id (uses Lenis when active, native otherwise). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

export function SmoothScroll() {
  useEffect(() => {
    // The story is built from scroll-position-dependent pins; always start at the top
    // (or at the #hash target) instead of a restored mid-page position.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: Lenis | undefined;
    let tick: ((t: number) => void) | undefined;
    let cancelled = false;

    Promise.all([import("lenis"), loadGsap()]).then(([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
      if (cancelled) return;
      lenis = new LenisCtor({ lerp: 0.11, anchors: { offset: -70 }, allowNestedScroll: true });
      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      cancelled = true;
      if (tick) loadGsap().then(({ gsap }) => gsap.ticker.remove(tick!));
      lenis?.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}

/** Pause/resume page scroll (e.g. while the cart drawer is open). */
export function setScrollLocked(locked: boolean) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
