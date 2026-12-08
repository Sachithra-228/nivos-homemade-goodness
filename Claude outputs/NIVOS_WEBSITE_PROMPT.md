# Build prompt: NIVOs Homemade Goodness website

> Copy everything below the line into Claude Code (or your AI coding tool) from the root of an empty project folder. Put the photos in `/public/seed-images/` first (see section 9).

---

## CONTEXT

You are building the official website for **NIVOs – Homemade Goodness**, a small home-based food business in Kaduwela, Sri Lanka. It sells Sri Lankan short eats, traditional sweets, desserts and cakes. Taglines: *"Freshly Made with Love"* and *"Delicious Homemade Treats for Every Occasion"*.

- Address: 444/22 Vihara Mawatha, Kaduwela
- Delivery within 5 km (charges vary by location). Pickup available.
- Orders for parties and special occasions are welcome. Gift box packing is offered ("Nice Packing for All Orders").
- Bulk offer: **10% off all items on orders of 100 pieces or more**.
- **All orders go through WhatsApp: +94 74 303 8352** (`NEXT_PUBLIC_WHATSAPP_NUMBER=94743038352`). There is no payment gateway, login or order database.
- Other call numbers shown in the footer: 071 943 2296 / 071 749 5875.

**Tech stack (required):**
- Next.js 15 (App Router) + TypeScript (strict)
- Tailwind CSS v4
- Supabase: **Storage** for product images and a small **Postgres** table for the menu (so prices and photos can be changed without a redeploy)
- Animation: **GSAP + ScrollTrigger** for the scroll story, **Framer Motion** for UI micro-interactions, **Lenis** for smooth scrolling
- Cart state: **Zustand** with localStorage persistence
- Deploy target: Vercel

## GOAL

Build a **highly interactive, scroll-driven, storytelling** single-page website. Scrolling should feel like turning the pages of a warm homemade storybook: each food category is a chapter that animates into view. The site should end with a frictionless **"Order on WhatsApp"** flow that sends a neatly formatted order message to the business.

## BRAND & VISUAL THEME (match the existing NIVOs posts)

**Logo:** "NIVOs" in a heavy, rounded chocolate-brown wordmark with a small heart inside the "O", a chef's hat above it and "Homemade Goodness" below in brown script. Use `/public/brand/logo.png` (to be supplied). Until then, build an SVG/text placeholder in that style.

**Colour palette (CSS variables / Tailwind theme):**
| Token | Hex | Use |
|---|---|---|
| `--choc` | `#4A2617` | Logo, headings, footer, dark sections |
| `--choc-soft` | `#6B3A26` | Secondary text, borders |
| `--berry` | `#C2185B` | Prices, CTAs, ribbon banners |
| `--blush` | `#F6C9D3` | Brush-stroke highlights, badges |
| `--cream` | `#FFF4EA` | Main background |
| `--peach` | `#FCE3D2` | Card backgrounds, gradients |
| `--kraft` | `#C8945A` | Gift-box / packaging accents |
| `--leaf` | `#4F8A3C` | Small leaf decorations only |
| `--whatsapp` | `#25D366` | WhatsApp buttons only |

**Typography (Google Fonts via `next/font`):**
- Logo/display: **Fredoka** (700) – chunky and rounded like the wordmark
- Script accents: **Dancing Script** or **Pacifico** – for "Homemade Goodness", chapter titles and handwritten notes
- Body/UI: **Poppins** (400/500/600)

**Decorative motifs:** hand-drawn hearts, little "spark" dashes around headings, pink brush-stroke behind key words, berry ribbon banners for category titles (with small icons: roll, cutlet, flower, cupcake), green leaves framing sections, kraft-paper hang tags, kraft gift boxes with red ribbon, rounded cards with soft shadows. Overall mood: **warm, cosy, handmade, joyful and feminine, never corporate.**

## THE SCROLL STORY (page structure)

Build `app/page.tsx` as a sequence of "chapters". Every chapter must have a scroll animation. Respect `prefers-reduced-motion` and fall back to simple fades.

1. **Hero – "Freshly Made with Love"**
   - Full-viewport cream background with floating leaves and hearts drifting at parallax speeds
   - The logo animates in: the chef's hat drops in, the letters bounce up one by one and the heart in the "O" pulses
   - The script tagline writes itself in (SVG stroke-dash animation)
   - A collage of 3–4 hero food photos (rolls, brownie, rainbow cake cup) fans out on scroll
   - CTAs: "Explore the Menu" (smooth-scroll) and "Order on WhatsApp"
   - A scroll cue: a small animated whisk or spoon

2. **Our Story – "From our kitchen to your table"**
   - Pinned section: text lines reveal word by word while an image of hands, dough or a kitchen scales in
   - 3 value badges that pop in: *Homemade • Quality Ingredients • Perfect for Sharing*

