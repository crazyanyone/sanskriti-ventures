import { Link } from 'react-router-dom'
import { useCatalog } from '../data/CatalogContext'
import './Catalog.css'

export function Catalog() {
  const { categories } = useCatalog()

  return (
    <div className="page catalog-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Catalog</p>
          <h1>Curated categories for every corporate moment</h1>
          <p>
            Browse {categories.length} gift categor
            {categories.length === 1 ? 'y' : 'ies'} — from travel essentials to
            sustainable kits. Each collection is ready to extend as your needs
            grow.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner catalog-grid">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/catalog/${cat.slug}`}
              className="catalog-card"
            >
              <div className="catalog-card__media">
                <img src={cat.image} alt="" loading="lazy" />
              </div>
              <div className="catalog-card__body">
                <h2>{cat.name}</h2>
                <p>{cat.blurb}</p>
                <span className="text-link">View products</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
