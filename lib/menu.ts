import "server-only";
import { seedMenu } from "./menu-data";
import { getSupabaseServerClient, publicImageUrl } from "./supabase/server";
import type { Category, CategorySlug, Menu } from "./types";

const localImage = (slug: string) => `/seed-images/${slug}.webp`;

/** Built-in menu, used when Supabase is not configured or unreachable. */
export function getSeedMenu(): Menu {
  return seedMenu.map((c, ci) => ({
    id: `cat-${ci}`,
    slug: c.slug,
    name: c.name,
    tagline: c.tagline,
    products: c.products.map((p) => ({
      id: p.slug,
      slug: p.slug,
      name: p.name,
      description: p.description,
      image: localImage(p.slug),
      imageAlt: p.alt,
      isAvailable: true,
      isFeatured: !!p.featured,
      variants: p.variants.map((v) => ({
        id: `${p.slug}:${v.label}`,
        label: v.label,
        priceLkr: v.price,
        compareAtLkr: v.compareAt ?? null,
        pieces: v.pieces ?? 1,
      })),
    })),
  }));
}

type Row = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  sort_order: number;
  products: {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    image_path: string | null;
    is_available: boolean;
    is_featured: boolean;
    sort_order: number;
    product_variants: {
      id: string;
      label: string;
      price_lkr: number;
      compare_at_lkr: number | null;
      pieces: number | null;
      sort_order: number;
    }[];
  }[];
};

const altBySlug = new Map(seedMenu.flatMap((c) => c.products.map((p) => [p.slug, p.alt] as const)));
const bySort = (a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order;

/** Fetches the menu from Supabase (cached via ISR, revalidate 300 s). Falls back to the seed menu. */
export async function getMenu(): Promise<Menu> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return getSeedMenu();

  const { data, error } = await supabase
    .from("categories")
    .select(
      "id, slug, name, tagline, sort_order, products ( id, slug, name, description, image_path, is_available, is_featured, sort_order, product_variants ( id, label, price_lkr, compare_at_lkr, pieces, sort_order ) )",
    )
    .order("sort_order");

  if (error || !data?.length) {
    console.error("[menu] Supabase fetch failed, using seed menu:", error?.message);
    return getSeedMenu();
  }

  return (data as unknown as Row[]).sort(bySort).map<Category>((c) => ({
    id: c.id,
    slug: c.slug as CategorySlug,
    name: c.name,
    tagline: c.tagline ?? "",
    products: c.products.sort(bySort).map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      description: p.description ?? "",
      image: p.image_path ? publicImageUrl(p.image_path) : localImage(p.slug),
      imageAlt: altBySlug.get(p.slug) ?? p.name,
      isAvailable: p.is_available,
      isFeatured: p.is_featured,
      variants: p.product_variants.sort(bySort).map((v) => ({
        id: v.id,
        label: v.label,
        priceLkr: v.price_lkr,
        compareAtLkr: v.compare_at_lkr,
        pieces: v.pieces ?? 1,
      })),
    })),
  }));
}