3. **Chapter 1 – Rolls & Cutlets (Short Eats)**
   - Horizontal scroll gallery (pinned and scrubbed with ScrollTrigger)
   - Each product card slides in, the image zooms slightly and the price tag swings in like a hanging tag

4. **Chapter 2 – Sri Lankan Traditions: Gnanakatha & Kokis**
   - Kokis pieces scatter across the screen and settle into place as you scroll
   - A short line about traditional Avurudu-style sweets

5. **Chapter 3 – Desserts**
   - Caramel pudding: the caramel "drips" (SVG path animation) as the section enters
   - Biscuit pudding and brownies stack up in layers on scroll (layer-reveal effect)
   - Size/pack selectors appear on each card (e.g. 60 g / 250 g / 1 kg)

6. **Chapter 4 – Cupcakes & Special Cake Cups**
   - Cards tilt in 3D on hover (Framer Motion) and sprinkles burst on "Add to cart"
   - Show the cupcake 6-pack discounts with a struck-through original price

7. **Chapter 5 – Signature Cakes (1 kg)**
   - Large alternating left/right showcases like the cake menu post: the image slides from one side and a script title plus price pill from the other
   - The ribbon cake slice separates from the cake on scroll

8. **Gift Boxes & Party Orders**
   - A kraft gift box whose lid lifts and ribbon unties on scroll, revealing treats
   - A bulk-offer banner: "10% OFF all items – minimum 100 pcs" in a berry ribbon
   - CTA: "Plan a party order" opens WhatsApp with a party-enquiry template

9. **How to Order** – 3 animated steps: *Pick your treats → Send via WhatsApp → Deliver (≤5 km) or Pickup*

10. **Footer** – Chocolate background, logo, address, phone numbers, delivery/pickup info, a Google Maps link to Kaduwela, a WhatsApp button and the footer strip: *Homemade ♥ Freshly Made ♥ Quality Ingredients ♥ Perfect for Sharing ♥ Orders for Parties & Special Occasions Welcome!*

**Global interactive elements:**
- Sticky glassy navbar: logo on the left, chapter links, a cart icon with an animated count badge. It shrinks on scroll.
- A scroll progress bar styled as a rolling pin or icing line
- A floating WhatsApp button (bottom-right) with a gentle pulse
- A page-load intro (≤1.2 s): the logo heart beats, then the curtain lifts
- A custom cursor on desktop: a small heart that grows over clickable items
- All images use `next/image` with blur placeholders

## MENU DATA (seed exactly; prices in LKR)

| Category | Item | Options / price |
|---|---|---|
| Rolls | Chicken Roll | 1 pc – 130 |
| Rolls | Fish Roll | 1 pc – 120 |
| Cutlets | Fish Cutlet | 1 pc – 90 |
| Cutlets | Egg Cutlet | 1 pc – 110 |
| Traditional | Gnanakatha | 1 pc – 35 |
| Traditional | Kokis | 1 pc – 35 |
| Desserts | Biscuit Pudding | 60 g – 135 · 250 g – 600 · 1 kg – 2,300 |
| Desserts | Caramel Pudding | 80 g – 175 · 1 kg – 2,400 |
| Desserts | Classic Brownie | 1 pc – 170 · 6 pack – 1,250 |
| Desserts | Brownie with Chocochips | 1 pc – 220 · 6 pack – 1,550 |
| Cupcakes | Vanilla Cupcake | 1 pc – 160 · 6 pack – 940 (was 1,360) |
| Cupcakes | Chocolate Cupcake | 1 pc – 180 · 6 pack – 1,050 (was 1,500) |
| Cake Cups | Vanilla Cake Cup | 1 pc – 280 |
| Cake Cups | Chocolate Cake Cup | 1 pc – 330 |
| Cake Cups | Rainbow Cake Cup | 1 pc – 330 |
| Cakes | Butter Cake | 1 kg – 1,600 |
| Cakes | Chocolate Icing Cake | 1 kg – 2,300 |
| Cakes | Ribbon Cake | 1 kg – 1,750 |

Bulk rule: if the total **piece count** is 100 or more, apply 10% off the subtotal and show it in the cart. Count weight-based items (puddings, 1 kg cakes) as 1 unit each toward the 100.

## SUPABASE SETUP

Create `supabase/migrations/001_init.sql` with:

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  sort_order int default 0
);

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  slug text unique not null,
  name text not null,
  description text,
  image_path text,            -- path inside the 'product-images' bucket
  is_available boolean default true,
  is_featured boolean default false,
  sort_order int default 0
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  label text not null,        -- '1 pc', '6 pack', '250 g', '1 kg'
  price_lkr int not null,
  compare_at_lkr int,         -- original price for strike-through
  pieces int default 1,       -- counts toward the 100-piece bulk rule
  sort_order int default 0
);

alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
create policy "public read" on categories for select using (true);
create policy "public read" on products for select using (true);
create policy "public read" on product_variants for select using (true);
-- No insert/update/delete policies: edits happen only in the Supabase dashboard.
```

- Create a **public** Storage bucket named `product-images`.
- Write `supabase/seed.sql` with all the menu data above.
- Write `scripts/upload-images.ts` to upload `/public/seed-images/*` into the bucket and set `image_path`. It runs locally with the service role key read from `.env.local` and never exposes that key to the client.
- Fetch the menu in a Server Component with `revalidate = 300` (ISR) and pass it to client animation components.
- Configure `next.config.ts` `images.remotePatterns` for the Supabase storage domain.

## WHATSAPP ORDER FLOW (the only "backend")

- Cart drawer (Framer Motion slide-in from the right): line items, +/– quantity, variant label, line totals, subtotal, bulk discount line and total
- Checkout form inside the drawer (no database): **Name, Delivery or Pickup (toggle), Address (if delivery), Preferred date & time, Notes**. Validate with Zod.
- On "Send order on WhatsApp", build a message and open `https://wa.me/${NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` in a new tab.
- Message format:

```
🧁 *New Order – NIVOs Homemade Goodness*

👤 Name: {name}
🚚 {Delivery to: address | Pickup}
📅 Needed on: {date time}

*Items*
• Chicken Roll (1 pc) × 20 = Rs. 2,600
• Classic Brownie (6 pack) × 2 = Rs. 2,500

Subtotal: Rs. 5,100
Bulk discount (10%): –Rs. 510   ← only if eligible
*Total: Rs. 4,590*
(Delivery charge to be confirmed)

📝 Notes: {notes}
```

- Every product card also has a quick **"Ask on WhatsApp"** icon that opens a prefilled single-item enquiry.
- Format all prices with `Intl.NumberFormat('en-LK')` as "Rs. 1,250".

## CONSTRAINTS

- **No secrets in code.** Use environment variables only and commit a `.env.example`:
  ```
  NEXT_PUBLIC_SUPABASE_URL=
  NEXT_PUBLIC_SUPABASE_ANON_KEY=
  SUPABASE_SERVICE_ROLE_KEY=        # local scripts only, never used client-side
  NEXT_PUBLIC_WHATSAPP_NUMBER=94743038352   # international format, digits only (no +, no spaces)
  ```
- Mobile-first. Most customers will arrive from WhatsApp or Facebook on phones. Heavy pinned or horizontal effects must degrade into vertical stacked reveals below 768 px.
- Performance: Lighthouse mobile ≥ 85 for Performance and ≥ 95 for Accessibility. Lazy-load GSAP chapters with dynamic imports. Use AVIF/WebP images. No layout shift.
- Accessibility: semantic landmarks, alt text for every food image, visible focus states, AA colour contrast (berry on cream is fine; check pink-on-pink), and `prefers-reduced-motion` support.
- SEO: metadata, Open Graph image (logo + food collage), `LocalBusiness`/`Bakery` JSON-LD with the address and menu, `sitemap.ts` and `robots.ts`.
- Clean architecture: `app/`, `components/sections/*`, `components/ui/*`, `lib/supabase/server.ts`, `lib/whatsapp.ts`, `lib/pricing.ts` (with bulk-discount logic and unit tests in Vitest), and `store/cart.ts`.
- English UI; keep Sri Lankan item names (Gnanakatha, Kokis).

## OUTPUT

1. First, give a short build plan and the folder tree, then wait for my confirmation.
2. Then deliver the complete, working files with the file path at the top of each.
3. Include `README.md` with setup steps: Supabase project → run migration → seed → upload images → env vars → `npm run dev` → deploy to Vercel.
4. Finish with a test checklist (mobile scroll, cart maths, bulk discount at 99 vs 100 pcs, WhatsApp message on Android and iOS, reduced motion) and a `DEVLOG.md` entry (Changed / Why / Tested / Next / Risks).

## 9. ASSETS PROVIDED

Food photos (rename to slugs when uploading):
`01_chicken_roll.jpg, Fish_Roll.jpg, 03_Fish_Cutlets.jpg, Egg_Cutlet.jpg, 04_gnanakatha.jpg, 05_kokis.jpg, 06_biscuit_pudding.jpg, 07_caramel_pudding.jpg, 08_classic_brownie.jpg, 09_brownie_with_chocochips.jpg, 10_vanilla_cupcake.jpg, 11_chocolate_cupcake.jpg, 12_Vanilla_Cake_Cup.jpg, 13_Chocolate_Cake_Cup.jpg, 14_Rainbow_Cake_Cup.jpg`

Brand reference posts (for style only, not to be shown as product images): the NIVOs menu poster, cake menu, discount post and gift box teaser. Cake images (butter, chocolate icing, ribbon) are still needed as separate files. Use the cake menu crops as placeholders until then.
