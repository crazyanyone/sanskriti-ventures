import {
  BUDGET_BANDS,
  type BudgetBandId,
  type CustomisationFilter,
} from './occasions'
import type { Product } from './products'
import { specsSearchText } from './productSpecs'

export type ProductFilters = {
  query: string
  categorySlug: string | null
  occasionSlug: string | null
  budgetBand: BudgetBandId | null
  customisation: CustomisationFilter
}

export const emptyFilters: ProductFilters = {
  query: '',
  categorySlug: null,
  occasionSlug: null,
  budgetBand: null,
  customisation: 'any',
}

function overlapsBudget(
  product: Product,
  bandId: BudgetBandId,
): boolean {
  const band = BUDGET_BANDS.find((b) => b.id === bandId)
  if (!band) return true

  const min = product.budgetMin ?? 0
  const max = product.budgetMax ?? product.budgetMin ?? Number.POSITIVE_INFINITY
  const bandMax = band.max ?? Number.POSITIVE_INFINITY

  return min <= bandMax && max >= band.min
}

export function filterProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  const q = filters.query.trim().toLowerCase()

  return products.filter((product) => {
    if (filters.categorySlug && product.categorySlug !== filters.categorySlug) {
      return false
    }

    if (
      filters.occasionSlug &&
      !(product.occasionSlugs ?? []).includes(filters.occasionSlug)
    ) {
      return false
    }

    if (filters.budgetBand && !overlapsBudget(product, filters.budgetBand)) {
      return false
    }

    if (filters.customisation === 'yes' && !product.customisable) return false
    if (filters.customisation === 'no' && product.customisable) return false

    if (q) {
      const haystack =
        `${product.name} ${product.summary} ${specsSearchText(product)}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }

    return true
  })
}
