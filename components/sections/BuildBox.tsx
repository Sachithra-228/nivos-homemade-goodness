"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useSpring, useTransform, type PanInfo } from "framer-motion";
import type { Product } from "@/lib/types";
import { BOX_SLOTS, priceBox, singleVariant } from "@/lib/box";
import { formatLkr } from "@/lib/format";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { useCart } from "@/store/cart";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { GiftIcon } from "@/components/ui/icons";

type Slot = { key: number; product: Product };

function AnimatedPrice({ value }: { value: number }) {
  const mv = useSpring(0, { stiffness: 140, damping: 22 });
  const text = useTransform(mv, (v) => formatLkr(v));
  useEffect(() => {
    mv.set(value);
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

/** Client coordinates of where a drag ended (pointer events, with a page-coords fallback). */
function dropPoint(e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
  if ("clientX" in e && typeof e.clientX === "number") return { x: e.clientX, y: e.clientY };
  const t = "changedTouches" in e ? e.changedTouches[0] : undefined;
  if (t) return { x: t.clientX, y: t.clientY };
  return { x: info.point.x - window.scrollX, y: info.point.y - window.scrollY };
}

function inside(el: HTMLElement | null, p: { x: number; y: number }) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  const pad = 24;
  return p.x >= r.left - pad && p.x <= r.right + pad && p.y >= r.top - pad && p.y <= r.bottom + pad;
}

function useCanDrag() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const update = () => setCan(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return can;
}

function Treat({ product, onDrop, onAdd, onHover, full }: { product: Product; onDrop: (p: { x: number; y: number }) => boolean; onAdd: () => void; onHover: (over: boolean) => void; full: boolean }) {
  const v = singleVariant(product);
  const [dragging, setDragging] = useState(false);
  const canDrag = useCanDrag();
  if (!v) return null;
  return (
    <li data-treat-token className="relative">
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`Add ${product.name} (${formatLkr(v.priceLkr)}) to the box`}
        aria-disabled={full}
        drag={canDrag}
        dragSnapToOrigin
        dragElastic={0.9}
        dragMomentum={false}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        whileDrag={{ scale: 1.12, rotate: -6, zIndex: 60, cursor: "grabbing" }}
        onDragStart={() => setDragging(true)}
        onDrag={(e, info) => onHover(inside(document.getElementById("box-drop"), dropPoint(e, info)))}
        onDragEnd={(e, info) => {
          setDragging(false);
          onHover(false);
          onDrop(dropPoint(e, info));
        }}
        onTap={() => {
          if (!dragging) onAdd();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onAdd();
          }
        }}
        className={`relative flex select-none flex-col items-center rounded-2xl bg-white/90 p-2 pb-3 text-center shadow-soft ring-1 ring-choc/5 sm:rounded-[1.6rem] sm:p-3 sm:pb-4 ${canDrag ? "cursor-grab touch-none" : "cursor-pointer"}`}
        style={{ zIndex: dragging ? 60 : 1 }}
      >
        <span className="relative block size-16 overflow-hidden rounded-full ring-4 ring-blush sm:size-28">
          <Image src={product.image} alt="" fill sizes="112px" draggable={false} className="pointer-events-none object-cover" />
        </span>
        <span className="mt-2 font-display text-xs font-semibold leading-tight text-choc sm:mt-3 sm:text-base">{product.name}</span>
        <span className="mt-1 rounded-full bg-berry/10 px-2 py-0.5 text-xs font-semibold text-berry sm:px-3 sm:text-sm">{formatLkr(v.priceLkr)}</span>
      </motion.div>
    </li>
  );
}

