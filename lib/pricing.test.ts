import { describe, expect, it } from "vitest";
import { calculateTotals, countPieces } from "./pricing";
import { formatLkr } from "./format";

const roll = { priceLkr: 130, pieces: 1 };
const brownie6 = { priceLkr: 1250, pieces: 6 };
const pudding1kg = { priceLkr: 2400, pieces: 1 };

describe("formatLkr", () => {
  it("formats with thousands separators", () => {
    expect(formatLkr(1250)).toBe("Rs. 1,250");
    expect(formatLkr(35)).toBe("Rs. 35");
    expect(formatLkr(123456)).toBe("Rs. 123,456");
  });
});

describe("countPieces", () => {
  it("counts packs by their pieces and weight items as 1", () => {
    expect(countPieces([{ ...roll, qty: 10 }, { ...brownie6, qty: 2 }, { ...pudding1kg, qty: 3 }])).toBe(10 + 12 + 3);
  });
});

describe("calculateTotals – bulk discount", () => {
  it("does not discount 99 pieces", () => {
    const t = calculateTotals([{ ...roll, qty: 99 }]);
    expect(t.pieceCount).toBe(99);
    expect(t.bulkEligible).toBe(false);
    expect(t.discount).toBe(0);
    expect(t.total).toBe(99 * 130);
    expect(t.piecesToBulk).toBe(1);
  });

  it("discounts 10% at exactly 100 pieces", () => {
    const t = calculateTotals([{ ...roll, qty: 100 }]);
    expect(t.bulkEligible).toBe(true);
    expect(t.subtotal).toBe(13000);
    expect(t.discount).toBe(1300);
    expect(t.total).toBe(11700);
    expect(t.piecesToBulk).toBe(0);
  });

  it("reaches 100 using packs (16 × 6-pack = 96, + 4 rolls)", () => {
    const t = calculateTotals([{ ...brownie6, qty: 16 }, { ...roll, qty: 4 }]);
    expect(t.pieceCount).toBe(100);
    expect(t.bulkEligible).toBe(true);
  });

  it("matches the spec example (no bulk)", () => {
    const t = calculateTotals([{ ...roll, qty: 20 }, { ...brownie6, qty: 2 }]);
    expect(t.subtotal).toBe(5100);
    expect(t.pieceCount).toBe(32);
    expect(t.discount).toBe(0);
  });

  it("rounds the discount to whole rupees", () => {
    const t = calculateTotals([{ priceLkr: 35, pieces: 1, qty: 101 }]); // 3535 → 353.5
    expect(t.discount).toBe(354);
    expect(t.total).toBe(3535 - 354);
  });

  it("ignores zero-quantity lines and handles an empty cart", () => {
    expect(calculateTotals([]).total).toBe(0);
    expect(calculateTotals([{ ...roll, qty: 0 }]).pieceCount).toBe(0);
  });
});
