import { Link, useSearchParams } from 'react-router-dom'
import { useMemo } from 'react'
import { useCatalog } from '../data/CatalogContext'
import { productSpecPreview } from '../data/productSpecs'
import {
  BUDGET_BANDS,
  type BudgetBandId,
  type CustomisationFilter,
} from '../data/occasions'
import {
  emptyFilters,
  filterProducts,
  type ProductFilters,
} from '../data/filterProducts'
import './Products.css'

function readFilters(params: URLSearchParams): ProductFilters {
  const budget = params.get('budget')
  const custom = params.get('custom')
  return {
    query: params.get('q') ?? '',
    categorySlug: params.get('category'),
    occasionSlug: params.get('occasion'),
    budgetBand:
      budget && BUDGET_BANDS.some((b) => b.id === budget)
        ? (budget as BudgetBandId)
        : null,
    customisation:
      custom === 'yes' || custom === 'no' ? custom : 'any',
  }
}

function writeFilters(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query.trim()) params.set('q', filters.query.trim())
  if (filters.categorySlug) params.set('category', filters.categorySlug)
  if (filters.occasionSlug) params.set('occasion', filters.occasionSlug)
  if (filters.budgetBand) params.set('budget', filters.budgetBand)
  if (filters.customisation !== 'any') {
    params.set('custom', filters.customisation)
  }
  return params
}

export function Products() {
  const { categories, products, occasions, loading } = useCatalog()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])

  const filtered = useMemo(
    () => filterProducts(products, filters),
    [products, filters],
  )

  const setFilters = (next: ProductFilters) => {
    setSearchParams(writeFilters(next), { replace: true })
  }

  const update = <K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K],
  ) => setFilters({ ...filters, [key]: value })

  return (
    <div className="page products-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Products</p>
          <h1>Find the right gift faster</h1>
          <p>
            Filter by category, occasion, budget, and customisation — then
            enquire with multiple products selected.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner products-layout">
          <aside className="products-filters" aria-label="Product filters">
            <div className="products-filters__head">
              <h2>Filters</h2>
              <button
                type="button"
                className="text-link"
                onClick={() => setFilters(emptyFilters)}
              >
                Clear all
              </button>
            </div>

            <label className="products-filters__field">
              <span>Search</span>
              <input
                type="search"
                value={filters.query}
                onChange={(e) => update('query', e.target.value)}
                placeholder="Product name…"
              />
            </label>

            <label className="products-filters__field">
              <span>Category</span>
              <select
                value={filters.categorySlug ?? ''}
                onChange={(e) =>
                  update('categorySlug', e.target.value || null)
                }
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="products-filters__field">
              <span>Occasion</span>
              <select
                value={filters.occasionSlug ?? ''}
                onChange={(e) =>
                  update('occasionSlug', e.target.value || null)
                }
              >
                <option value="">All occasions</option>
                {occasions.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="products-filters__group">
              <legend>Budget</legend>
              <label className="products-filters__radio">
                <input
                  type="radio"
                  name="budget"
                  checked={!filters.budgetBand}
                  onChange={() => update('budgetBand', null)}
                />
                Any budget
              </label>
              {BUDGET_BANDS.map((band) => (
                <label key={band.id} className="products-filters__radio">
                  <input
                    type="radio"
                    name="budget"
                    checked={filters.budgetBand === band.id}
                    onChange={() => update('budgetBand', band.id)}
                  />
                  {band.label}
                </label>
              ))}
            </fieldset>

            <fieldset className="products-filters__group">
              <legend>Customisation</legend>
              {(
                [
                  ['any', 'Any'],
                  ['yes', 'Customisable'],
                  ['no', 'Standard only'],
                ] as [CustomisationFilter, string][]
              ).map(([value, label]) => (
                <label key={value} className="products-filters__radio">
                  <input
                    type="radio"
                    name="customisation"
                    checked={filters.customisation === value}
                    onChange={() => update('customisation', value)}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          </aside>

          <div className="products-results">
            <div className="products-results__meta">
              <p>
                {loading
                  ? 'Loading products…'
                  : `${filtered.length} product${filtered.length === 1 ? '' : 's'}`}
              </p>
              <Link
                to="/enquire"
                state={{ productIds: filtered.map((p) => p.id) }}
                className="btn btn--brass"
              >
                Enquire with these
              </Link>
            </div>

            {!loading && filtered.length === 0 ? (
              <p className="products-empty">
                No products match these filters. Try widening your search.
              </p>
            ) : (
              <div className="products-grid">
                {filtered.map((product) => {
                  const category = categories.find(
                    (c) => c.slug === product.categorySlug,
                  )
                  return (
                    <article key={product.id} className="product-card">
                      <Link
                        to={`/products/${product.id}`}
                        className="product-card__media"
                      >
                        <img src={product.image} alt="" loading="lazy" />
                      </Link>
                      <div className="product-card__body">
                        <p className="product-card__cat">
                          {category?.shortName ?? product.categorySlug}
                        </p>
                        <h3>
                          <Link to={`/products/${product.id}`}>{product.name}</Link>
                        </h3>
                        <p>{productSpecPreview(product, category?.name)}</p>
                        <div className="product-card__meta">
                          <span>MOQ {product.moq}</span>
                          {product.customisable && <span>Customisable</span>}
                        </div>
                        <Link
                          to={`/products/${product.id}`}
                          className="text-link"
                        >
                          View details
                        </Link>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
