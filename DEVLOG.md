# DEVLOG

## 2026-11-04 – v0.1: first full build

**Changed**
- Scaffolded Next.js 15 + TypeScript strict + Tailwind v4 with the NIVOs palette, Fredoka / Dancing Script / Poppins fonts, and the paper, kraft and brush-stroke motifs.
- Built the 10-chapter scroll story: Hero (logo bounce-in, handwritten tagline, collage that fans out, parallax leaves and hearts), Our Story (pinned word reveal + badges), Short Eats (pinned horizontal gallery, swinging price tags), Traditions (kokis scatter then settle), Desserts (caramel drips, layer-stacking images, size selectors), Cupcakes & Cake Cups (3D tilt, sprinkle burst, 6-pack strike-through), Signature Cakes (alternating showcases, ribbon cake slice separates), Gift Box (lid lifts, bow unties, treats rise), How to Order, Footer.
- Global UI: glassy navbar that shrinks on scroll with an animated cart badge, icing-line progress bar, pulsing WhatsApp button, ≤1.2 s heart intro, desktop heart cursor, Lenis smooth scroll.
- Cart: Zustand + localStorage, slide-in drawer, bulk-discount progress bar, Zod-validated checkout, formatted WhatsApp order message. Every card has an "Ask on WhatsApp" enquiry, plus a party-order template.
- Data: `lib/menu.ts` reads Supabase (ISR 300 s) and falls back to the seed menu. Added the migration, a generated `seed.sql`, and an image upload script (service key used locally only).
- SEO: metadata, OG image (`public/og.jpg`), Bakery JSON-LD with the full menu, sitemap and robots.

**Why**
- The site has to work before Supabase is set up, so the seed menu doubles as the fallback and the single source for `seed.sql`.
- GSAP is dynamically imported (it's not in the first-load bundle). Each chapter's effects are scoped with `gsap.matchMedia` so that mobile (<768 px) and reduced-motion users get simpler, unpinned versions.
- One-shot reveals use `fromTo` with explicit end values (`reveal()` in `lib/gsap.ts`), so pins and refreshes can't leave elements stuck hidden.
- The page always starts at the top (`scrollRestoration = manual`), because pinned sections built at a restored mid-page position got wrong trigger offsets.
- WhatsApp text buttons use a darker green (#128C4A) so white text meets AA contrast. The bright #25D366 is kept for the icon-only floating button.

**Tested**
- `npm test`: 11 Vitest tests pass (formatting, piece counting, 99 vs 100 pieces, rounding, spec message format, URL encoding).
- `npm run build` succeeds, and `tsc --noEmit` is clean.
- In the browser (desktop 1024 px and mobile 375 px): every chapter animates. The cart totals matched the spec example (Rs. 5,100). In the live cart, 99 pieces showed no discount and 100 pieces showed 10% off. Checkout validation errors show, and the generated `wa.me` message matches the spec format. Mobile has no pins and no horizontal overflow. Fixed a hydration mismatch for reduced-motion users.

**Next**
- Swap in the real logo and higher-resolution photos (see README → Assets still needed).
- Set up Supabase and run the migration, seed and upload steps; then deploy to Vercel.
- Run Lighthouse on the deployed URL and tune if mobile Performance < 85.
- Test the WhatsApp deep link on real Android and iOS phones.

**Risks**
- The pinned and horizontal sections depend on layout height; if a font or image changes height after load, ScrollTrigger may need a `refresh()` (fixed aspect-ratio image boxes reduce this).
- Several source photos are low resolution (~380 px) and look soft when enlarged.
- The map pin and the JSON-LD coordinates are approximate until confirmed.
- Delivery charges are confirmed manually in WhatsApp; the site only notes "to be confirmed".
