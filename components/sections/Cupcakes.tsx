"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { CupcakeIcon } from "@/components/ui/icons";
import { formatLkr } from "@/lib/format";

export function Cupcakes({ cupcakes, cakeCups }: { cupcakes: Product[]; cakeCups: Product[] }) {
  const ref = useRef<HTMLElement>(null);

  // Biggest 6-pack saving to advertise
  const maxSave = Math.max(0, ...cupcakes.flatMap((p) => p.variants.map((v) => (v.compareAtLkr ? v.compareAtLkr - v.priceLkr : 0))));

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce } = ctx;
    if (reduce) return simpleFades(ctx, "[data-card], [data-reveal]");
    q("[data-card]").forEach((card, i) => {
      reveal(gsap, card, { y: 120, rotate: [-10, 8, -6, 10, -8][i % 5] ?? 0, scale: 0.8, autoAlpha: 0 }, { trigger: card, start: "top 90%", duration: 0.9, ease: "back.out(1.5)" });
      reveal(gsap, card.querySelector("[data-tag]"), { rotate: -55 }, { trigger: card, start: "top 90%", transformOrigin: "50% 0%", ease: "elastic.out(1, 0.35)", duration: 1.6, delay: 0.5 });
    });
    reveal(gsap, q("[data-reveal]"), { scale: 0.6, rotate: -8, autoAlpha: 0 }, { trigger: q("[data-reveal]")[0], ease: "back.out(2)", duration: 0.6 });
  });

  return (
    <section ref={ref} id="cupcakes" aria-labelledby="cupcakes-title" className="relative overflow-hidden bg-gradient-to-b from-cream via-blush/30 to-cream py-24">
      <div className="relative mx-auto max-w-6xl px-5">
        <ChapterHeading titleId="cupcakes-title" chapter="Chapter 4" title="Cupcakes & Cake Cups" icon={<CupcakeIcon />} tagline="Soft, moist & full of happiness" />

        {maxSave > 0 && (
          <p data-reveal className="mx-auto mb-10 w-fit rotate-[-2deg] rounded-2xl bg-berry px-6 py-3 text-center font-display text-xl font-semibold text-white shadow-soft">
            6-pack deal: save up to {formatLkr(maxSave)} 🧁
          </p>
        )}

        <h3 className="mb-6 text-center font-script text-3xl font-bold text-choc">Cupcakes</h3>
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2" style={{ perspective: 1000 }}>
          {cupcakes.map((p) => (
            <ProductCard key={p.slug} product={p} tilt defaultVariant={Math.max(0, p.variants.findIndex((v) => v.compareAtLkr))} imageClassName="aspect-[4/3]" />
          ))}
        </div>

        <h3 className="mb-6 mt-16 text-center font-script text-3xl font-bold text-choc">Special Cake Cups</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1000 }}>
          {cakeCups.map((p) => (
            <ProductCard key={p.slug} product={p} tilt imageClassName="aspect-square" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px" />
          ))}
        </div>
      </div>
    </section>
  );
}
