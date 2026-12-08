import { site } from "./site";

export type PricedLine = { priceLkr: number; pieces: number; qty: number };

export type Totals = {
  subtotal: number;
  pieceCount: number;
  bulkEligible: boolean;
  discount: number;
  total: number;
  piecesToBulk: number; // pieces still needed to unlock the bulk discount (0 when eligible)
};

export const BULK_MIN_PIECES = site.bulk.minPieces;
export const BULK_PERCENT = site.bulk.percent;

export function lineTotal(line: PricedLine): number {
  return line.priceLkr * line.qty;
}

/** Piece count toward the bulk rule. Weight-based items (puddings, 1 kg cakes) count as 1 per unit; packs count their pieces. */
export function countPieces(lines: PricedLine[]): number {
  return lines.reduce((n, l) => n + Math.max(1, l.pieces) * Math.max(0, l.qty), 0);
}

export function calculateTotals(lines: PricedLine[]): Totals {
  const valid = lines.filter((l) => l.qty > 0);
  const subtotal = valid.reduce((s, l) => s + lineTotal(l), 0);
  const pieceCount = countPieces(valid);
  const bulkEligible = pieceCount >= BULK_MIN_PIECES;
  const discount = bulkEligible ? Math.round((subtotal * BULK_PERCENT) / 100) : 0;
  return {
    subtotal,
    pieceCount,
    bulkEligible,
    discount,
    total: subtotal - discount,
    piecesToBulk: bulkEligible ? 0 : BULK_MIN_PIECES - pieceCount,
  };
}
