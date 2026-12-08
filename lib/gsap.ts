"use client";

import { useEffect, type RefObject } from "react";
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

export type Gsap = typeof GsapType;
export type ST = typeof ScrollTriggerType;

let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | null = null;

/** Lazily loads GSAP + ScrollTrigger (kept out of the initial JS bundle). */
export function loadGsap() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    if (process.env.NODE_ENV !== "production") Object.assign(window, { __ST: st.ScrollTrigger, __gsap: g.gsap });
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return loading;
}

export const MQ = {
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

/** Dev only: add ?motion to the URL to force full animations even when the OS asks for reduced motion. */
function queries(): Record<keyof typeof MQ, string> {
  const force = process.env.NODE_ENV !== "production" && new URLSearchParams(window.location.search).has("motion");
  if (!force) return MQ;
  return { desktop: "(min-width: 768px)", mobile: "(max-width: 767px)", reduce: "(min-width: 100000px)" };
}

export type SceneCtx = {
  gsap: Gsap;
  ScrollTrigger: ST;
  q: (selector: string) => HTMLElement[];
  root: HTMLElement;
  desktop: boolean;
  mobile: boolean;
  reduce: boolean;
};

/**
 * Runs a scroll scene inside gsap.matchMedia scoped to `ref`. The setup runs once per matching
 * breakpoint (desktop / mobile / reduced-motion) and is fully reverted on change or unmount.
 */
export function useScrollScene(ref: RefObject<HTMLElement | null>, setup: (ctx: SceneCtx) => void | (() => void)) {
  useEffect(() => {
    let cancelled = false;
    let mm: ReturnType<Gsap["matchMedia"]> | undefined;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      const root = ref.current;
      if (cancelled || !root) return;
      mm = gsap.matchMedia(root);
      mm.add(queries(), (c) => {
        const cond = c.conditions as Record<keyof typeof MQ, boolean>;
        return setup({ gsap, ScrollTrigger, root, q: gsap.utils.selector(root), ...cond });
      });
      ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Reduced-motion fallback: simple opacity fades. */
export function simpleFades({ gsap, q }: SceneCtx, selector = "[data-reveal]") {
  q(selector).forEach((el) => reveal(gsap, el, { autoAlpha: 0 }, { trigger: el, start: "top 90%", duration: 0.6 }));
}

const NEUTRAL: Record<string, number> = { autoAlpha: 1, opacity: 1, x: 0, y: 0, xPercent: 0, yPercent: 0, rotate: 0, scale: 1, scaleX: 1, scaleY: 1 };

/**
 * One-shot entrance animation: from `fromVars` to the element's neutral state, played when `trigger`
 * enters the viewport. Uses fromTo with explicit end values so it is immune to refresh/pin reverts.
 */
export function reveal(
  gsap: Gsap,
  targets: gsap.TweenTarget,
  fromVars: gsap.TweenVars,
  opts: { trigger: Element | null | undefined; start?: string; duration?: number; ease?: string; stagger?: number; delay?: number; transformOrigin?: string },
) {
  if (!opts.trigger || (Array.isArray(targets) && targets.length === 0) || targets == null) return;
  const to: gsap.TweenVars = {};
  for (const k of Object.keys(fromVars)) if (k in NEUTRAL) to[k] = NEUTRAL[k];
  return gsap.fromTo(targets, fromVars, {
    ...to,
    duration: opts.duration ?? 0.7,
    ease: opts.ease ?? "power3.out",
    stagger: opts.stagger,
    delay: opts.delay,
    transformOrigin: opts.transformOrigin,
    scrollTrigger: { trigger: opts.trigger, start: opts.start ?? "top 85%", toggleActions: "play none none none" },
  });
}
