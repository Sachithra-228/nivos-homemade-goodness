"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductImage } from "@/components/ui/ProductCard";
import { HeartIcon, LeafIcon, Sparks } from "@/components/ui/icons";

const STORY =
  "Every roll is rolled by hand, every pudding is set overnight, and every cake comes out of our own oven in Kaduwela. We cook the way our families taught us: real butter, fresh eggs, quality ingredients and plenty of love. No shortcuts, just homemade goodness made to share.";

const BADGES = [
  { label: "Homemade", icon: "🏡" },
  { label: "Quality Ingredients", icon: "🧈" },
  { label: "Perfect for Sharing", icon: "💝" },
];

export function Story({ image }: { image?: Product }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, desktop, reduce } = ctx;
    if (reduce) return simpleFades(ctx);

    const tl = gsap.timeline({
      scrollTrigger: desktop
        ? { trigger: ref.current, start: "top top", end: "+=140%", pin: true, scrub: 0.6 }
        : { trigger: ref.current, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
    });
    tl.from(q("[data-story-img]"), { scale: 0.55, rotate: -6, borderRadius: "50%", ease: "power2.out", duration: 1 }, 0)
      .fromTo(q("[data-word]"), { opacity: 0.12 }, { opacity: 1, stagger: 0.04, duration: 0.2, ease: "none" }, 0.1)
      .from(q("[data-badge]"), { scale: 0, rotate: -20, autoAlpha: 0, stagger: 0.15, duration: 0.4, ease: "back.out(2.5)" }, ">-0.2");
    reveal(gsap, q("[data-story-head] > *"), { y: 30, autoAlpha: 0 }, { trigger: q("[data-story-head]")[0], stagger: 0.1 });
  });

  return (
    <section ref={ref} id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-peach/60 py-20 md:flex md:min-h-screen md:items-center md:pt-28">
      <LeafIcon aria-hidden="true" className="absolute -left-4 top-10 w-24 rotate-12 text-leaf/70" />
      <LeafIcon aria-hidden="true" className="absolute -right-6 bottom-12 w-28 -rotate-[160deg] text-leaf/60" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div data-story-img className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift ring-8 ring-white">
            {image && <ProductImage product={{ ...image, imageAlt: "A freshly baked homemade butter cake from the NIVOs kitchen" }} sizes="(max-width: 768px) 90vw, 440px" />}
          </div>
          <span className="kraft absolute -bottom-5 -right-3 rotate-6 rounded-xl px-4 py-2 font-script text-2xl font-bold text-choc shadow-soft" aria-hidden="true">
            baked today ♥
          </span>
        </div>

        <div>
          <div data-story-head>
            <p className="font-script text-3xl font-bold text-berry">Our Story</p>
            <h2 id="story-title" className="mt-1 font-display text-4xl font-bold leading-tight text-choc sm:text-5xl">
              From our <span className="brush">kitchen</span> to your table
            </h2>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-choc sm:text-xl" data-reveal>
            {STORY.split(" ").map((w, i) => (
              <span key={i} data-word className="inline">
                {w}{" "}
              </span>
            ))}
          </p>

          <ul className="mt-8 flex flex-wrap gap-3" aria-label="What makes NIVOs special">
            {BADGES.map((b) => (
              <li key={b.label} data-badge data-reveal className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold text-choc shadow-soft ring-2 ring-blush">
                <span aria-hidden="true">{b.icon}</span>
                {b.label}
                <HeartIcon className="size-3.5 text-berry" />
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 font-script text-2xl font-bold text-choc-soft" data-reveal>
            <Sparks className="w-6 text-berry" /> Freshly made with love
          </p>
        </div>
      </div>
    </section>
  );
}
