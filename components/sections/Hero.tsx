"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { useScrollScene } from "@/lib/gsap";
import { Logo } from "@/components/ui/Logo";
import { LeafIcon, Sparks, WhatsAppIcon, WhiskIcon } from "@/components/ui/icons";
import { ProductImage } from "@/components/ui/ProductCard";
import { scrollToId } from "@/components/ui/SmoothScroll";
import { onIntroDone } from "@/components/ui/Intro";
import { waLink } from "@/lib/whatsapp";

const FLOATERS = [
  { kind: "leaf", x: "6%", y: "18%", s: 44, r: -30, speed: 0.6, c: "text-leaf" },
  { kind: "sprinkle", x: "16%", y: "70%", s: 22, r: 12, speed: 1.2, c: "text-berry" },
  { kind: "leaf", x: "88%", y: "12%", s: 52, r: 120, speed: 0.9, c: "text-leaf/80" },
  { kind: "sprinkle", x: "92%", y: "58%", s: 28, r: -14, speed: 0.5, c: "text-blush" },
  { kind: "sprinkle", x: "46%", y: "8%", s: 16, r: 8, speed: 1.4, c: "text-berry/70" },
  { kind: "leaf", x: "52%", y: "88%", s: 36, r: 200, speed: 1.1, c: "text-leaf/70" },
  { kind: "sprinkle", x: "70%", y: "82%", s: 20, r: -20, speed: 0.8, c: "text-berry/60" },
  { kind: "leaf", x: "28%", y: "40%", s: 26, r: 60, speed: 1.6, c: "text-leaf/50" },
] as const;

