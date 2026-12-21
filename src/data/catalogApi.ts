import { requireSupabase, isSupabaseConfigured } from '../lib/supabase'
import { resolveCatalogImage } from '../lib/catalogImages'
import type { Category } from './categories'
import type { Product, ProductSpec } from './products'
import { cleanSpecs } from './productSpecs'
import type { Occasion } from './occasions'

type CategoryRow = {
  id: string
  slug: string
  name: string
  short_name: string
  description: string
  blurb: string
  image: string
  sort_order: number
}

type ProductRow = {
  id: string
  name: string
  summary: string
  specs: ProductSpec[] | null
  image: string
  moq: string
  budget_min: number | null
  budget_max: number | null
  customisable: boolean
  sort_order: number
  categories: { slug: string } | { slug: string }[] | null
  product_occasions:
    | { occasions: { slug: string } | null }[]
    | null
}

type OccasionRow = {
  slug: string
  name: string
  sort_order: number
}

function categorySlugFromJoin(
  categories: ProductRow['categories'],
): string {
  if (!categories) return ''
  if (Array.isArray(categories)) return categories[0]?.slug ?? ''
  return categories.slug ?? ''
}

function occasionSlugsFromJoin(
  rows: ProductRow['product_occasions'],
): string[] {
  if (!rows?.length) return []
  return rows
    .map((row) => row.occasions?.slug)
    .filter((slug): slug is string => Boolean(slug))
}

export function mapCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortName: row.short_name,
    description: row.description,
    blurb: row.blurb,
    image: resolveCatalogImage(row.image),
  }
}

export function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    categorySlug: categorySlugFromJoin(row.categories),
    name: row.name,
    summary: row.summary,
    specs: cleanSpecs(row.specs ?? []),
    image: resolveCatalogImage(row.image),
    moq: row.moq,
    budgetMin: row.budget_min,
    budgetMax: row.budget_max,
    customisable: row.customisable,
    occasionSlugs: occasionSlugsFromJoin(row.product_occasions),
  }
}

export async function fetchCatalogFromSupabase(): Promise<{
  categories: Category[]
  products: Product[]
  occasions: Occasion[]
}> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured')
  }

  const client = requireSupabase()

  const [categoriesRes, productsRes, occasionsRes] = await Promise.all([
    client
      .from('categories')
      .select(
        'id, slug, name, short_name, description, blurb, image, sort_order',
      )
      .order('sort_order', { ascending: true }),
    client
      .from('products')
      .select(
        `
        id, name, summary, specs, image, moq, budget_min, budget_max, customisable, sort_order,
        categories ( slug ),
        product_occasions ( occasions ( slug ) )
      `,
      )
      .eq('active', true)
      .order('sort_order', { ascending: true }),
    client
      .from('occasions')
      .select('slug, name, sort_order')
      .order('sort_order', { ascending: true }),
  ])

  if (categoriesRes.error) throw categoriesRes.error
  if (productsRes.error) throw productsRes.error
  if (occasionsRes.error) throw occasionsRes.error

  return {
    categories: (categoriesRes.data as CategoryRow[]).map(mapCategory),
    products: (productsRes.data as unknown as ProductRow[]).map(mapProduct),
    occasions: (occasionsRes.data as OccasionRow[]).map((row) => ({
      slug: row.slug,
      name: row.name,
    })),
  }
}

export type EnquiryPayload = {
  name: string
  phone: string
  whatsapp: string
  email: string
  gstRequired: boolean
  company: string
  designation: string
  addressLine1: string
  addressLine2: string
  addressLine3: string
  pinCode: string
  requirement: string
  productIds: string[]
}

export async function submitEnquiry(
  payload: EnquiryPayload,
): Promise<{ id: string }> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured')
  }

  const client = requireSupabase()

  const { data: enquiry, error } = await client
    .from('enquiries')
    .insert({
      name: payload.name,
      phone: payload.phone,
      whatsapp: payload.whatsapp || null,
      email: payload.email,
      gst_required: payload.gstRequired,
      company: payload.company || null,
      designation: payload.designation || null,
      address_line1: payload.addressLine1 || null,
      address_line2: payload.addressLine2 || null,
      address_line3: payload.addressLine3 || null,
      pin_code: payload.pinCode || null,
      requirement: payload.requirement,
    })
    .select('id')
    .single()

  if (error) throw error

  if (payload.productIds.length > 0) {
    const { error: linkError } = await client.from('enquiry_products').insert(
      payload.productIds.map((productId) => ({
        enquiry_id: enquiry.id,
        product_id: productId,
      })),
    )
    if (linkError) throw linkError
  }

  return { id: enquiry.id as string }
}

