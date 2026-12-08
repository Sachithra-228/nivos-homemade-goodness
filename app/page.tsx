import { getMenu } from "@/lib/menu";
import type { CategorySlug, Menu, Product } from "@/lib/types";
import { site } from "@/lib/site";
import { Navbar } from "@/components/ui/Navbar";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Intro } from "@/components/ui/Intro";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { ShortEats } from "@/components/sections/ShortEats";
import { Traditions } from "@/components/sections/Traditions";
import { Desserts } from "@/components/sections/Desserts";
import { Cupcakes } from "@/components/sections/Cupcakes";
import { BuildBox } from "@/components/sections/BuildBox";
import { Cakes } from "@/components/sections/Cakes";
import { GiftBox } from "@/components/sections/GiftBox";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { Footer } from "@/components/sections/Footer";

export const revalidate = 300;

function jsonLd(menu: Menu) {
  return {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    url: site.url,
    image: `${site.url}/og.jpg`,
    slogan: site.taglines[0],
    telephone: "+94743038352",
    priceRange: "Rs. 35 – Rs. 2,400",
    servesCuisine: ["Sri Lankan", "Desserts", "Bakery"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: menu.map((c) => ({
        "@type": "MenuSection",
        name: c.name,
        hasMenuItem: c.products.map((p) => ({
          "@type": "MenuItem",
          name: p.name,
          description: p.description,
          offers: p.variants.map((v) => ({ "@type": "Offer", name: v.label, price: v.priceLkr, priceCurrency: "LKR" })),
        })),
      })),
    },
  };
}

export default async function Home() {
  const menu = await getMenu();
  const cat = (slug: CategorySlug) => menu.find((c) => c.slug === slug)?.products ?? [];
  const all = menu.flatMap((c) => c.products);
  const bySlug = (...slugs: string[]) => slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is Product => !!p);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(menu)).replace(/</g, "\u003c") }} />
      <a href="#main" className="sr-only z-[100] rounded-full bg-choc px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Intro />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero collage={bySlug("chicken-roll", "rainbow-cake-cup", "brownie-chocochips", "caramel-pudding")} />
        <Story image={bySlug("butter-cake")[0]} />
        <ShortEats rolls={cat("rolls")} cutlets={cat("cutlets")} />
        <Traditions products={cat("traditional")} />
        <Desserts products={cat("desserts")} />
        <Cupcakes cupcakes={cat("cupcakes")} cakeCups={cat("cake-cups")} />
        <Cakes products={cat("cakes")} />
        <BuildBox products={[...cat("cupcakes"), ...cat("cake-cups")]} />
        <GiftBox treats={bySlug("classic-brownie", "rainbow-cake-cup", "vanilla-cupcake", "chicken-roll")} />
        <HowToOrder />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </>
  );
}
