"use client";

import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { reveal, simpleFades, useScrollScene } from "@/lib/gsap";
import { ProductImage } from "@/components/ui/ProductCard";
import { ChapterHeading } from "@/components/ui/Ribbon";
import { CakeIcon, HeartIcon, WhatsAppIcon } from "@/components/ui/icons";
import { formatLkr } from "@/lib/format";
import { useCart } from "@/store/cart";
import { buildEnquiryMessage, waLink } from "@/lib/whatsapp";

function CakeShowcase({ product, flip }: { product: Product; flip: boolean }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const v = product.variants[0];
  if (!v) return null;
  const isRibbon = product.slug === "ribbon-cake";
  const sizes = "(max-width: 768px) 92vw, 560px";

  return (
    <article data-cake data-flip={flip ? "1" : "0"} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
      <div data-cake-img className="relative">
        <div className="relative aspect-[3/2] overflow-visible">
          {isRibbon ? (
            <>
              {/* Base cake (right part) and the cut slice (left part) that slides away on scroll */}
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-lift" style={{ clipPath: "inset(0 0 0 34% round 0 2rem 2rem 0)" }}>
                <ProductImage product={product} sizes={sizes} />
              </div>
              <div data-slice aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[2rem] drop-shadow-xl" style={{ clipPath: "inset(0 66% 0 0 round 2rem 0 0 2rem)" }}>
                <ProductImage product={{ ...product, imageAlt: "" }} sizes={sizes} />
              </div>
            </>
          ) : (
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-lift">
              <ProductImage product={product} sizes={sizes} />
            </div>
          )}
        </div>
        <HeartIcon aria-hidden="true" className={`absolute -top-4 size-10 rotate-12 text-berry ${flip ? "-left-3" : "-right-3"}`} />
      </div>

      <div data-cake-copy className={`flex flex-col items-center text-center ${flip ? "md:items-end md:text-right" : "md:items-start md:text-left"}`}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-choc-soft">{v.label} cake</p>
        <h3 className="mt-1 font-script text-5xl font-bold text-choc sm:text-6xl">{product.name}</h3>
        <p className="mt-3 max-w-sm text-lg text-choc-soft">{product.description}</p>
        <p data-pill className="mt-5 rounded-full bg-berry px-6 py-2 font-display text-3xl font-bold text-white shadow-soft">
          {formatLkr(v.priceLkr)}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              add({ variantId: v.id, productSlug: product.slug, name: product.name, variantLabel: v.label, priceLkr: v.priceLkr, pieces: v.pieces, image: product.image });
              setAdded(true);
              setTimeout(() => setAdded(false), 1400);
            }}
            className="rounded-full bg-choc px-6 py-3 font-semibold text-cream shadow-soft transition hover:bg-berry active:scale-95 motion-reduce:active:scale-100"
            aria-label={`Add ${product.name} (${v.label}) to cart`}
          >
            {added ? "Added ♥" : "Add to cart"}
          </button>
          <a
            href={waLink(buildEnquiryMessage(product.name, v.label, v.priceLkr))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-whatsapp-dark px-5 py-2.5 font-semibold text-whatsapp-dark transition hover:bg-whatsapp-dark hover:text-white"
            aria-label={`Ask about ${product.name} on WhatsApp (opens in a new tab)`}
          >
            <WhatsAppIcon className="size-5" /> Ask
          </a>
        </div>
      </div>
    </article>
  );
}

export function Cakes({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, (ctx) => {
    const { gsap, q, reduce, desktop } = ctx;
    if (reduce) return simpleFades(ctx, "[data-cake]");
    const dist = desktop ? 220 : 80;

    q("[data-cake]").forEach((row) => {
      const flip = row.dataset.flip === "1";
      const st = { trigger: row, start: "top 85%", end: "top 35%", scrub: 0.6 };
      gsap.from(row.querySelector("[data-cake-img]"), { x: flip ? dist : -dist, rotate: flip ? 6 : -6, autoAlpha: 0, scrollTrigger: st });
      gsap.from(row.querySelector("[data-cake-copy]"), { x: flip ? -dist : dist, autoAlpha: 0, scrollTrigger: st });
      reveal(gsap, row.querySelector("[data-pill]"), { scale: 0, rotate: -12 }, { trigger: row, start: "top 55%", ease: "back.out(2.5)", duration: 0.6 });

      const slice = row.querySelector("[data-slice]");
      if (slice) {
        gsap.to(slice, { x: desktop ? -40 : -22, y: desktop ? 34 : 16, rotate: -6, ease: "power1.out", scrollTrigger: { trigger: row, start: "top 55%", end: "bottom 45%", scrub: 0.8 } });
      }
    });
  });

  return (
    <section ref={ref} id="cakes" aria-labelledby="cakes-title" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-5">
        <ChapterHeading titleId="cakes-title" chapter="Chapter 5" title="Signature Cakes" icon={<CakeIcon />} tagline="1 kg cakes for every celebration" />
        <div className="space-y-24 md:space-y-32">
          {products.map((p, i) => (
            <CakeShowcase key={p.slug} product={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
