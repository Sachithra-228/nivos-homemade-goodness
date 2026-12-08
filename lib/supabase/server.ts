import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const PRODUCT_IMAGES_BUCKET = "product-images";

/** Read-only Supabase client for Server Components (anon key + RLS "public read"). Returns null when not configured. */
export function getSupabaseServerClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 300 } } as RequestInit),
    },
  });
}

export function publicImageUrl(path: string): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  return `${url}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${path.replace(/^\//, "")}`;
}
