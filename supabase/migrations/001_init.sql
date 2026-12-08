-- NIVOs Homemade Goodness – menu schema
create extension if not exists pgcrypto;

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  sort_order int default 0
);

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  slug text unique not null,
  name text not null,
  description text,
  image_path text,            -- path inside the 'product-images' bucket
  is_available boolean default true,
  is_featured boolean default false,
  sort_order int default 0
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  label text not null,        -- '1 pc', '6 pack', '250 g', '1 kg'
  price_lkr int not null,
  compare_at_lkr int,         -- original price for strike-through
  pieces int default 1,       -- counts toward the 100-piece bulk rule
  sort_order int default 0
);

alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
create policy "public read" on categories for select using (true);
create policy "public read" on products for select using (true);
create policy "public read" on product_variants for select using (true);
-- No insert/update/delete policies: edits happen only in the Supabase dashboard.

-- Public storage bucket for product photos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;
