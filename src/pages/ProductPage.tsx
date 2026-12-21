import { Link, useParams } from 'react-router-dom'
import { useCatalog } from '../data/CatalogContext'
import { displayProductSpecs } from '../data/productSpecs'
import './ProductPage.css'

export function ProductPage() {
  const { id = '' } = useParams()
  const { loading, getProductById, getCategoryBySlug } = useCatalog()
  const product = getProductById(id)
  const category = product
    ? getCategoryBySlug(product.categorySlug)
    : undefined

  if (!product && loading) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="page-hero__inner">
            <p className="eyebrow">Product</p>
            <h1>Loading product…</h1>
          </div>
        </section>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="page-hero__inner">
            <p className="eyebrow">Product</p>
            <h1>Product not found</h1>
            <p>That item isn’t in the catalog yet.</p>
            <Link to="/products" className="btn btn--brass" style={{ marginTop: '1rem' }}>
              Back to products
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const specs = displayProductSpecs(product, category?.name)

  return (
    <div className="page product-page">
      <section className="section">
        <div className="section__inner product-page__layout">
          <div className="product-page__media">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-page__copy">
            <p className="eyebrow">{category?.name ?? 'Product'}</p>
            <h1>{product.name}</h1>
            <dl className="product-specs">
              {specs.map((spec) => (
                <div key={`${spec.label}-${spec.value}`} className="product-specs__row">
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="product-page__actions">
              <Link
                to="/enquire"
                state={{ productIds: [product.id] }}
                className="btn btn--brass"
              >
                Enquire about this product
              </Link>
              <Link
                to={
                  category
                    ? `/catalog/${category.slug}`
                    : '/products'
                }
                className="btn btn--ghost-ink"
              >
                Back to {category?.shortName ?? 'products'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
