"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { FlowerIcon } from "@/components/ui/icons";

function KokisShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
      <g fill="#E3A548" stroke="#B97A2A" strokeWidth="2">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <ellipse key={r} cx="30" cy="13" rx="7" ry="11" transform={`rotate(${r} 30 30)`} />
        ))}
      </g>
      <g fill="#FFF4EA">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <ellipse key={r} cx="30" cy="13" rx="2.6" ry="5" transform={`rotate(${r} 30 30)`} />
        ))}
      </g>
      <circle cx="30" cy="30" r="7" fill="#E3A548" stroke="#B97A2A" strokeWidth="2" />
    </svg>
  );
}

function CookieShape({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
      <circle cx="30" cy="30" r="26" fill="#F2D59B" stroke="#D2A55C" strokeWidth="2" />
      <path d="M16 24c6 3 10-2 15 1s9-1 13 2M18 36c5-2 9 3 14 0s8 2 11 0" stroke="#D2A55C" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Final resting spots (percent of section) around the cards.
const PIECES = [
  { k: "kokis", x: 4, y: 12, s: 70, r: 10 },
  { k: "cookie", x: 14, y: 72, s: 54, r: -10 },
  { k: "kokis", x: 86, y: 18, s: 60, r: -20 },
  { k: "cookie", x: 90, y: 66, s: 64, r: 25 },
  { k: "kokis", x: 2, y: 44, s: 48, r: 40 },
  { k: "cookie", x: 80, y: 88, s: 44, r: 0 },
  { k: "kokis", x: 92, y: 42, s: 50, r: 15 },
  { k: "kokis", x: 20, y: 92, s: 44, r: -30 },
  { k: "cookie", x: 9, y: 28, s: 38, r: 12 },
  { k: "kokis", x: 72, y: 6, s: 40, r: 60 },
] as const;

export function Traditions({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce } = ctx;
    if (reduce) return simpleFades(ctx, "[data-card], [data-reveal]");

    // Kokis scatter wildly across the screen, then settle into place as you scroll.
    q("[data-piece]").forEach((el, i) => {
      gsap.from(el, {
        x: () => gsap.utils.random(-window.innerWidth * 0.5, window.innerWidth * 0.5),
        y: () => gsap.utils.random(-400, 200),
        rotate: () => gsap.utils.random(-540, 540),
        scale: 0.3 + (i % 3) * 0.3,
        autoAlpha: 0,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 15%", scrub: 0.8, invalidateOnRefresh: true },
      });
    });
    q("[data-card]").forEach((card, i) => {
      reveal(gsap, card, { y: 80, rotate: i % 2 ? 5 : -5, autoAlpha: 0 }, { trigger: card, duration: 0.8, ease: "back.out(1.4)" });
      reveal(gsap, card.querySelector("[data-tag]"), { rotate: -55 }, { trigger: card, transformOrigin: "50% 0%", ease: "elastic.out(1, 0.35)", duration: 1.6, delay: 0.4 });
    });
    reveal(gsap, q("[data-reveal]"), { y: 30, autoAlpha: 0 }, { trigger: ref.current, start: "top 70%", stagger: 0.1 });
  });

  return (
    <section ref={ref} id="traditions" aria-labelledby="traditions-title" className="relative overflow-hidden bg-gradient-to-b from-cream via-peach/70 to-cream py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PIECES.map((p, i) => (
          <span key={i} data-piece className={`absolute ${i > 5 ? "hidden md:block" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, transform: `translate(-50%, -50%) rotate(${p.r}deg)` }}>
            {p.k === "kokis" ? <KokisShape className="w-full drop-shadow" /> : <CookieShape className="w-full drop-shadow" />}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-5">
        <ChapterHeading titleId="traditions-title" chapter="Chapter 2" title="Sri Lankan Traditions" icon={<FlowerIcon />} tagline="Gnanakatha & Kokis" />
        <p data-reveal className="mx-auto -mt-4 mb-12 max-w-2xl text-center text-lg text-choc-soft">
          The crunchy, buttery sweets that fill every table at <em className="font-script text-2xl font-bold not-italic text-berry">Avurudu</em>. Made the traditional way, so every bite tastes like a visit to your grandmother&rsquo;s house.
        </p>
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} imageClassName="aspect-square" />
          ))}
        </div>
      </div>
    </section>
  );
}
