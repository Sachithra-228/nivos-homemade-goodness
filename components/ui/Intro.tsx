"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeartIcon } from "./icons";

export const INTRO_DONE = "nivos:intro-done";

/** ≤1.2 s page-load intro: the heart beats, then the curtain lifts. Shortened on repeat visits in a session. */
export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("nivos-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sessionStorage.setItem("nivos-intro", "1");
    const t = setTimeout(() => setShow(false), seen || reduce ? 120 : 750);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) {
      (window as Window & { __nivosIntroDone?: boolean }).__nivosIntroDone = true;
      window.dispatchEvent(new Event(INTRO_DONE));
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden="true"
          className="fixed inset-0 z-[90] grid place-items-center bg-choc"
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 18%", borderBottomRightRadius: "50% 18%" }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center gap-3">
            <HeartIcon className="heartbeat size-16 text-berry" />
            <p className="font-display text-3xl font-bold text-cream">NIVOs</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Calls `fn` once the intro curtain has lifted (immediately if it already has). */
export function onIntroDone(fn: () => void): () => void {
  if ((window as Window & { __nivosIntroDone?: boolean }).__nivosIntroDone) {
    fn();
    return () => {};
  }
  window.addEventListener(INTRO_DONE, fn, { once: true });
  return () => window.removeEventListener(INTRO_DONE, fn);
}
