import { WhatsAppIcon } from "./icons";
import { waLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi NIVOs! 👋 I'd like to place an order.")}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition hover:scale-110 sm:bottom-7 sm:right-7 sm:size-16"
      aria-label="Chat with NIVOs on WhatsApp (opens in a new tab)"
    >
      <WhatsAppIcon className="size-8 sm:size-9" />
    </a>
  );
}
