export type Occasion = {
  slug: string
  name: string
}

/** Offline fallback — live occasions load from Supabase when configured. */
export const occasions: Occasion[] = [
  { slug: 'diwali', name: 'Diwali' },
  { slug: 'new-year', name: 'New Year' },
  { slug: 'wedding', name: 'Wedding' },
  { slug: 'corporate', name: 'Corporate' },
  { slug: 'welcome', name: 'Welcome kits' },
  { slug: 'events', name: 'Events' },
]

export const BUDGET_BANDS = [
  { id: 'under-500', label: 'Under ₹500', min: 0, max: 499 },
  { id: '500-1500', label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { id: '1500-5000', label: '₹1,500 – ₹5,000', min: 1500, max: 5000 },
  { id: '5000-plus', label: '₹5,000+', min: 5000, max: null },
] as const

export type BudgetBandId = (typeof BUDGET_BANDS)[number]['id']

export type CustomisationFilter = 'any' | 'yes' | 'no'
