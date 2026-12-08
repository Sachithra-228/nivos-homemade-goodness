import { describe, expect, it } from "vitest";
import { buildOrderMessage, waLink } from "./whatsapp";

const lines = [
  { name: "Chicken Roll", variantLabel: "1 pc", priceLkr: 130, pieces: 1, qty: 20 },
  { name: "Classic Brownie", variantLabel: "6 pack", priceLkr: 1250, pieces: 6, qty: 2 },
];
const customer = { name: "Amaya", fulfilment: "delivery" as const, address: "12 Temple Rd, Kaduwela", date: "2026-11-20", time: "16:30", notes: "Happy birthday packing please" };

describe("buildOrderMessage", () => {
  it("formats items and totals", () => {
    const msg = buildOrderMessage(customer, lines);
    expect(msg).toContain("🧁 *New Order – NIVOs Homemade Goodness*");
    expect(msg).toContain("👤 Name: Amaya");
    expect(msg).toContain("🚚 Delivery to: 12 Temple Rd, Kaduwela");
    expect(msg).toContain("• Chicken Roll (1 pc) × 20 = Rs. 2,600");
    expect(msg).toContain("• Classic Brownie (6 pack) × 2 = Rs. 2,500");
    expect(msg).toContain("Subtotal: Rs. 5,100");
    expect(msg).not.toContain("Bulk discount");
    expect(msg).toContain("*Total: Rs. 5,100*");
    expect(msg).toContain("(Delivery charge to be confirmed)");
    expect(msg).toContain("📝 Notes: Happy birthday packing please");
  });

  it("adds the bulk discount line when eligible", () => {
    const msg = buildOrderMessage({ ...customer, fulfilment: "pickup", notes: "" }, [
      { name: "Chicken Roll", variantLabel: "1 pc", priceLkr: 130, pieces: 1, qty: 100 },
    ]);
    expect(msg).toContain("🚚 Pickup");
    expect(msg).toContain("Bulk discount (10%): –Rs. 1,300");
    expect(msg).toContain("*Total: Rs. 11,700*");
    expect(msg).not.toContain("Delivery charge");
    expect(msg).not.toContain("Notes");
  });
});

describe("waLink", () => {
  it("encodes the message", () => {
    expect(waLink("Hi & bye", "94740000000")).toBe("https://wa.me/94740000000?text=Hi%20%26%20bye");
  });
});
