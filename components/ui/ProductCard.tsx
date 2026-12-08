"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatLkr } from "@/lib/format";
import { imageMeta } from "@/lib/image-meta";
import { buildEnquiryMessage, waLink } from "@/lib/whatsapp";
import { useCart } from "@/store/cart";
import { WhatsAppIcon } from "./icons";
import { useHydrated } from "@/lib/use-hydrated";

const SPRINKLE_COLORS = ["#C2185B", "#F6C9D3", "#4F8A3C", "#C8945A", "#FFD54F", "#64B5F6"];

export function ProductImage({ product, sizes, className = "", priority = false }: { product: Product; sizes: string; className?: string; priority?: boolean }) {
  const meta = imageMeta[product.slug];
  return (
    <Image
      src={product.image}
      alt={product.imageAlt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={meta ? "blur" : "empty"}
      blurDataURL={meta?.blur}
      className={`object-cover ${className}`}
    />
  );
}

function Sprinkles({ burstKey }: { burstKey: number }) {
  return (
    <AnimatePresence>
      {burstKey > 0 && (
        <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          {Array.from({ length: 16 }, (_, i) => {
            const angle = (i / 16) * Math.PI * 2 + (burstKey % 3);
            const dist = 46 + ((i * 37) % 30);
            return (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 h-1.5 w-3 rounded-full"
                style={{ background: SPRINKLE_COLORS[i % SPRINKLE_COLORS.length] }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
                animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 10, opacity: 0, rotate: 200 + i * 25, scale: 1 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              />
            );
          })}
        </span>
      )}
    </AnimatePresence>
  );
}

export type ProductCardProps = {
  product: Product;
  tilt?: boolean;
  variant?: "default" | "wide";
  sizes?: string;
  className?: string;
  imageClassName?: string;
  /** Splits the image into 3 horizontal layers for the "stack up" reveal. */
  layered?: boolean;
  defaultVariant?: number;
};

export function ProductCard({ product, tilt = false, sizes = "(max-width: 768px) 85vw, 340px", className = "", imageClassName = "aspect-[4/3]", layered = false, defaultVariant = 0 }: ProductCardProps) {
  const [variantIdx, setVariantIdx] = useState(defaultVariant);
  const [burst, setBurst] = useState(0);
  const add = useCart((s) => s.add);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const groupId = useId();
  const v = product.variants[variantIdx] ?? product.variants[0];

  // 3D tilt
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 18 });
  const tiltOn = tilt && hydrated && !reduce;

  if (!v) return null;

  const onAdd = () => {
    add({
      variantId: v.id,
      productSlug: product.slug,
      name: product.name,
      variantLabel: v.label,
      priceLkr: v.priceLkr,
      pieces: v.pieces,
      image: product.image,
    });
    setBurst((b) => b + 1);
  };

  return (
    <motion.article
      ref={ref}
      data-card
      className={`group relative flex flex-col rounded-[1.75rem] bg-white/90 p-3 shadow-soft ring-1 ring-choc/5 ${className}`}
      style={tiltOn ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      onPointerMove={
        tiltOn
          ? (e) => {
              const r = ref.current?.getBoundingClientRect();
              if (!r) return;
              mx.set((e.clientX - r.left) / r.width);
              my.set((e.clientY - r.top) / r.height);
            }
          : undefined
      }
      onPointerLeave={tiltOn ? () => (mx.set(0.5), my.set(0.5)) : undefined}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className={`relative overflow-hidden rounded-[1.3rem] bg-peach ${imageClassName}`}>
        {layered ? (
          ["inset(0 0 66.6% 0)", "inset(33.3% 0 33.3% 0)", "inset(66.6% 0 0 0)"].map((clip, i) => (
            <div key={i} data-layer={i} aria-hidden={i > 0} className="absolute inset-0" style={{ clipPath: clip }}>
              <ProductImage product={product} sizes={sizes} />
            </div>
          ))
        ) : (
          <div data-card-img className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
            <ProductImage product={product} sizes={sizes} />
          </div>
        )}
        {v.compareAtLkr && (
          <span className="absolute bottom-3 left-3 rounded-full bg-berry px-3 py-1 text-xs font-semibold text-white shadow">
            Save {formatLkr(v.compareAtLkr - v.priceLkr)}
          </span>
        )}
        <a
          href={waLink(buildEnquiryMessage(product.name, v.label, v.priceLkr))}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/95 text-whatsapp-dark shadow transition hover:scale-110 hover:bg-whatsapp hover:text-white"
          aria-label={`Ask about ${product.name} on WhatsApp (opens in a new tab)`}
        >
          <WhatsAppIcon className="size-5" />
        </a>
      </div>

      {/* Hanging kraft price tag */}
      <div data-tag className="pointer-events-none absolute left-6 -top-1 z-10 origin-top" aria-hidden="true">
        <span className="mx-auto block h-5 w-px bg-choc-soft/60" />
        <span className="kraft relative block rounded-lg px-3 pb-2 pt-3 text-center font-display text-lg font-bold leading-none text-choc shadow-soft [clip-path:polygon(20%_0,80%_0,100%_18%,100%_100%,0_100%,0_18%)]">
          <span className="absolute left-1/2 top-1.5 size-1.5 -translate-x-1/2 rounded-full bg-cream" />
          <span className="block pt-1 text-[0.65rem] font-medium uppercase tracking-wider text-choc/80">{v.label}</span>
          {formatLkr(v.priceLkr).replace("Rs. ", "Rs.")}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <h3 className="font-display text-xl font-semibold text-choc sm:text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-choc-soft">{product.description}</p>

        {product.variants.length > 1 && (
          <div role="radiogroup" aria-label={`${product.name} size`} className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((opt, i) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={i === variantIdx}
                id={`${groupId}-${i}`}
                onClick={() => setVariantIdx(i)}
                className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                  i === variantIdx ? "border-berry bg-berry text-white" : "border-choc/20 bg-cream text-choc hover:border-berry"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="leading-tight">
            <span className="block text-xs text-choc-soft">{v.label}</span>
            <span className="font-display text-2xl font-bold text-berry">{formatLkr(v.priceLkr)}</span>
            {v.compareAtLkr && (
              <span className="ml-2 text-sm text-choc-soft line-through">
                <span className="sr-only">was </span>
                {formatLkr(v.compareAtLkr)}
              </span>
            )}
          </p>
          <span className="relative">
            <button
              type="button"
              onClick={onAdd}
              disabled={!product.isAvailable}
              className="relative rounded-full active:scale-90 motion-reduce:active:scale-100 bg-choc px-4 py-2.5 text-sm font-semibold text-cream shadow-soft transition hover:bg-berry disabled:cursor-not-allowed disabled:opacity-50"
              aria-label={`Add ${product.name} (${v.label}) to cart`}
            >
              {product.isAvailable ? "Add to cart" : "Sold out"}
            </button>
            {hydrated && !reduce && <Sprinkles burstKey={burst} />}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
