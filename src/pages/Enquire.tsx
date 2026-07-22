import { useLocation } from 'react-router-dom'
import { EnquireForm } from '../components/EnquireForm'
import { contact } from '../data/contact'
import './Enquire.css'

export function Enquire() {
  const location = useLocation()
  const defaultCategory =
    typeof location.state === 'object' &&
    location.state &&
    'category' in location.state &&
    typeof (location.state as { category?: unknown }).category === 'string'
      ? (location.state as { category: string }).category
      : undefined

  return (
    <div className="page enquire-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Enquire</p>
          <h1>Tell us what you’re planning</h1>
          <p>
            Share a few details and we’ll help shape the right gifting solution.
            Contact details below are placeholders for now.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner enquire-layout">
          <EnquireForm defaultCategory={defaultCategory} />

          <aside className="enquire-aside">
            <h2>Reach us directly</h2>
            <dl>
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
            <p className="enquire-aside__note">
              Prefer email? Send your brief to{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> with
              quantity, occasion, and preferred categories.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
