import { useState } from 'react'
import type { FormEvent } from 'react'
import { useCatalog } from '../data/CatalogContext'
import './EnquireForm.css'

type FormState = {
  name: string
  email: string
  phone: string
  company: string
  city: string
  categories: string[]
  quantity: string
  message: string
}

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  city: '',
  categories: [],
  quantity: '',
  message: '',
}

export function EnquireForm({ defaultCategory }: { defaultCategory?: string }) {
  const { categories } = useCatalog()
  const [form, setForm] = useState<FormState>({
    ...initial,
    categories: defaultCategory ? [defaultCategory] : [],
  })
  const [submitted, setSubmitted] = useState(false)

  const toggleCategory = (slug: string) => {
    setForm((prev) => {
      const has = prev.categories.includes(slug)
      return {
        ...prev,
        categories: has
          ? prev.categories.filter((c) => c !== slug)
          : [...prev.categories, slug],
      }
    })
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Frontend-only for now — capture locally / show confirmation.
    console.info('Enquiry submitted (frontend only):', form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="enquire-success" role="status">
        <p className="enquire-success__kicker">Thank you</p>
        <h2>We received your enquiry</h2>
        <p>
          This form is frontend-only for now. Your details were logged in the
          browser console so you can wire email or a CRM later.
        </p>
        <button
          type="button"
          className="btn btn--brass"
          onClick={() => {
            setSubmitted(false)
            setForm({
              ...initial,
              categories: defaultCategory ? [defaultCategory] : [],
            })
          }}
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form className="enquire-form" onSubmit={onSubmit} noValidate>
      <div className="enquire-form__grid">
        <label>
          <span>Name *</span>
          <input
            required
            name="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            autoComplete="name"
          />
        </label>
        <label>
          <span>Email *</span>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>
        <label>
          <span>Mobile *</span>
          <input
            required
            type="tel"
            name="phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            autoComplete="tel"
          />
        </label>
        <label>
          <span>Company</span>
          <input
            name="company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name (optional)"
            autoComplete="organization"
          />
        </label>
        <label>
          <span>City *</span>
          <input
            required
            name="city"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="City"
            autoComplete="address-level2"
          />
        </label>
        <label>
          <span>Estimated quantity *</span>
          <input
            required
            name="quantity"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="e.g. 100–250 kits"
          />
        </label>
      </div>

      <fieldset className="enquire-form__categories">
        <legend>Gift categories interested in *</legend>
        <div className="enquire-form__chips">
          {categories.map((c) => {
            const selected = form.categories.includes(c.slug)
            return (
              <button
                key={c.slug}
                type="button"
                className={`chip ${selected ? 'is-selected' : ''}`}
                aria-pressed={selected}
                onClick={() => toggleCategory(c.slug)}
              >
                {c.shortName}
              </button>
            )
          })}
        </div>
        {form.categories.length === 0 && (
          <p className="enquire-form__hint">Select at least one category.</p>
        )}
      </fieldset>

      <label className="enquire-form__message">
        <span>Additional requirements</span>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Occasion, budget range, branding needs, delivery timeline…"
        />
      </label>

      <button
        type="submit"
        className="btn btn--brass btn--lg"
        disabled={form.categories.length === 0}
      >
        Submit enquiry
      </button>
    </form>
  )
}
