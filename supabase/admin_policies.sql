-- Admin write access + public image storage (idempotent)

drop policy if exists "Authenticated manage categories" on public.categories;
drop policy if exists "Authenticated manage products" on public.products;
drop policy if exists "Authenticated manage product_occasions" on public.product_occasions;
drop policy if exists "Authenticated manage occasions" on public.occasions;
drop policy if exists "Authenticated read enquiries" on public.enquiries;
drop policy if exists "Authenticated read enquiry_products" on public.enquiry_products;

create policy "Authenticated manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage product_occasions"
  on public.product_occasions for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage occasions"
  on public.occasions for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated read enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "Authenticated read enquiry_products"
  on public.enquiry_products for select
  to authenticated
  using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'catalog',
  'catalog',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read catalog images" on storage.objects;
drop policy if exists "Authenticated upload catalog images" on storage.objects;
drop policy if exists "Authenticated update catalog images" on storage.objects;
drop policy if exists "Authenticated delete catalog images" on storage.objects;

create policy "Public read catalog images"
  on storage.objects for select
  to public
  using (bucket_id = 'catalog');

create policy "Authenticated upload catalog images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'catalog');

create policy "Authenticated update catalog images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'catalog')
  with check (bucket_id = 'catalog');

create policy "Authenticated delete catalog images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'catalog');