export function Hero({ collage }: { collage: Product[] }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce } = ctx;
    if (reduce) return;

    // Parallax floaters
    q("[data-floater]").forEach((el) => {
      const speed = Number(el.dataset.speed ?? 1);
      gsap.to(el, { yPercent: -180 * speed, rotate: `+=${40 * speed}`, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    });

    // Intro timeline: hat drops, letters bounce up, tagline writes itself, collage + CTAs pop.
    gsap.set(q("[data-logo-hat]"), { y: -140, rotate: -25, autoAlpha: 0 });
    gsap.set(q("[data-logo-letter]"), { y: 70, autoAlpha: 0 });
    gsap.set(q("[data-logo-tag]"), { autoAlpha: 0, y: 10 });
    gsap.set(q("[data-write]"), { strokeDashoffset: 900, fillOpacity: 0 });
    gsap.set(q("[data-write-mask]"), { attr: { width: 0 } });
    gsap.set(q("[data-hero-fade]"), { autoAlpha: 0, y: 24 });
    gsap.set(q("[data-photo]"), { autoAlpha: 0, scale: 0.6, rotate: 0, x: 0, y: 40 });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    tl.to(q("[data-logo-hat]"), { y: 0, rotate: 0, autoAlpha: 1, duration: 0.7, ease: "bounce.out" })
      .to(q("[data-logo-letter]"), { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.07, ease: "back.out(2.6)" }, "-=0.35")
      .to(q("[data-logo-tag]"), { autoAlpha: 1, y: 0, duration: 0.4 }, "-=0.2")
      .to(q("[data-write-mask]"), { attr: { width: 1000 }, duration: 1.3, ease: "power1.inOut" }, "-=0.1")
      .to(q("[data-write]"), { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, "<")
      .to(q("[data-write]"), { fillOpacity: 1, duration: 0.4 }, "-=0.3")
      .to(q("[data-hero-fade]"), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=1.1")
      .to(q("[data-photo]"), { autoAlpha: 1, scale: 1, y: 0, rotate: (i: number) => [-8, 6, -4, 9][i] ?? 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.6)" }, "-=1.0");
    const off = onIntroDone(() => tl.play());

    // Collage fans out on scroll
    const fan = [
      { x: -120, y: -40, rotate: -22 },
      { x: 120, y: -60, rotate: 18 },
      { x: -90, y: 80, rotate: -14 },
      { x: 130, y: 90, rotate: 24 },
    ];
    q("[data-photo-wrap]").forEach((el, i) => {
      gsap.to(el, { ...fan[i], ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 } });
    });
    gsap.to(q("[data-hero-copy]"), { yPercent: -18, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: ref.current, start: "center center", end: "bottom top", scrub: true } });

    return () => off();
  });

  const [a, b, c, d] = collage;

  return (
    <section ref={ref} id="top" aria-label="Welcome to NIVOs" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32">
      {/* soft background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 size-[28rem] rounded-full bg-blush/50 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-peach blur-3xl" />
      </div>

      {FLOATERS.map((f, i) => (
        <span key={i} data-floater data-speed={f.speed} aria-hidden="true" className={`pointer-events-none absolute ${f.c}`} style={{ left: f.x, top: f.y, width: f.s, transform: `rotate(${f.r}deg)` }}>
          {f.kind === "leaf" ? <LeafIcon className="w-full" /> : <span className="block h-[0.4em] w-full rounded-full bg-current" style={{ height: f.s * 0.38 }} />}
        </span>
      ))}

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:grid-cols-[1.05fr_1fr] md:gap-8">
        <div data-hero-copy className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="sr-only">NIVOs Homemade Goodness – Freshly Made with Love in Kaduwela</h1>
          <Logo size="xl" />

          <svg viewBox="0 0 760 110" className="mt-4 w-full max-w-[32rem]" role="img" aria-label="Freshly Made with Love">
            <defs>
              <mask id="write-mask">
                <rect data-write-mask x="0" y="0" width="1000" height="120" fill="#fff" />
              </mask>
            </defs>
            <text
              data-write
              x="50%"
              y="78"
              textAnchor="middle"
              mask="url(#write-mask)"
              className="font-script"
              style={{ fontSize: 74, fontWeight: 700, fill: "var(--berry)", stroke: "var(--berry)", strokeWidth: 1.6, strokeDasharray: 900 }}
            >
              Freshly Made with Love
            </text>
          </svg>

          <p data-hero-fade className="mt-3 max-w-md text-lg text-choc-soft">
            Delicious homemade treats for every occasion: short eats, Sri Lankan sweets, desserts and cakes, baked in Kaduwela.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#short-eats"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("short-eats");
              }}
              className="rounded-full bg-berry px-7 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-berry-dark"
            >
              Explore the Menu
            </a>
            <a
              href={waLink("Hi NIVOs! I'd like to place an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp-dark px-7 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#0f7a40]"
            >
              <WhatsAppIcon className="size-5" />
              Order on WhatsApp
            </a>
          </div>

          <p data-hero-fade className="mt-6 flex items-center gap-2 text-sm font-medium text-choc-soft">
            <Sparks className="w-5 text-berry" /> Delivery within 5 km · Pickup available · Party orders welcome
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[26rem] md:max-w-[32rem]" aria-label="A selection of NIVOs treats" role="group">
          {[
            { p: a, cls: "left-[4%] top-[6%] w-[52%]", ar: "aspect-[4/5]" },
            { p: b, cls: "right-[2%] top-[0%] w-[46%]", ar: "aspect-square" },
            { p: c, cls: "left-[10%] bottom-[2%] w-[44%]", ar: "aspect-square" },
            { p: d, cls: "right-[6%] bottom-[6%] w-[50%]", ar: "aspect-[5/4]" },
          ].map(({ p, cls, ar }, i) =>
            p ? (
              <div key={p.slug} data-photo-wrap className={`absolute ${cls}`} style={{ zIndex: [2, 1, 3, 4][i] }}>
                <figure data-photo className="rounded-[1.6rem] bg-white p-2 pb-3 shadow-lift" style={{ transform: `rotate(${[-8, 6, -4, 9][i]}deg)` }}>
                  <div className={`relative overflow-hidden rounded-[1.2rem] ${ar}`}>
                    <ProductImage product={p} sizes="(max-width: 768px) 50vw, 260px" priority={i < 2} />
                  </div>
                  <figcaption className="pt-2 text-center font-script text-xl font-bold text-choc">{p.name}</figcaption>
                </figure>
              </div>
            ) : null,
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToId("story")}
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-choc-soft"
        aria-label="Scroll to our story"
      >
        <WhiskIcon className="whisk h-10 w-7 text-choc" />
        <span className="text-xs font-medium uppercase tracking-[0.2em]">Scroll</span>
      </button>
    </section>
  );
}
