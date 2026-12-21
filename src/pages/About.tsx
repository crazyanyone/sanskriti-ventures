import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import './SimplePage.css'

export function About() {
  return (
    <div className="page simple-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">About</p>
          <h1>{contact.company}</h1>
          <p>
            We help organisations gift with intention — premium products,
            thoughtful curation, and branding that feels native to your culture.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner simple-page__content">
          <h2>What we stand for</h2>
          <p>
            Corporate gifting should feel considered, not transactional. From
            luggage and leather to festive hampers and sustainable kits, we
            build assortments that work for employees, clients, and partners —
            across budgets and occasions.
          </p>

          <h2>How we work</h2>
          <ul>
            <li>Understand your occasion, audience, and budget</li>
            <li>Curate products from our ten gift collections</li>
            <li>Brand and package to match your identity</li>
            <li>Deliver ready-to-gift experiences at scale</li>
          </ul>

          <div className="simple-page__actions">
            <Link to="/catalog" className="btn btn--brass">
              Browse categories
            </Link>
            <Link to="/enquire" className="btn btn--ghost-ink">
              Start an enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
