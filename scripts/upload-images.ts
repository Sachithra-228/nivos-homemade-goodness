/**
 * Uploads /public/seed-images/* to the public 'product-images' bucket and sets products.image_path.
 * Runs locally only. Reads SUPABASE_SERVICE_ROLE_KEY from .env.local – never ship this key to the client.
 *   npm run upload-images
 */
import { config } from "dotenv";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

config({ path: ".env.local" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });
const BUCKET = "product-images";
const dir = path.join(process.cwd(), "public", "seed-images");
const types: Record<string, string> = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".avif": "image/avif" };

async function main() {
  const files = readdirSync(dir).filter((f) => types[path.extname(f).toLowerCase()]);
  let ok = 0;
  for (const file of files) {
    const slug = path.basename(file, path.extname(file));
    const { error: upErr } = await supabase.storage.from(BUCKET).upload(file, readFileSync(path.join(dir, file)), {
      contentType: types[path.extname(file).toLowerCase()],
      upsert: true,
      cacheControl: "31536000",
    });
    if (upErr) {
      console.error(`✗ ${file}: ${upErr.message}`);
      continue;
    }
    const { data, error } = await supabase.from("products").update({ image_path: file }).eq("slug", slug).select("slug");
    if (error) console.error(`✗ ${slug}: ${error.message}`);
    else if (!data?.length) console.warn(`• uploaded ${file} (no product with slug "${slug}")`);
    else {
      console.log(`✓ ${file} → ${slug}`);
      ok++;
    }
  }
  console.log(`\nDone: ${ok}/${files.length} products linked.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
