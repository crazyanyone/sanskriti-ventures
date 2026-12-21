import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { isSupabaseConfigured } from '../lib/supabase'
import { categories as seedCategories, type Category } from './categories'
import { products as seedProducts, type Product } from './products'
import { occasions as seedOccasions, type Occasion } from './occasions'
import {
  deleteCategoryInSupabase,
  deleteProductInSupabase,
  fetchCatalogFromSupabase,
  upsertCategoryInSupabase,
  upsertProductInSupabase,
} from './catalogApi'
import {
  CATALOG_STORAGE_KEY,
  type CatalogData,
  newProductId,
  slugify,
} from './catalogTypes'

export type CatalogSource = 'supabase' | 'local'

type CatalogContextValue = {
  categories: Category[]
  products: Product[]
  occasions: Occasion[]
  updatedAt: string | null
  source: CatalogSource
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  getCategoryBySlug: (slug: string) => Category | undefined
  getProductById: (id: string) => Product | undefined
  getProductsByCategory: (slug: string) => Product[]
  upsertCategory: (
    category: Category,
    previousSlug?: string,
  ) => Promise<void>
  deleteCategory: (slug: string) => Promise<void>
  upsertProduct: (product: Product) => Promise<void>
  deleteProduct: (id: string) => Promise<void>
  resetToDefaults: () => void
  importCatalog: (data: CatalogData) => void
  exportCatalog: () => CatalogData
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

function seedCatalog(): CatalogData {
  return {
    version: 1,
    categories: structuredClone(seedCategories),
    products: structuredClone(seedProducts),
    updatedAt: new Date().toISOString(),
  }
}

function loadLocalCatalog(): CatalogData {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY)
    if (!raw) return seedCatalog()
    const parsed = JSON.parse(raw) as CatalogData
    if (
      parsed?.version !== 1 ||
      !Array.isArray(parsed.categories) ||
      !Array.isArray(parsed.products)
    ) {
      return seedCatalog()
    }
    return parsed
  } catch {
    return seedCatalog()
  }
}

