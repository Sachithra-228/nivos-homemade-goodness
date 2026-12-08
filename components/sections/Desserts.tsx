"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { PuddingIcon } from "@/components/ui/icons";

// Caramel drips hanging from the top edge of the section.
const DRIPS = [
  { x: 40, w: 34, h: 70 },
  { x: 130, w: 26, h: 120 },
  { x: 210, w: 40, h: 60 },
  { x: 320, w: 30, h: 150 },
  { x: 420, w: 24, h: 90 },
  { x: 520, w: 38, h: 130 },
  { x: 640, w: 28, h: 70 },
  { x: 730, w: 34, h: 165 },
  { x: 840, w: 26, h: 95 },
  { x: 930, w: 40, h: 125 },
  { x: 1040, w: 30, h: 75 },
  { x: 1130, w: 26, h: 140 },
];

function dripPath({ x, w, h }: { x: number; w: number; h: number }) {
  const r = w / 2;
  return `M${x - r - 10} 0 C${x - r} 10 ${x - r} 14 ${x - r} 24 L${x - r} ${h - r} A${r} ${r} 0 0 0 ${x + r} ${h - r} L${x + r} 24 C${x + r} 14 ${x + r} 10 ${x + r + 10} 0 Z`;
}

export function Desserts({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  const layered = new Set(["biscuit-pudding", "classic-brownie", "brownie-chocochips"]);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce } = ctx;
    if (reduce) return simpleFades(ctx, "[data-card]");

    // Caramel drips grow as the section enters
    q("[data-drip]").forEach((el, i) => {
      gsap.from(el, { scaleY: 0.12, transformOrigin: "50% 0%", ease: "power1.in", scrollTrigger: { trigger: ref.current, start: "top 90%", end: "top 20%", scrub: 0.4 + (i % 4) * 0.25 } });
    });
    gsap.from(q("[data-drip-shine]"), { autoAlpha: 0, scrollTrigger: { trigger: ref.current, start: "top 40%", end: "top 20%", scrub: true } });

    q("[data-card]").forEach((card) => {
      reveal(gsap, card, { y: 50, autoAlpha: 0 }, { trigger: card, duration: 0.6 });
      const layers = [...card.querySelectorAll("[data-layer]")];
      if (layers.length) {
        // Layers drop in from the top and stack up from the bottom: biscuit → cream → chocolate
        reveal(gsap, layers.reverse(), { y: -140, autoAlpha: 0 }, { trigger: card, duration: 0.55, stagger: 0.22, ease: "bounce.out", delay: 0.15 });
      } else {
        reveal(gsap, card.querySelector("[data-card-img]"), { scale: 1.2 }, { trigger: card, duration: 0.8 });
      }
      reveal(gsap, card.querySelector("[data-tag]"), { rotate: -55 }, { trigger: card, transformOrigin: "50% 0%", ease: "elastic.out(1, 0.35)", duration: 1.5, delay: 0.4 });
    });
  });

  return (
    <section ref={ref} id="desserts" aria-labelledby="desserts-title" className="relative overflow-hidden pb-24 pt-44 sm:pt-52">
      <svg aria-hidden="true" viewBox="0 0 1200 180" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-36 w-full sm:h-48">
        <defs>
          <linearGradient id="caramel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7A3A12" />
            <stop offset="0.5" stopColor="#B5651D" />
            <stop offset="1" stopColor="#D98A3A" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1200" height="26" fill="url(#caramel)" />
        {DRIPS.map((d, i) => (
          <g key={i} data-drip>
            <path d={dripPath(d)} fill="url(#caramel)" />
            <ellipse data-drip-shine cx={d.x - d.w / 5} cy={d.h - d.w / 2} rx={d.w / 8} ry={d.w / 5} fill="#fff" opacity=".35" />
          </g>
        ))}
      </svg>

      <div className="relative mx-auto max-w-6xl px-5">
        <ChapterHeading titleId="desserts-title" chapter="Chapter 3" title="Desserts" icon={<PuddingIcon />} tagline="Silky puddings & fudgy brownies" />
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} layered={layered.has(p.slug)} imageClassName="aspect-square" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 270px" />
          ))}
        </div>
        <p className="mt-10 text-center font-script text-2xl font-bold text-choc-soft">Pick your size: perfect for one, or for the whole family</p>
      </div>
    </section>
  );
}
