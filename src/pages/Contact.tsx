import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import './SimplePage.css'

export function Contact() {
  return (
    <div className="page simple-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Contact us</p>
          <h1>Let’s plan your next gift programme</h1>
          <p>
            Share your brief on the enquiry form, or reach us directly using the
            details below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner simple-page__content contact-grid">
          <div>
            <h2>Direct lines</h2>
            <dl className="contact-dl">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{contact.phone}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{contact.address}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{contact.hours}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h2>Prefer a structured brief?</h2>
            <p>
              Use the enquiry form to share company details, GST preference,
              address, and the products you’re considering.
            </p>
            <div className="simple-page__actions">
              <Link to="/enquire" className="btn btn--brass">
                Open enquiry form
              </Link>
              <Link to="/products" className="btn btn--ghost-ink">
                Browse products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
