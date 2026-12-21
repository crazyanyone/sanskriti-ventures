import { useLocation } from 'react-router-dom'
import { EnquireForm } from '../components/EnquireForm'
import { contact } from '../data/contact'
import './Enquire.css'

function readState(state: unknown): {
  defaultCategory?: string
  defaultProductIds?: string[]
} {
  if (!state || typeof state !== 'object') return {}
  const record = state as Record<string, unknown>
  const defaultCategory =
    typeof record.category === 'string' ? record.category : undefined
  const defaultProductIds = Array.isArray(record.productIds)
    ? record.productIds.filter((id): id is string => typeof id === 'string')
    : undefined
  return { defaultCategory, defaultProductIds }
}

export function Enquire() {
  const location = useLocation()
  const { defaultCategory, defaultProductIds } = readState(location.state)

  return (
    <div className="page enquire-page">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Enquire</p>
          <h1>Tell us what you’re planning</h1>
          <p>
            Share your details, select one or more products, and we’ll help
            shape the right gifting solution.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__inner enquire-layout">
          <EnquireForm
            defaultCategory={defaultCategory}
            defaultProductIds={defaultProductIds}
          />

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
              quantity, occasion, and preferred products.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