function persistLocal(data: CatalogData) {
  localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(data))
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const useCloud = isSupabaseConfigured
  const [data, setData] = useState<CatalogData>(() =>
    useCloud ? seedCatalog() : loadLocalCatalog(),
  )
  const [occasions, setOccasions] = useState<Occasion[]>(() =>
    structuredClone(seedOccasions),
  )
  const [source, setSource] = useState<CatalogSource>(
    useCloud ? 'supabase' : 'local',
  )
  const [loading, setLoading] = useState(useCloud)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setData(loadLocalCatalog())
      setOccasions(structuredClone(seedOccasions))
      setSource('local')
      setLoading(false)
      setError(null)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const remote = await fetchCatalogFromSupabase()
      setData({
        version: 1,
        categories: remote.categories,
        products: remote.products,
        updatedAt: new Date().toISOString(),
      })
      setOccasions(remote.occasions)
      setSource('supabase')
      localStorage.removeItem(CATALOG_STORAGE_KEY)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load catalog'
      setError(message)
      setData((prev) => (prev.categories.length > 0 ? prev : seedCatalog()))
      setOccasions(structuredClone(seedOccasions))
      setSource('local')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const commitLocal = useCallback((next: CatalogData) => {
    const stamped = { ...next, updatedAt: new Date().toISOString() }
    if (!isSupabaseConfigured) persistLocal(stamped)
    setData(stamped)
  }, [])

  const getCategoryBySlug = useCallback(
    (slug: string) => data.categories.find((c) => c.slug === slug),
    [data.categories],
  )

  const getProductById = useCallback(
    (id: string) => data.products.find((p) => p.id === id),
    [data.products],
  )

  const getProductsByCategory = useCallback(
    (slug: string) => data.products.filter((p) => p.categorySlug === slug),
    [data.products],
  )

  const upsertCategory = useCallback(
    async (category: Category, previousSlug?: string) => {
      const slug = category.slug || slugify(category.name)
      const nextCategory = { ...category, slug }

      if (isSupabaseConfigured) {
        await upsertCategoryInSupabase(nextCategory, previousSlug)
        await refresh()
        return
      }

      setData((prev) => {
        const oldSlug = previousSlug ?? slug
        let categories = [...prev.categories]
        const idx = categories.findIndex((c) => c.slug === oldSlug)
        if (idx >= 0) categories[idx] = nextCategory
        else categories = [...categories, nextCategory]

        categories = categories.filter(
          (c, i, arr) => arr.findIndex((x) => x.slug === c.slug) === i,
        )

        let products = prev.products
        if (oldSlug !== slug) {
          products = products.map((p) =>
            p.categorySlug === oldSlug ? { ...p, categorySlug: slug } : p,
          )
        }

        const next = {
          ...prev,
          categories,
          products,
          updatedAt: new Date().toISOString(),
        }
        persistLocal(next)
        return next
      })
    },
    [refresh],
  )

  const deleteCategory = useCallback(
    async (slug: string) => {
      if (isSupabaseConfigured) {
        await deleteCategoryInSupabase(slug)
        await refresh()
        return
      }

      setData((prev) => {
        const next = {
          ...prev,
          categories: prev.categories.filter((c) => c.slug !== slug),
          products: prev.products.filter((p) => p.categorySlug !== slug),
          updatedAt: new Date().toISOString(),
        }
        persistLocal(next)
        return next
      })
    },
    [refresh],
  )

  const upsertProduct = useCallback(
    async (product: Product) => {
      if (isSupabaseConfigured) {
        await upsertProductInSupabase(product)
        await refresh()
        return
      }

      setData((prev) => {
        const id = product.id || newProductId()
        const nextProduct = { ...product, id }
        const idx = prev.products.findIndex((p) => p.id === id)
        const products =
          idx >= 0
            ? prev.products.map((p, i) => (i === idx ? nextProduct : p))
            : [...prev.products, nextProduct]
        const next = {
          ...prev,
          products,
          updatedAt: new Date().toISOString(),
        }
        persistLocal(next)
        return next
      })
    },
    [refresh],
  )

  const deleteProduct = useCallback(
    async (id: string) => {
      if (isSupabaseConfigured) {
        await deleteProductInSupabase(id)
        await refresh()
        return
      }

      setData((prev) => {
        const next = {
          ...prev,
          products: prev.products.filter((p) => p.id !== id),
          updatedAt: new Date().toISOString(),
        }
        persistLocal(next)
        return next
      })
    },
    [refresh],
  )

  const resetToDefaults = useCallback(() => {
    if (isSupabaseConfigured) {
      void refresh()
      return
    }
    commitLocal(seedCatalog())
  }, [commitLocal, refresh])

  const importCatalog = useCallback(
    (incoming: CatalogData) => {
      if (
        incoming?.version !== 1 ||
        !Array.isArray(incoming.categories) ||
        !Array.isArray(incoming.products)
      ) {
        throw new Error('Invalid catalog file.')
      }
      if (isSupabaseConfigured) {
        throw new Error(
          'Import is disabled while the live Supabase catalog is connected.',
        )
      }
      commitLocal({
        version: 1,
        categories: incoming.categories,
        products: incoming.products,
        updatedAt: new Date().toISOString(),
      })
    },
    [commitLocal],
  )

  const exportCatalog = useCallback((): CatalogData => data, [data])

  const value = useMemo<CatalogContextValue>(
    () => ({
      categories: data.categories,
      products: data.products,
      occasions,
      updatedAt: data.updatedAt,
      source,
      loading,
      error,
      refresh,
      getCategoryBySlug,
      getProductById,
      getProductsByCategory,
      upsertCategory,
      deleteCategory,
      upsertProduct,
      deleteProduct,
      resetToDefaults,
      importCatalog,
      exportCatalog,
    }),
    [
      data,
      occasions,
      source,
      loading,
      error,
      refresh,
      getCategoryBySlug,
      getProductById,
      getProductsByCategory,
      upsertCategory,
      deleteCategory,
      upsertProduct,
      deleteProduct,
      resetToDefaults,
      importCatalog,
      exportCatalog,
    ],
  )

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  )
}

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider')
  return ctx
}
