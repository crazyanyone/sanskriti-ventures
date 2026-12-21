import { Link, Navigate, useParams } from 'react-router-dom'
import { useCatalog } from '../data/CatalogContext'
import { productSpecPreview } from '../data/productSpecs'
import './CategoryPage.css'

export function CategoryPage() {
  const { slug = '' } = useParams()
  const {
    categories,
    loading,
    getCategoryBySlug,
    getProductsByCategory,
  } = useCatalog()

  if (slug === 'bagpack') {
    return <Navigate to="/catalog/backpack" replace />
  }

  const category = getCategoryBySlug(slug)
  const items = getProductsByCategory(slug)

  if (!category && loading) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="page-hero__inner">
            <p className="eyebrow">Catalog</p>
            <h1>Loading collection…</h1>
          </div>
        </section>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="page-hero__inner">
            <p className="eyebrow">Catalog</p>
            <h1>Category not found</h1>
            <p>That collection isn’t in the catalog yet.</p>
            <Link to="/catalog" className="btn btn--brass" style={{ marginTop: '1rem' }}>
              Back to catalog
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const others = categories.filter((c) => c.slug !== category.slug).slice(0, 4)

  return (
    <div className="page category-page">
      <section className="category-hero">
        <div className="category-hero__media" aria-hidden="true">
          <img src={category.image} alt="" />
          <div className="category-hero__veil" />
        </div>
        <div className="category-hero__content">
          <p className="eyebrow">Category</p>
          <h1>{category.name}</h1>
          <p>{category.description || category.blurb}</p>
          <div className="category-hero__actions">
            <Link
              to="/enquire"
              state={{ category: category.slug }}
              className="btn btn--brass"
            >
              Enquire about this category
            </Link>
            <Link
              to={`/products?category=${category.slug}`}
              className="btn btn--ghost"
            >
              Filter in products
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div className="section__intro">
            <p className="eyebrow">Sample selection</p>
            <h2>Products in {category.shortName.toLowerCase()}</h2>
            <p>
              Representative items to browse. Reach out for full availability,
              branding options, and bulk pricing.
            </p>
          </div>

          <div className="product-grid">
            {items.map((product) => (
              <article key={product.id} className="product">
                <Link to={`/products/${product.id}`} className="product__media">
                  <img src={product.image} alt="" loading="lazy" />
                </Link>
                <div className="product__body">
                  <h3>
                    <Link to={`/products/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p>{productSpecPreview(product, category.name)}</p>
                  <div className="product__meta">
                    <span>MOQ {product.moq}</span>
                    <Link
                      to={`/products/${product.id}`}
                      className="text-link"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {items.length === 0 && (
            <p className="empty-note">
              Products for this category will appear here as the catalog grows.
            </p>
          )}
        </div>
      </section>

      <section className="section related">
        <div className="section__inner">
          <div className="section__intro">
            <p className="eyebrow">Keep exploring</p>
            <h2>Other categories</h2>
          </div>
          <div className="related__row">
            {others.map((cat) => (
              <Link key={cat.slug} to={`/catalog/${cat.slug}`} className="related__link">
                {cat.name}
              </Link>
            ))}
            <Link to="/catalog" className="related__link related__link--all">
              All categories
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
