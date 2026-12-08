"use client";

import { useRef } from "react";
import { simpleFades, useScrollScene } from "@/lib/gsap";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { CartIcon, HeartIcon, WhatsAppIcon } from "@/components/ui/icons";
import { useCart } from "@/store/cart";

const STEPS = [
  { title: "Pick your treats", body: "Add your favourites to the cart and choose sizes or packs.", icon: CartIcon },
  { title: "Send via WhatsApp", body: "Fill in your details and we’ll get a neat order message, ready to send.", icon: WhatsAppIcon },
  { title: "Delivery or Pickup", body: "We deliver within 5 km of Kaduwela (charges vary) or you can pick up.", icon: HeartIcon },
];

export function HowToOrder() {
  const ref = useRef<HTMLElement>(null);
  const openCart = useCart((s) => s.open);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce, desktop } = ctx;
    if (reduce) return simpleFades(ctx, "[data-step]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 80%", end: "bottom 60%", scrub: 0.6 } });
    tl.from(q("[data-line]"), { [desktop ? "scaleX" : "scaleY"]: 0, transformOrigin: desktop ? "0% 50%" : "50% 0%", ease: "none", duration: 1 }, 0);
    q("[data-step]").forEach((s, i) => {
      tl.from(s, { y: 40, autoAlpha: 0, duration: 0.3 }, i * 0.35);
      tl.from(s.querySelector("[data-step-icon]"), { scale: 0, rotate: -45, ease: "back.out(3)", duration: 0.3 }, i * 0.35 + 0.05);
    });
  });

  return (
    <section ref={ref} id="how-to-order" aria-labelledby="how-title" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5">
        <ChapterHeading titleId="how-title" chapter="Easy as 1, 2, 3" title="How to Order" tagline="No sign-up, no payment online" />
        <ol data-steps className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          <span data-line aria-hidden="true" className="absolute left-9 top-4 h-[calc(100%-2rem)] w-1 rounded bg-[repeating-linear-gradient(180deg,#C2185B_0_10px,transparent_10px_18px)] md:left-[16%] md:right-[16%] md:top-9 md:h-1 md:w-auto md:bg-[repeating-linear-gradient(90deg,#C2185B_0_10px,transparent_10px_18px)]" />
          {STEPS.map((s, i) => (
            <li key={s.title} data-step className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span data-step-icon className="relative z-10 grid size-[4.5rem] shrink-0 place-items-center rounded-full bg-berry text-white shadow-lift ring-8 ring-cream">
                <s.icon className="size-8" />
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-choc font-display text-sm font-bold text-cream">{i + 1}</span>
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-choc">{s.title}</h3>
                <p className="mt-1 text-choc-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex justify-center">
          <button type="button" onClick={openCart} className="rounded-full bg-choc px-8 py-4 font-semibold text-cream shadow-soft transition hover:-translate-y-0.5 hover:bg-berry">
            View my cart &amp; order
          </button>
        </div>
      </div>
    </section>
  );
}
