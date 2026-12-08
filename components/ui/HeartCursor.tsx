"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { HeartIcon } from "./icons";

const CLICKABLE = "a, button, [role=radio], input, select, textarea, label";

/** Desktop-only heart cursor that grows over clickable items. */
export function HeartCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 700, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 700, damping: 40, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-heart-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      setHover(!!t?.closest(CLICKABLE));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-heart-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100]" style={{ x: sx, y: sy }}>
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 text-berry drop-shadow"
        animate={{ scale: hover ? 1.9 : 1, opacity: visible ? 1 : 0, rotate: hover ? -10 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <HeartIcon className="size-5" />
      </motion.div>
    </motion.div>
  );
}