export function BuildBox({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [over, setOver] = useState(false);
  const [note, setNote] = useState("");
  const keyRef = useRef(0);
  const shake = useAnimationControls();
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);

  const treats = products.filter((p) => p.isAvailable && singleVariant(p));
  const box = priceBox(slots.map((s) => s.product));
  const full = slots.length >= BOX_SLOTS;

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce } = ctx;
    if (reduce) return simpleFades(ctx, "[data-treat-token], [data-box]");
    reveal(gsap, q("[data-treat-token]"), { y: 80, rotate: (i: number) => (i % 2 ? 8 : -8), scale: 0.7, autoAlpha: 0 }, { trigger: q("[data-tray]")[0], start: "top 85%", stagger: 0.08, ease: "back.out(1.7)", duration: 0.8 });
    reveal(gsap, q("[data-box]"), { y: 120, rotate: 6, autoAlpha: 0 }, { trigger: q("[data-box]")[0], start: "top 90%", ease: "back.out(1.4)", duration: 1 });
    gsap.fromTo(q("[data-box-lid]"), { rotate: 0, y: 0 }, { rotate: -16, y: -18, ease: "none", scrollTrigger: { trigger: q("[data-box]")[0], start: "top 85%", end: "top 35%", scrub: 0.6 } });
  });

  const put = (product: Product) => {
    if (slots.length >= BOX_SLOTS) {
      shake.start({ x: [0, -10, 10, -7, 7, 0], transition: { duration: 0.45 } });
      setNote("The box is full. Tap a treat in the box to take it out.");
      return;
    }
    keyRef.current += 1;
    setSlots((s) => [...s, { key: keyRef.current, product }]);
    setNote(`${product.name} added to the box.`);
  };

  const takeOut = (key: number) => {
    setSlots((s) => s.filter((x) => x.key !== key));
  };

  const addToCart = () => {
    for (const l of box.lines) {
      const { qty, ...line } = l;
      add(line, qty);
    }
    setSlots([]);
    setNote("Box added to your cart.");
    openCart();
  };

  if (treats.length === 0) return null;

  return (
    <section ref={ref} id="build-box" aria-labelledby="build-box-title" className="relative select-none bg-gradient-to-b from-cream via-peach/70 to-cream py-24">
      <div className="mx-auto max-w-6xl px-5">
        <ChapterHeading titleId="build-box-title" title="Build Your Own Box" icon={<GiftIcon />} tagline="Drag your favourites into the box, or tap to add" />

        <div className="grid items-start gap-8 md:grid-cols-[1.1fr_1fr] md:gap-10">
          {/* Tray */}
          <div>
            <ul data-tray className="grid grid-cols-3 gap-2.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Treats you can add">
              {treats.map((p) => (
                <Treat key={p.slug} product={p} full={full} onHover={setOver} onAdd={() => put(p)} onDrop={(pt) => (inside(boxRef.current, pt) ? (put(p), true) : false)} />
              ))}
            </ul>
            <p className="mt-5 text-center text-sm text-choc-soft md:text-left">Six of the same cupcake? The 6-pack price is applied automatically.</p>
          </div>

          {/* Box */}
          <div className="md:sticky md:top-28">
            <motion.div data-box animate={shake} className="relative mx-auto w-full max-w-[26rem] pt-14">
              {/* lid */}
              <div data-box-lid className="kraft absolute inset-x-[-4%] top-0 h-16 origin-bottom-left rounded-xl shadow-lift" style={{ filter: "brightness(0.95)" }}>
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-berry" />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-cream px-3 py-0.5 font-script text-lg font-bold text-choc">NIVOs</span>
              </div>

              {/* body */}
              <div
                id="box-drop"
                ref={boxRef}
                className={`kraft relative rounded-b-[1.6rem] rounded-t-md p-4 shadow-lift transition-[box-shadow,transform] duration-200 sm:p-5 ${over ? "scale-[1.03] ring-4 ring-berry ring-offset-4 ring-offset-cream" : ""}`}
              >
                <div className="grid grid-cols-3 gap-3 rounded-xl bg-kraft-dark/60 p-3 shadow-[inset_0_6px_14px_rgb(74_38_23/0.35)]">
                  {Array.from({ length: BOX_SLOTS }, (_, i) => {
                    const s = slots[i];
                    return (
                      <div key={i} className="relative aspect-square rounded-full border-2 border-dashed border-cream/50 bg-choc/10">
                        <AnimatePresence>
                          {s && (
                            <motion.button
                              key={s.key}
                              type="button"
                              onClick={() => takeOut(s.key)}
                              aria-label={`Remove ${s.product.name} from the box`}
                              initial={{ scale: 0, y: -60, rotate: -30, opacity: 0 }}
                              animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
                              exit={{ scale: 0, y: -40, opacity: 0 }}
                              transition={{ type: "spring", stiffness: 420, damping: 16 }}
                              className="group absolute inset-0 overflow-hidden rounded-full ring-4 ring-cream shadow-soft"
                            >
                              <Image src={s.product.image} alt="" fill sizes="96px" className="object-cover" draggable={false} />
                              <span className="absolute inset-0 grid place-items-center bg-choc/60 text-xs font-semibold text-cream opacity-0 transition group-hover:opacity-100">Remove</span>
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
                {slots.length === 0 && (
                  <p className="pointer-events-none absolute inset-0 grid place-items-center px-8 text-center font-script text-2xl font-bold text-cream drop-shadow">Drop treats here</p>
                )}
              </div>
            </motion.div>

            {/* totals */}
            <div className="mx-auto mt-6 w-full max-w-[26rem] rounded-3xl bg-white/90 p-5 shadow-soft ring-1 ring-choc/5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="flex items-center gap-3 text-sm font-medium text-choc-soft">
                    {slots.length} of {BOX_SLOTS} treats
                    {slots.length > 0 && (
                      <button type="button" onClick={() => setSlots([])} className="font-semibold underline underline-offset-4 hover:text-berry">
                        Clear
                      </button>
                    )}
                  </p>
                  <p className="font-display text-4xl font-bold text-choc">
                    <AnimatedPrice value={box.total} />
                  </p>
                </div>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-blush/50">
                <motion.div className="h-full rounded-full bg-berry" animate={{ width: `${(slots.length / BOX_SLOTS) * 100}%` }} transition={{ type: "spring", stiffness: 200, damping: 24 }} />
              </div>

              <AnimatePresence>
                {box.saving > 0 && (
                  <motion.p
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mt-3 w-fit rounded-full bg-leaf/15 px-3 py-1 text-sm font-semibold text-leaf"
                  >
                    6-pack deal applied: you save {formatLkr(box.saving)}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={addToCart}
                disabled={slots.length === 0}
                className="mt-4 w-full rounded-full bg-berry px-6 py-3.5 font-semibold text-white shadow-soft transition enabled:hover:-translate-y-0.5 enabled:hover:bg-berry-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                Add box to cart
              </button>
              <p className="sr-only" aria-live="polite">
                {note} Box total {formatLkr(box.total)}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
