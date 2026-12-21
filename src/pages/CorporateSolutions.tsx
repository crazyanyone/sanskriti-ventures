import { Link } from 'react-router-dom'
import './SimplePage.css'

export function CorporateSolutions() {
  return (
    <div className="page simple-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Corporate Solutions</p>
          <h1>Gifting programmes built for business</h1>
          <p>
            Welcome kits, festive campaigns, client appreciation, and event
            gifts — with branding, packaging, and volume-ready fulfilment.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner simple-page__content">
          <div className="simple-page__cards">
            <article>
              <h2>Employee & welcome kits</h2>
              <p>
                Onboarding sets and recognition gifts that feel premium from day
                one — bags, wellness, drinkware, and branded essentials.
              </p>
            </article>
            <article>
              <h2>Festive & occasion campaigns</h2>
              <p>
                Diwali, New Year, weddings, and company milestones with
                curated hampers and custom packaging.
              </p>
            </article>
            <article>
              <h2>Branding & customisation</h2>
              <p>
                Logo print, embroidery, laser engraving, and gift-box design so
                every piece carries your brand cleanly.
              </p>
            </article>
          </div>

          <div className="simple-page__actions">
            <Link to="/products" className="btn btn--brass">
              Filter products
            </Link>
            <Link to="/enquire" className="btn btn--ghost-ink">
              Discuss a programme
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
