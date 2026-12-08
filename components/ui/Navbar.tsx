"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Logo } from "./Logo";
import { CartIcon } from "./icons";
import { selectCount, useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { scrollToId } from "./SmoothScroll";

export const NAV_LINKS = [
  { id: "short-eats", label: "Menu" },
  { id: "build-box", label: "Build a Box" },
  { id: "gifts", label: "Parties" },
  { id: "how-to-order", label: "How to Order" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [shrunk, setShrunk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useCart(selectCount);
  const openCart = useCart((s) => s.open);
  const hydrated = useHydrated();
  const [active, setActive] = useState("");
  useMotionValueEvent(scrollY, "change", (y) => {
    setShrunk(y > 40);
    const mid = window.innerHeight * 0.4;
    let cur = "";
    for (const l of NAV_LINKS) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= mid) cur = l.id;
    }
    setActive(cur);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/60 bg-cream/75 px-4 shadow-soft backdrop-blur-md transition-all duration-300 sm:px-6 ${
          shrunk ? "py-1" : "py-2.5"
        }`}
      >
        <a href="#top" onClick={go("top")} className="shrink-0 rounded-full" aria-label="NIVOs – back to top">
          <span className={`block origin-left transition-transform duration-300 ${shrunk ? "scale-[0.82]" : ""}`}>
            <Logo size="sm" tagline={false} />
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${active === l.id ? "text-white" : "text-choc hover:bg-blush/70"}`}
              >
                {active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-berry" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative grid size-11 place-items-center rounded-full bg-choc text-cream transition hover:bg-berry"
            aria-label={`Open cart${hydrated && count ? `, ${count} item${count === 1 ? "" : "s"}` : ""}`}
          >
            <CartIcon className="size-6" />
            <AnimatePresence>
              {hydrated && count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.3, y: -6 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="absolute -right-1 -top-1 grid min-w-6 place-items-center rounded-full bg-berry px-1.5 text-xs font-bold leading-6 text-white ring-2 ring-cream"
                  aria-hidden="true"
                >
                  {count > 99 ? "99+" : count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full bg-blush/70 text-choc md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/60 bg-cream/95 p-3 shadow-lift backdrop-blur-md md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="block rounded-2xl px-4 py-3 font-medium text-choc hover:bg-blush/70">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