async function getCategoryIdBySlug(slug: string): Promise<string> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('categories')
    .select('id')
    .eq('slug', slug)
    .maybeSingle()
  if (error) throw error
  if (!data?.id) throw new Error(`Category not found: ${slug}`)
  return data.id as string
}

export async function upsertCategoryInSupabase(
  category: Category,
  previousSlug?: string,
): Promise<Category> {
  const client = requireSupabase()
  const slug = category.slug
  const lookupSlug = previousSlug ?? slug

  const { data: existing } = await client
    .from('categories')
    .select('id, sort_order')
    .eq('slug', lookupSlug)
    .maybeSingle()

  const payload = {
    slug,
    name: category.name,
    short_name: category.shortName,
    description: category.description,
    blurb: category.blurb,
    image: category.image,
  }

  if (existing?.id) {
    const { data, error } = await client
      .from('categories')
      .update(payload)
      .eq('id', existing.id)
      .select(
        'id, slug, name, short_name, description, blurb, image, sort_order',
      )
      .single()
    if (error) throw error
    return mapCategory(data as CategoryRow)
  }

  const { count } = await client
    .from('categories')
    .select('*', { count: 'exact', head: true })

  const { data, error } = await client
    .from('categories')
    .insert({ ...payload, sort_order: (count ?? 0) + 1 })
    .select(
      'id, slug, name, short_name, description, blurb, image, sort_order',
    )
    .single()
  if (error) throw error
  return mapCategory(data as CategoryRow)
}

export async function deleteCategoryInSupabase(slug: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('categories').delete().eq('slug', slug)
  if (error) throw error
}

export async function upsertProductInSupabase(
  product: Product,
): Promise<Product> {
  const client = requireSupabase()
  const categoryId = await getCategoryIdBySlug(product.categorySlug)

  const payload = {
    category_id: categoryId,
    name: product.name,
    summary: product.summary,
    specs: cleanSpecs(product.specs),
    image: product.image,
    moq: product.moq,
    budget_min: product.budgetMin ?? null,
    budget_max: product.budgetMax ?? null,
    customisable: product.customisable ?? false,
    active: true,
  }

  const looksLikeUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      product.id,
    )

  if (product.id && looksLikeUuid) {
    const { data, error } = await client
      .from('products')
      .update(payload)
      .eq('id', product.id)
      .select(
        `
        id, name, summary, specs, image, moq, budget_min, budget_max, customisable, sort_order,
        categories ( slug ),
        product_occasions ( occasions ( slug ) )
      `,
      )
      .single()
    if (error) throw error
    return mapProduct(data as unknown as ProductRow)
  }

  const { data, error } = await client
    .from('products')
    .insert(payload)
    .select(
      `
        id, name, summary, specs, image, moq, budget_min, budget_max, customisable, sort_order,
      categories ( slug ),
      product_occasions ( occasions ( slug ) )
    `,
    )
    .single()
  if (error) throw error
  return mapProduct(data as unknown as ProductRow)
}

export async function deleteProductInSupabase(id: string): Promise<void> {
  const client = requireSupabase()
  const { error: linkError } = await client
    .from('product_occasions')
    .delete()
    .eq('product_id', id)
  if (linkError) throw linkError

  const { error } = await client.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function uploadCatalogImage(
  file: Blob,
  folder: 'products' | 'categories',
  contentType: string,
  extension: string,
): Promise<string> {
  const client = requireSupabase()
  const path = `${folder}/${crypto.randomUUID()}.${extension}`

  const { error } = await client.storage.from('catalog').upload(path, file, {
    contentType,
    upsert: false,
  })
  if (error) throw error

  const { data } = client.storage.from('catalog').getPublicUrl(path)
  return data.publicUrl
}
