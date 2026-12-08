"use client";

import { MotionConfig } from "framer-motion";

/** Framer Motion follows the user's reduced-motion setting site-wide. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
