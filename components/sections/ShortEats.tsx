"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { CutletIcon, RollIcon } from "@/components/ui/icons";

/** Chapter 1 – horizontal pinned gallery on desktop, stacked reveals on mobile. */
export function ShortEats({ rolls, cutlets }: { rolls: Product[]; cutlets: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  const items = [...rolls, ...cutlets];

  useScrollScene(ref, (ctx) => {
    const { gsap, q, desktop, reduce } = ctx;
    if (reduce) return simpleFades(ctx, "[data-card]");
    const track = q("[data-track]")[0];
    if (!track) return;

    if (desktop) {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
      const scroll = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      });
      q("[data-card]").forEach((card) => {
        const st = { trigger: card, containerAnimation: scroll, start: "left 95%", end: "left 55%", scrub: 0.5 };
        gsap.from(card, { x: 140, rotate: 4, autoAlpha: 0, scrollTrigger: st });
        const img = card.querySelector("[data-card-img]");
        const tag = card.querySelector("[data-tag]");
        if (img) gsap.from(img, { scale: 1.25, scrollTrigger: st });
        if (tag) gsap.from(tag, { rotate: -55, transformOrigin: "50% 0%", ease: "elastic.out(1, 0.35)", duration: 1.6, scrollTrigger: { trigger: card, containerAnimation: scroll, start: "left 70%", toggleActions: "play none none reverse" } });
      });
    } else {
      q("[data-card]").forEach((card) => {
        reveal(gsap, card, { y: 60, autoAlpha: 0 }, { trigger: card, duration: 0.6 });
        reveal(gsap, card.querySelector("[data-card-img]"), { scale: 1.2 }, { trigger: card, duration: 0.8 });
        reveal(gsap, card.querySelector("[data-tag]"), { rotate: -55 }, { trigger: card, transformOrigin: "50% 0%", ease: "elastic.out(1, 0.35)", duration: 1.6, delay: 0.2 });
      });
    }
  });

  return (
    <section ref={ref} id="short-eats" aria-labelledby="short-eats-title" className="relative overflow-hidden py-20 md:flex md:h-screen md:items-center md:py-0">
      <div data-track className="flex flex-col gap-8 px-5 md:w-max md:flex-row md:items-center md:gap-10 md:pl-[6vw] md:pr-[10vw]">
        <div className="md:w-[34vw] md:max-w-lg md:shrink-0">
          <ChapterHeading titleId="short-eats-title" chapter="Chapter 1" title="Rolls & Cutlets" icon={<RollIcon />} tagline="Crispy, golden and made fresh" />
          <p className="mx-auto -mt-4 max-w-md text-center text-lg text-choc-soft">
            Sri Lankan short eats, hand-rolled and crumbed in our kitchen. The tea-time favourite for offices, parties and family visits.
          </p>
          <p className="mt-4 hidden items-center justify-center gap-2 text-sm font-medium text-choc-soft md:flex" aria-hidden="true">
            Keep scrolling <span className="text-xl">→</span>
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:flex md:gap-10">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} className="md:w-[22rem] md:shrink-0" />
          ))}
        </div>

        <aside className="mx-auto flex max-w-sm flex-col items-center rounded-[2rem] bg-choc p-8 text-center text-cream shadow-lift md:w-80 md:shrink-0" data-card>
          <CutletIcon className="size-12 text-blush" />
          <p className="mt-3 font-script text-3xl font-bold">Party platter?</p>
          <p className="mt-2 text-cream/85">Mix rolls and cutlets. Orders of 100 pieces or more get</p>
          <p className="mt-2 rounded-full bg-berry px-5 py-2 font-display text-2xl font-bold">10% OFF</p>
        </aside>
      </div>
    </section>
  );
}
