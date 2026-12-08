import { formatLkr } from "./format";
import { calculateTotals, BULK_PERCENT } from "./pricing";
import { whatsappNumber } from "./site";
import type { CheckoutData } from "./checkout";

export type OrderLine = { name: string; variantLabel: string; priceLkr: number; pieces: number; qty: number };

export function waLink(text: string, number = whatsappNumber()): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function formatWhen(date: string, time: string): string {
  const d = new Date(`${date}T${time || "00:00"}`);
  if (Number.isNaN(d.getTime())) return `${date} ${time}`.trim();
  const day = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const t = time ? d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "";
  return `${day}${t ? `, ${t}` : ""}`;
}

export function buildOrderMessage(customer: CheckoutData, lines: OrderLine[]): string {
  const totals = calculateTotals(lines);
  const items = lines
    .filter((l) => l.qty > 0)
    .map((l) => `• ${l.name} (${l.variantLabel}) × ${l.qty} = ${formatLkr(l.priceLkr * l.qty)}`);

  const out = [
    "🧁 *New Order – NIVOs Homemade Goodness*",
    "",
    `👤 Name: ${customer.name}`,
    customer.fulfilment === "delivery" ? `🚚 Delivery to: ${customer.address}` : "🚚 Pickup",
    `📅 Needed on: ${formatWhen(customer.date, customer.time)}`,
    "",
    "*Items*",
    ...items,
    "",
    `Subtotal: ${formatLkr(totals.subtotal)}`,
  ];
  if (totals.bulkEligible) out.push(`Bulk discount (${BULK_PERCENT}%): –${formatLkr(totals.discount)}`);
  out.push(`*Total: ${formatLkr(totals.total)}*`);
  if (customer.fulfilment === "delivery") out.push("(Delivery charge to be confirmed)");
  if (customer.notes) out.push("", `📝 Notes: ${customer.notes}`);
  return out.join("\n");
}

export function buildEnquiryMessage(productName: string, variantLabel?: string, priceLkr?: number): string {
  const what = variantLabel ? `${productName} (${variantLabel})` : productName;
  const price = priceLkr != null ? ` – ${formatLkr(priceLkr)}` : "";
  return `Hi NIVOs! 👋 I'd like to ask about *${what}*${price}. Is it available, and how soon can I get it?`;
}

export function buildPartyEnquiryMessage(): string {
  return [
    "🎉 *Party Order Enquiry – NIVOs Homemade Goodness*",
    "",
    "Hi NIVOs! I'm planning an event and would love a quote.",
    "",
    "📅 Event date: ",
    "👥 Number of guests: ",
    "🍰 Treats I'm interested in: ",
    "🎁 Gift box packing needed? (Yes/No): ",
    "🚚 Delivery or Pickup: ",
    "",
    "(I understand orders of 100+ pieces get 10% off 💖)",
  ].join("\n");
}
