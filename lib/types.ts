export type Variant = {
  id: string;
  label: string; // '1 pc', '6 pack', '250 g', '1 kg'
  priceLkr: number;
  compareAtLkr: number | null;
  pieces: number; // counts toward the 100-piece bulk rule
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string; // absolute URL or /public path
  imageAlt: string;
  isAvailable: boolean;
  isFeatured: boolean;
  variants: Variant[];
};

export type Category = {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  products: Product[];
};

export type CategorySlug = "rolls" | "cutlets" | "traditional" | "desserts" | "cupcakes" | "cake-cups" | "cakes";

export type Menu = Category[];
