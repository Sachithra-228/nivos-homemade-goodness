import { Logo } from "@/components/ui/Logo";
import { LeafIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappNumber } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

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
            <li>Delivery within {site.deliveryRadiusKm} km (charges vary by location)</li>
            <li>Pickup available</li>
            <li>Nice packing for all orders</li>
            <li>10% off on 100+ pieces</li>
          </ul>
          <a
            href={waLink("Hi NIVOs! I'd like to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp-dark px-6 py-3 font-semibold text-white transition hover:bg-[#0f7a40]"
          >
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-5 pb-24 pt-5 text-center text-xs text-cream/70 sm:justify-between sm:pb-5 sm:pr-24">
          <span>© {new Date().getFullYear()} NIVOs – Homemade Goodness, Kaduwela.</span>
          <span>
            Built by{" "}
            <a href="https://teamsyncode.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-blush underline-offset-4 transition hover:text-white hover:underline">
              teamsyncode.com
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
