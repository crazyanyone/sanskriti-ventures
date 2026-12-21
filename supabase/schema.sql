-- Sanskriti Ventures — Supabase schema
-- Run this in: Supabase Dashboard → SQL Editor → New query → Run

-- Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text not null,
  description text not null default '',
  blurb text not null default '',
  image text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete cascade,
  name text not null,
  summary text not null default '',
  specs jsonb not null default '[]'::jsonb,
  image text not null default '',
  moq text not null default '',
  budget_min int,
  budget_max int,
  customisable boolean not null default false,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products (category_id);
create index if not exists products_active_idx on public.products (active);
create index if not exists products_budget_idx on public.products (budget_min, budget_max);

-- Occasions (Diwali, Wedding, Corporate, etc.)
create table if not exists public.occasions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  sort_order int not null default 0
);

create table if not exists public.product_occasions (
  product_id uuid not null references public.products (id) on delete cascade,
  occasion_id uuid not null references public.occasions (id) on delete cascade,
  primary key (product_id, occasion_id)
);

-- Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  whatsapp text,
  email text not null,
  gst_required boolean not null default false,
  company text,
  designation text,
  address_line1 text,
  address_line2 text,
  address_line3 text,
  pin_code text,
  requirement text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.enquiry_products (
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  primary key (enquiry_id, product_id)
);

-- Public read for catalog; anyone can submit enquiries
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.occasions enable row level security;
alter table public.product_occasions enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_products enable row level security;

create policy "Public read categories"
  on public.categories for select
  using (true);

create policy "Public read active products"
  on public.products for select
  using (active = true);

create policy "Public read occasions"
  on public.occasions for select
  using (true);

create policy "Public read product_occasions"
  on public.product_occasions for select
  using (true);

create policy "Anyone can insert enquiries"
  on public.enquiries for insert
  with check (true);

create policy "Anyone can insert enquiry_products"
  on public.enquiry_products for insert
  with check (true);

-- Seed occasions
insert into public.occasions (slug, name, sort_order) values
  ('diwali', 'Diwali', 1),
  ('new-year', 'New Year', 2),
  ('wedding', 'Wedding', 3),
  ('corporate', 'Corporate', 4),
  ('welcome', 'Welcome kits', 5),
  ('events', 'Events', 6)
on conflict (slug) do nothing;

-- Seed categories (your 10 product lines)
insert into public.categories (slug, name, short_name, description, blurb, image, sort_order) values
  (
    'luggage',
    'Luggage',
    'Luggage',
    'Trolley bags, cabin bags, business and premium collections.',
    'Trolley Bags, Cabin Bags, Business Luggage, Premium Collections',
    'https://pgbriytxxbwpgyajjheb.supabase.co/storage/v1/object/public/catalog/categories/c9686311-663f-4696-b1e7-3748cc43c3ca.jpg',
    1
  ),
  (
    'bags-backpacks',
    'Bags & Backpacks',
    'Bags',
    'Laptop backpacks, executive bags, duffles, gym and travel bags.',
    'Laptop Backpacks, Executive Bags, Duffle Bags, Gym Bags, Travel Bags, Sling Bags, Messenger Bags',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
    2
  ),
  (
    'executive-leather-gifts',
    'Executive & Leather Gifts',
    'Leather',
    'Wallets, belts, card holders, organisers and gift sets.',
    'Wallets, Belts, Card Holders, Organizers, Laptop Sleeves, Gift Sets',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80',
    3
  ),
  (
    'premium-lifestyle',
    'Premium Lifestyle',
    'Lifestyle',
    'Watches, sunglasses, drinkware, fragrances and gourmet hampers.',
    'Watches, Sunglasses, Drinkware, Fragrances, Gourmet Hampers, Silver Coins, Premium Gift Sets',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    4
  ),
  (
    'electronics-gadgets',
    'Electronics & Gadgets',
    'Electronics',
    'Power banks, earbuds, speakers, smart watches and desk accessories.',
    'Power Banks, Earbuds, Speakers, Smart Watches, Wireless Chargers, Desk Accessories',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    5
  ),
  (
    'wellness-personal-care',
    'Wellness & Personal Care',
    'Wellness',
    'Grooming kits, fitness accessories, massagers and wellness hampers.',
    'Grooming Kits, Fitness Accessories, Massagers, Yoga Mats, Wellness Hampers',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    6
  ),
  (
    'home-living',
    'Home & Living',
    'Home',
    'Kitchen appliances, drinkware, décor, crockery and utility products.',
    'Kitchen Appliances, Drinkware, Home Décor, Crockery, Storage, Utility Products',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
    7
  ),
  (
    'sustainable-gifting',
    'Sustainable Gifting',
    'Sustainable',
    'Eco bottles, bamboo, recycled and jute products for mindful gifting.',
    'Eco Bottles, Bamboo Products, Recycled Bags, Seed Paper, Jute Products, Cork Products',
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    8
  ),
  (
    'festive-custom-hampers',
    'Festive & Custom Gift Hampers',
    'Hampers',
    'Diwali, New Year, wedding, events and welcome kit hampers.',
    'Diwali, New Year, Wedding, Events, Welcome kits and more',
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
    9
  ),
  (
    'branding-customisation',
    'Branding & Customisation',
    'Branding',
    'Logo printing, embroidery, laser engraving, packaging and gift boxes.',
    'Logo Printing, Embroidery, Laser Engraving, Packaging, Gift Boxes & Product Customisation',
    'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=1200&q=80',
    10
  )
on conflict (slug) do nothing;
