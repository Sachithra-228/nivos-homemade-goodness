import { describe, expect, it } from "vitest";
import type { Product } from "./types";
import { priceBox } from "./box";
import { calculateTotals } from "./pricing";

const cupcake: Product = {
  id: "c",
  slug: "vanilla-cupcake",
  name: "Vanilla Cupcake",
  description: "",
  image: "/v.webp",
  imageAlt: "",
  isAvailable: true,
  isFeatured: false,
  variants: [
    { id: "c1", label: "1 pc", priceLkr: 160, compareAtLkr: null, pieces: 1 },
    { id: "c6", label: "6 pack", priceLkr: 940, compareAtLkr: 1360, pieces: 6 },
  ],
};
const cakeCup: Product = { ...cupcake, id: "k", slug: "rainbow-cake-cup", name: "Rainbow Cake Cup", variants: [{ id: "k1", label: "1 pc", priceLkr: 330, compareAtLkr: null, pieces: 1 }] };

describe("priceBox", () => {
  it("is empty for an empty box", () => {
    expect(priceBox([])).toEqual({ lines: [], total: 0, singlesTotal: 0, saving: 0 });
  });

  it("prices mixed treats as singles", () => {
    const box = priceBox([cupcake, cakeCup, cupcake]);
    expect(box.total).toBe(160 * 2 + 330);
    expect(box.saving).toBe(0);
    expect(box.lines).toHaveLength(2);
  });

  it("applies the 6-pack price for six of the same cupcake", () => {
    const box = priceBox(Array(6).fill(cupcake));
    expect(box.lines).toEqual([expect.objectContaining({ variantId: "c6", qty: 1 })]);
    expect(box.total).toBe(940);
    expect(box.singlesTotal).toBe(960);
    expect(box.saving).toBe(20);
  });

  it("matches the cart total for the lines it produces", () => {
    const box = priceBox([cupcake, cakeCup, cupcake, cupcake, cakeCup]);
    expect(calculateTotals(box.lines).total).toBe(box.total);
  });
});
