import { Logo } from "@/components/ui/Logo";
import { HeartIcon, LeafIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappNumber } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

const STRIP = ["Homemade", "Freshly Made", "Quality Ingredients", "Perfect for Sharing", "Orders for Parties & Special Occasions Welcome!"];

export function Footer() {
  const tel = (n: string) => `tel:+94${n.replace(/\D/g, "").replace(/^0/, "")}`;
  return (
    <footer className="relative overflow-hidden bg-choc text-cream">
      <LeafIcon aria-hidden="true" className="absolute -left-6 top-10 w-28 rotate-12 text-leaf/40" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <span className="rounded-3xl bg-cream px-6 py-4">
            <Logo size="md" />
          </span>
          <p className="mt-5 font-script text-2xl font-bold text-blush">Delicious homemade treats for every occasion</p>
        </div>

        <div className="text-center md:text-left">
          <h2 className="font-display text-xl font-semibold text-blush">Visit or call</h2>
          <address className="mt-3 not-italic leading-relaxed text-cream/90">
            {site.address.street}
            <br />
            {site.address.locality}, Sri Lanka
          </address>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-blush underline underline-offset-4 hover:text-white">
            Open in Google Maps
          </a>
          <ul className="mt-4 space-y-1">
            <li>
              WhatsApp:{" "}
              <a href={`https://wa.me/${whatsappNumber()}`} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blush">
                {site.whatsappDisplay}
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p}>
                Call:{" "}
                <a href={tel(p)} className="font-semibold hover:text-blush">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center md:text-left">
          <h2 className="font-display text-xl font-semibold text-blush">Delivery &amp; pickup</h2>
          <ul className="mt-3 space-y-2 text-cream/90">
            <li>🚚 Delivery within {site.deliveryRadiusKm} km (charges vary by location)</li>
            <li>🏠 Pickup available</li>
            <li>🎁 Nice packing for all orders</li>
            <li>🎉 10% off on 100+ pieces</li>
          </ul>
          <a
            href={waLink("Hi NIVOs! 👋 I'd like to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp-dark px-6 py-3 font-semibold text-white transition hover:bg-[#0f7a40]"
          >
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
        </div>
      </div>

      <div className="bg-berry py-3">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 text-center text-sm font-medium text-white">
          {STRIP.map((s, i) => (
            <span key={s} className="inline-flex items-center gap-3">
              {s}
              {i < STRIP.length - 1 && <HeartIcon className="size-3 text-blush" />}
            </span>
          ))}
        </p>
      </div>
      <p className="py-4 text-center text-xs text-cream/70">
        © {new Date().getFullYear()} NIVOs – Homemade Goodness, Kaduwela. Made with <HeartIcon className="inline size-3 text-berry" /> in Sri Lanka.
      </p>
    </footer>
  );
}
