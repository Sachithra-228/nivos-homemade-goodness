# NIVOs – Homemade Goodness

Scroll-story website for NIVOs, a home-based food business in Kaduwela, Sri Lanka.
Orders are sent through WhatsApp (+94 74 303 8352). There is no payment gateway, login or order database.

**Stack:** Next.js 15 (App Router, TypeScript strict) · Tailwind CSS v4 · Supabase (Postgres menu + Storage images) · GSAP + ScrollTrigger · Framer Motion · Lenis · Zustand · Zod · Vitest.

The site runs without Supabase too. If the Supabase env vars are empty, it uses the built-in menu in `lib/menu-data.ts` and the photos in `public/seed-images/`.

---

## Quick start (local, no Supabase)

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # pricing + WhatsApp message unit tests
```

Dev tip: your OS may have "reduce motion" switched on, which hides most animations. Open `http://localhost:3000/?motion` to force full animations in development (this has no effect in production builds).

## Full setup

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com) → New project. Note the **Project URL**, the **anon public key** and the **service_role key** (Settings → API).

### 2. Run the migration
Open the SQL Editor, paste `supabase/migrations/001_init.sql` and run it.
It creates `categories`, `products` and `product_variants` with public-read RLS, plus the public `product-images` storage bucket.
(If the bucket insert fails on your plan, create it manually: Storage → New bucket → `product-images` → Public.)

### 3. Seed the menu
Paste `supabase/seed.sql` into the SQL Editor and run it. The script can be re-run safely because it clears the menu first.
To change the seed, edit `lib/menu-data.ts` and run `npx tsx scripts/generate-seed.ts`.

### 4. Environment variables
Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...        # local scripts only, never used client-side
NEXT_PUBLIC_WHATSAPP_NUMBER=94743038352
NEXT_PUBLIC_SITE_URL=https://your-domain.lk
```

### 5. Upload the images
```bash
npm run upload-images
```
This uploads every file in `public/seed-images/` to the bucket and sets `products.image_path` where the file name matches a product slug (e.g. `chicken-roll.webp`).

### 6. Run
```bash
npm run dev
```
The menu is fetched in a Server Component with ISR (`revalidate = 300`), so price or photo changes in the Supabase dashboard appear within 5 minutes without a redeploy.

### 7. Deploy to Vercel
1. Push the project to GitHub and import it in Vercel.
2. Add the env vars from step 4 in Project → Settings → Environment Variables. **Do not** add `SUPABASE_SERVICE_ROLE_KEY` to Vercel; the site never needs it.
3. Deploy. `next.config.ts` already allows images from `*.supabase.co`.

---

## Editing the menu (no code)
Supabase dashboard → Table Editor:
- **Price change:** `product_variants.price_lkr` (`compare_at_lkr` shows a struck-through "was" price)
- **Sold out:** `products.is_available = false` (the button shows "Sold out")
- **New photo:** upload to the `product-images` bucket, then set `products.image_path` to the file name
- **Bulk rule:** `product_variants.pieces` is how many pieces a variant counts toward the 100-piece discount (6 pack = 6, 1 kg = 1)

## Project structure
```
app/                    layout, page (Server Component + JSON-LD), sitemap, robots
components/sections/    Hero, Story, ShortEats, Traditions, Desserts, Cupcakes, Cakes, GiftBox, HowToOrder, Footer
components/ui/          Navbar, CartDrawer, ProductCard, Logo, Ribbon, Intro, HeartCursor, ScrollProgress, SmoothScroll, icons
lib/                    menu (Supabase + fallback), menu-data (seed), pricing (+tests), whatsapp (+tests), checkout (Zod), gsap helpers
lib/supabase/server.ts  read-only server client
store/cart.ts           Zustand cart with localStorage persistence
scripts/                upload-images.ts, generate-seed.ts
supabase/               migrations/001_init.sql, seed.sql
public/seed-images/     product photos (WebP, named by slug)
```

## Assets still needed
- **Real logo**: put it at `public/brand/logo.png` and swap it into `components/ui/Logo.tsx`. The current logo is an SVG/text placeholder.
- **Higher-resolution photos** of the short eats, puddings, brownies and cupcakes. Several of the current ones are only ~380 px wide and look soft on large screens.
- A photo of the **kitchen, hands or dough** for the "Our Story" section (it currently uses the butter cake photo).
- Confirm the **Google Maps pin**: the link searches the street address, and the JSON-LD has approximate Kaduwela coordinates in `lib/site.ts`.

## Test checklist
- [ ] **Mobile scroll** (Android Chrome + iOS Safari): no sideways scrolling; short eats stack vertically; nothing is pinned below 768 px; the gift box opens as you scroll
- [ ] **Desktop scroll**: the story pins and reveals words; short eats scroll horizontally; the gift box pins and opens
- [ ] **Cart maths**: totals per line, +/– and typed quantities, remove, clear; the cart survives a page reload
- [ ] **Bulk discount at 99 vs 100 pieces**: 99 shows no discount; 100 shows "Bulk discount (10%)" and a reduced total (a 6-pack counts as 6, a 1 kg cake as 1)
- [ ] **Checkout validation**: an empty form shows errors; pickup hides the address; past dates are blocked
- [ ] **WhatsApp message on Android and iOS**: the message opens prefilled in WhatsApp with emojis, bold items and the right totals; "Ask on WhatsApp" on a card opens an enquiry for that item; "Plan a party order" opens the party template
- [ ] **Reduced motion** (OS setting on): content shows with simple fades; no parallax, pinning or heart cursor; the intro is near-instant
- [ ] **Keyboard**: Tab through the nav, cards and cart; focus rings are visible; Escape closes the cart and the mobile menu; focus stays inside the open cart
- [ ] **Lighthouse (mobile)**: Performance ≥ 85, Accessibility ≥ 95
