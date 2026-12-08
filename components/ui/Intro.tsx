"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChefHat } from "./icons";

export const INTRO_DONE = "nivos:intro-done";

const LETTERS = ["N", "I", "V", "O", "s"];
const FIRST_VISIT_MS = 1900;

/**
 * Page-load intro: the chef's hat drops in, the NIVOs letters rise one by one, "Homemade Goodness"
 * writes itself under a growing icing line, then the curtain lifts. Shortened on repeat visits in a session.
 */
export function Intro() {
  const [show, setShow] = useState(true);
  const [quick, setQuick] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("nivos-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sessionStorage.setItem("nivos-intro", "1");
    if (seen || reduce) setQuick(true);
    const t = setTimeout(() => setShow(false), seen || reduce ? 120 : FIRST_VISIT_MS);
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
          className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-choc"
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 18%", borderBottomRightRadius: "50% 18%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* soft glows */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-berry/25 blur-3xl"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{ backgroundImage: "radial-gradient(#F6C9D3 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }}
          />

          {!quick && (
            <div className="relative flex flex-col items-center leading-none text-cream">
              <motion.span
                initial={{ y: -120, rotate: -25, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                className="relative z-10 -mb-3 block w-16 sm:w-20"
              >
                <ChefHat className="w-full text-cream" />
              </motion.span>

              <span className="flex items-end font-display text-7xl font-bold tracking-tight sm:text-8xl" style={{ textShadow: "0 4px 0 rgb(194 24 91 / .55)" }}>
                {LETTERS.map((l, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-2">
                    <motion.span
                      className={`inline-block ${l === "s" ? "text-[0.62em] leading-[1.25]" : ""}`}
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 + i * 0.08 }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </span>

              <motion.span
                className="mt-1 font-script text-3xl font-bold text-blush sm:text-4xl"
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.6 }}
                animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 0.85 }}
              >
                Homemade Goodness
              </motion.span>

              <span className="mt-6 block h-[3px] w-44 overflow-hidden rounded-full bg-cream/15">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-blush via-berry to-blush"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  style={{ transformOrigin: "0% 50%" }}
                  transition={{ duration: (FIRST_VISIT_MS - 200) / 1000, ease: "easeInOut" }}
                />
              </span>
            </div>
          )}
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
