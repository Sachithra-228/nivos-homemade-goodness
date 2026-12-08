"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductImage } from "@/components/ui/ProductCard";
import { ChapterHeading, Ribbon } from "@/components/ui/Ribbon";
import { GiftIcon, HeartIcon, WhatsAppIcon } from "@/components/ui/icons";
import { buildPartyEnquiryMessage, waLink } from "@/lib/whatsapp";

function Bow() {
  return (
    <svg viewBox="0 0 160 90" aria-hidden="true" className="w-full drop-shadow">
      <g data-bow-left style={{ transformOrigin: "80px 45px" }}>
        <path d="M80 45C60 10 18 6 16 30s40 26 64 15z" fill="#C2185B" />
        <path d="M80 45C62 22 34 18 30 30" stroke="#9C0F47" strokeWidth="3" fill="none" />
      </g>
      <g data-bow-right style={{ transformOrigin: "80px 45px" }}>
        <path d="M80 45c20-35 62-39 64-15s-40 26-64 15z" fill="#C2185B" />
        <path d="M80 45c18-23 46-27 50-15" stroke="#9C0F47" strokeWidth="3" fill="none" />
      </g>
      <g data-bow-tails>
        <path d="M76 48L58 88l12-4 6 6 4-42z" fill="#AD1457" />
        <path d="M84 48l18 40-12-4-6 6-4-42z" fill="#AD1457" />
      </g>
      <ellipse data-bow-knot cx="80" cy="45" rx="12" ry="10" fill="#9C0F47" />
    </svg>
  );
}

export function GiftBox({ treats }: { treats: Product[] }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, desktop, reduce } = ctx;
    if (reduce) return simpleFades(ctx);

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: desktop
        ? { trigger: ref.current, start: "top top", end: "+=160%", pin: true, scrub: 0.8 }
        : { trigger: q("[data-box-stage]")[0], start: "top 85%", end: "center 45%", scrub: 0.8 },
    });

    gsap.set(q("[data-treat]"), { y: 120, scale: 0.5, autoAlpha: 0 });
    tl.to(q("[data-bow-left]"), { rotate: -70, scale: 0.2, autoAlpha: 0, duration: 0.6 }, 0)
      .to(q("[data-bow-right]"), { rotate: 70, scale: 0.2, autoAlpha: 0, duration: 0.6 }, 0)
      .to(q("[data-bow-knot]"), { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.4 }, 0.2)
      .to(q("[data-bow-tails]"), { y: 260, rotate: 25, autoAlpha: 0, transformOrigin: "50% 0%", duration: 0.8, ease: "power2.in" }, 0.25)
      .to(q("[data-lid-ribbon]"), { scaleX: 0, duration: 0.5 }, 0.4)
      .to(q("[data-body-ribbon]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5 }, 0.5)
      .to(q("[data-lid]"), { y: desktop ? -230 : -150, x: desktop ? 120 : 60, rotate: 18, duration: 1, ease: "power3.out" }, 0.8)
      .to(q("[data-treat]"), {
        y: (i: number) => [-150, -200, -170, -125][i] ?? -150,
        x: (i: number) => [-110, -36, 40, 112][i] ?? 0,
        rotate: (i: number) => [-14, -4, 6, 14][i] ?? 0,
        scale: 1,
        autoAlpha: 1,
        stagger: 0.12,
        duration: 0.9,
        ease: "back.out(1.6)",
      }, 1.15)
      .from(q("[data-sparkle]"), { scale: 0, autoAlpha: 0, stagger: 0.08, duration: 0.4, ease: "back.out(3)" }, 1.6);

    reveal(gsap, q("[data-gift-copy] > *"), { y: 30, autoAlpha: 0 }, { trigger: q("[data-gift-copy]")[0], start: "top 80%", stagger: 0.1 });
  });

  return (
    <section ref={ref} id="gifts" aria-labelledby="gifts-title" className="relative overflow-hidden bg-choc py-24 text-cream md:flex md:min-h-screen md:items-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#F6C9D3 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }} />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 md:grid-cols-2">
        <div data-gift-copy className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="w-full md:[&_header]:items-start md:[&_header]:text-left">
            <ChapterHeading titleId="gifts-title" title="Gift Boxes & Parties" icon={<GiftIcon />} light />
          </div>
          <p className="-mt-6 max-w-md text-lg text-cream/90">
            Birthdays, office treats, family gatherings and small celebrations. Every order is packed nicely in our kraft gift boxes, ready to give.
          </p>
          <ul className="mt-6 space-y-2 text-cream/90">
            {["Nice packing for all orders", "Mix and match any treats", "Pre-order for your date and time"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <HeartIcon className="size-4 text-blush" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Ribbon>10% OFF all items – minimum 100 pcs</Ribbon>
          </div>
          <a
            href={waLink(buildPartyEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp-dark px-7 py-3.5 font-semibold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#0f7a40]"
          >
            <WhatsAppIcon className="size-5" /> Plan a party order
          </a>
        </div>

        <div data-box-stage className="relative mx-auto mt-16 h-[22rem] w-full max-w-[22rem] sm:h-[26rem] sm:max-w-[26rem] md:mt-24" role="img" aria-label="A kraft gift box opening to reveal NIVOs treats">
          {/* box back */}
          <div className="absolute inset-x-4 bottom-0 h-[52%] rounded-b-2xl bg-kraft-dark" />
          {/* treats */}
          {treats.slice(0, 4).map((t) => (
            <div key={t.slug} data-treat className="absolute bottom-[22%] left-1/2 size-24 -translate-x-1/2 overflow-hidden rounded-full border-4 border-cream shadow-lift sm:size-28">
              <ProductImage product={t} sizes="112px" />
            </div>
          ))}
          {/* box front */}
          <div className="kraft absolute inset-x-0 bottom-0 h-[50%] rounded-b-2xl shadow-lift">
            <div data-body-ribbon className="absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 bg-berry" />
            <span className="absolute bottom-4 left-4 rotate-[-6deg] rounded-full bg-cream px-3 py-1 font-script text-lg font-bold text-choc">NIVOs</span>
          </div>
          {/* lid */}
          <div data-lid className="absolute inset-x-[-6%] bottom-[48%] h-[16%]">
            <div className="kraft absolute inset-0 rounded-xl shadow-lift" style={{ filter: "brightness(0.95)" }}>
              <div data-lid-ribbon className="absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 bg-berry" />
            </div>
            <div className="absolute -top-[62%] left-1/2 w-40 -translate-x-1/2 sm:w-44">
              <Bow />
            </div>
          </div>
          {/* sparkles */}
          {[
            { l: "8%", t: "8%" },
            { l: "86%", t: "14%" },
            { l: "50%", t: "-6%" },
            { l: "20%", t: "30%" },
            { l: "78%", t: "36%" },
          ].map((s, i) => (
            <svg key={i} data-sparkle viewBox="0 0 24 24" className="absolute size-6 text-blush" style={{ left: s.l, top: s.t }} aria-hidden="true">
              <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
