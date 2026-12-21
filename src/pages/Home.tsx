import { Link } from 'react-router-dom'
import { useCatalog } from '../data/CatalogContext'
import { contact } from '../data/contact'
import './Home.css'

export function Home() {
  const { categories } = useCatalog()
  const featured = categories.slice(0, 4)
  const collection = categories

  return (
    <>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1800&q=80"
            alt=""
          />
          <div className="hero__veil" />
        </div>
        <div className="hero__content">
          <p className="hero__brand reveal">{contact.company}</p>
          <h1 className="reveal reveal--delay-1">
            Corporate gifts that feel considered
          </h1>
          <p className="hero__lead reveal reveal--delay-2">
            From luggage and leather to gourmet hampers — curated selections for
            employees, clients, and every occasion that matters.
          </p>
          <div className="hero__actions reveal reveal--delay-3">
            <Link to="/catalog" className="btn btn--brass btn--lg">
              Browse catalog
            </Link>
            <Link to="/enquire" className="btn btn--ghost btn--lg">
              Enquire now
            </Link>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="section__inner">
          <div className="section__intro">
            <p className="eyebrow">Featured categories</p>
            <h2>Start with what travels well</h2>
            <p>
              A refined selection inspired by how businesses actually gift —
              practical, premium, and ready to brand.
            </p>
          </div>
          <div className="featured__grid">
            {featured.map((cat, i) => (
              <Link
                key={cat.slug}
                to={`/catalog/${cat.slug}`}
                className="featured__item"
                style={{ animationDelay: `${0.08 * i}s` }}
              >
                <div className="featured__image">
                  <img src={cat.image} alt="" loading="lazy" />
                </div>
                <div className="featured__copy">
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                  <span className="text-link">Discover more</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="section__inner why__inner">
          <div className="why__copy">
            <p className="eyebrow">Why Sanskriti Ventures</p>
            <h2>Every gift represents your brand</h2>
            <p>
              We go beyond ordinary gifting with premium, customizable corporate
              solutions — welcome kits, client appreciation, festive hampers, and
              event merchandise tailored to your identity.
            </p>
            <ul className="why__list">
              <li>
                Curated catalog across {categories.length} gift categor
                {categories.length === 1 ? 'y' : 'ies'}
              </li>
              <li>Bulk orders with branding and packaging support</li>
              <li>A single reach-out for quotes and recommendations</li>
            </ul>
            <Link to="/enquire" className="btn btn--forest">
              Talk to us
            </Link>
          </div>
          <div className="why__panel" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1000&q=80"
              alt=""
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section collection">
        <div className="section__inner">
          <div className="section__intro section__intro--center">
            <p className="eyebrow">The curated collection</p>
            <h2>Tradition · Innovation · Impact</h2>
            <p>Explore the full range — extendable as your gifting needs grow.</p>
          </div>
          <div className="collection__grid">
            {collection.map((cat) => (
              <Link
                key={cat.slug}
                to={`/catalog/${cat.slug}`}
                className="collection__tile"
              >
                <img src={cat.image} alt="" loading="lazy" />
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
          <div className="collection__cta">
            <Link to="/catalog" className="btn btn--brass">
              View full catalog
            </Link>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="section__inner cta-band__inner">
          <div>
            <h2>Ready to plan your next gifting moment?</h2>
            <p>
              Share your occasion, quantity, and categories — we’ll help you
              shape the right selection.
            </p>
          </div>
          <Link to="/enquire" className="btn btn--brass btn--lg">
            Reach out
          </Link>
        </div>
      </section>
    </>
  )
}
