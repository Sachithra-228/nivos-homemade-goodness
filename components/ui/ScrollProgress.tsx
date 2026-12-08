"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Scroll progress styled as a piped icing line. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1.5">
      <motion.div
        className="h-full origin-left rounded-r-full"
        style={{ scaleX, background: "repeating-linear-gradient(90deg, #F6C9D3 0 10px, #C2185B 10px 14px)" }}
      />
    </div>
  );
}
