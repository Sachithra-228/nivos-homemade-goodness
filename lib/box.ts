import type { Product, Variant } from "./types";

/** How many treats fit in the "Build your own box". */
export const BOX_SLOTS = 6;

export type BoxLine = {
  variantId: string;
  productSlug: string;
  name: string;
  variantLabel: string;
  priceLkr: number;
  pieces: number;
  image: string;
  qty: number;
};

export type BoxPrice = {
  lines: BoxLine[];
  total: number;
  /** What the same treats cost bought one by one. */
  singlesTotal: number;
  saving: number;
};

/** The single-piece variant used for one treat in the box (cheapest 1-piece option). */
export function singleVariant(p: Product): Variant | undefined {
  return p.variants.filter((v) => v.pieces <= 1).sort((a, b) => a.priceLkr - b.priceLkr)[0];
}

/** A multi-piece pack variant (e.g. "6 pack"), if the product has one. */
function packVariant(p: Product): Variant | undefined {
  return p.variants.filter((v) => v.pieces > 1).sort((a, b) => b.pieces - a.pieces)[0];
}

/**
 * Prices a box from the products dropped into it (in drop order, repeats allowed).
 * Full packs are priced with the pack variant (so the 6-pack deal applies), the rest as singles.
 * The returned lines are exactly what goes into the cart, so the cart total always matches.
 */
export function priceBox(items: Product[]): BoxPrice {
  const groups = new Map<string, { product: Product; count: number }>();
  for (const p of items) {
    const g = groups.get(p.slug);
    if (g) g.count += 1;
    else groups.set(p.slug, { product: p, count: 1 });
  }

  const lines: BoxLine[] = [];
  let singlesTotal = 0;
  for (const { product, count } of groups.values()) {
    const single = singleVariant(product);
    if (!single) continue;
    singlesTotal += single.priceLkr * count;

    const base = { productSlug: product.slug, name: product.name, image: product.image };
    const pack = packVariant(product);
    let left = count;
    if (pack && left >= pack.pieces) {
      const packs = Math.floor(left / pack.pieces);
      left -= packs * pack.pieces;
      lines.push({ ...base, variantId: pack.id, variantLabel: pack.label, priceLkr: pack.priceLkr, pieces: pack.pieces, qty: packs });
    }
    if (left > 0) {
      lines.push({ ...base, variantId: single.id, variantLabel: single.label, priceLkr: single.priceLkr, pieces: single.pieces, qty: left });
    }
  }

  const total = lines.reduce((s, l) => s + l.priceLkr * l.qty, 0);
  return { lines, total, singlesTotal, saving: singlesTotal - total };
}
