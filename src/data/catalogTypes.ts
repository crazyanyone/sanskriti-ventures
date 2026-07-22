import type { Category } from './categories'
import type { Product } from './products'

export type CatalogData = {
  version: 1
  categories: Category[]
  products: Product[]
  updatedAt: string
}

export const CATALOG_STORAGE_KEY = 'sv-catalog-v1'
export const ADMIN_SESSION_KEY = 'sv-admin-session'

/** Change via VITE_ADMIN_PASSWORD in a .env file before building. */
export const ADMIN_PASSWORD =
  import.meta.env.VITE_ADMIN_PASSWORD?.trim() || 'sanskriti2026'

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function newProductId(): string {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}
