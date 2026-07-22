import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { categories as seedCategories, type Category } from './categories'
import { products as seedProducts, type Product } from './products'
import {
  CATALOG_STORAGE_KEY,
  type CatalogData,
  newProductId,
  slugify,
} from './catalogTypes'

type CatalogContextValue = {
  categories: Category[]
  products: Product[]
  updatedAt: string | null
  getCategoryBySlug: (slug: string) => Category | undefined
  getProductsByCategory: (slug: string) => Product[]
  upsertCategory: (category: Category, previousSlug?: string) => void
  deleteCategory: (slug: string) => void
  upsertProduct: (product: Product) => void
  deleteProduct: (id: string) => void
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

function loadCatalog(): CatalogData {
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

function persist(data: CatalogData) {
  localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(data))
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CatalogData>(() => loadCatalog())

  const commit = useCallback((next: CatalogData) => {
    const stamped = { ...next, updatedAt: new Date().toISOString() }
    persist(stamped)
    setData(stamped)
  }, [])

  const getCategoryBySlug = useCallback(
    (slug: string) => data.categories.find((c) => c.slug === slug),
    [data.categories],
  )

  const getProductsByCategory = useCallback(
    (slug: string) => data.products.filter((p) => p.categorySlug === slug),
    [data.products],
  )

  const upsertCategory = useCallback(
    (category: Category, previousSlug?: string) => {
      setData((prev) => {
        const slug = category.slug || slugify(category.name)
        const nextCategory = { ...category, slug }
        const oldSlug = previousSlug ?? slug
        let categories = [...prev.categories]
        const idx = categories.findIndex((c) => c.slug === oldSlug)
        if (idx >= 0) categories[idx] = nextCategory
        else categories = [...categories, nextCategory]

        // Keep unique slugs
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
        persist(next)
        return next
      })
    },
    [],
  )

  const deleteCategory = useCallback((slug: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        categories: prev.categories.filter((c) => c.slug !== slug),
        products: prev.products.filter((p) => p.categorySlug !== slug),
        updatedAt: new Date().toISOString(),
      }
      persist(next)
      return next
    })
  }, [])

  const upsertProduct = useCallback((product: Product) => {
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
      persist(next)
      return next
    })
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
        updatedAt: new Date().toISOString(),
      }
      persist(next)
      return next
    })
  }, [])

  const resetToDefaults = useCallback(() => {
    commit(seedCatalog())
  }, [commit])

  const importCatalog = useCallback(
    (incoming: CatalogData) => {
      if (
        incoming?.version !== 1 ||
        !Array.isArray(incoming.categories) ||
        !Array.isArray(incoming.products)
      ) {
        throw new Error('Invalid catalog file.')
      }
      commit({
        version: 1,
        categories: incoming.categories,
        products: incoming.products,
        updatedAt: new Date().toISOString(),
      })
    },
    [commit],
  )

  const exportCatalog = useCallback((): CatalogData => data, [data])

  const value = useMemo<CatalogContextValue>(
    () => ({
      categories: data.categories,
      products: data.products,
      updatedAt: data.updatedAt,
      getCategoryBySlug,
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
      getCategoryBySlug,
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
