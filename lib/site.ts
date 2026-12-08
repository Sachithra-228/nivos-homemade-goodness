export const site = {
  name: "NIVOs – Homemade Goodness",
  shortName: "NIVOs",
  taglines: ["Freshly Made with Love", "Delicious Homemade Treats for Every Occasion"],
  address: {
    street: "444/22 Vihara Mawatha",
    locality: "Kaduwela",
    country: "LK",
    full: "444/22 Vihara Mawatha, Kaduwela, Sri Lanka",
  },
  geo: { lat: 6.9336, lng: 79.9842 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=444%2F22+Vihara+Mawatha%2C+Kaduwela%2C+Sri+Lanka",
  whatsappDisplay: "074 303 8352",
  phones: ["071 943 2296", "071 749 5875"],
  deliveryRadiusKm: 5,
  bulk: { minPieces: 100, percent: 10 },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nivos.lk",
} as const;

export function whatsappNumber(): string {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94743038352").replace(/\D/g, "");
}
