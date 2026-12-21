import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useCatalog } from '../data/CatalogContext'
import { isSupabaseConfigured } from '../lib/supabase'
import { submitEnquiry } from '../data/catalogApi'
import './EnquireForm.css'

type FormState = {
  name: string
  phone: string
  whatsapp: string
  email: string
  gstRequired: boolean | null
  company: string
  designation: string
  addressLine1: string
  addressLine2: string
  addressLine3: string
  pinCode: string
  requirement: string
  productIds: string[]
}

const initial: FormState = {
  name: '',
  phone: '',
  whatsapp: '',
  email: '',
  gstRequired: null,
  company: '',
  designation: '',
  addressLine1: '',
  addressLine2: '',
  addressLine3: '',
  pinCode: '',
  requirement: '',
  productIds: [],
}

type Props = {
  defaultCategory?: string
  defaultProductIds?: string[]
}

export function EnquireForm({ defaultCategory, defaultProductIds }: Props) {
  const { categories, products } = useCatalog()
  const categoryProductIds = useMemo(() => {
    if (!defaultCategory) return []
    return products
      .filter((p) => p.categorySlug === defaultCategory)
      .map((p) => p.id)
  }, [defaultCategory, products])

  const [form, setForm] = useState<FormState>(() => ({
    ...initial,
    productIds: defaultProductIds?.length
      ? [...new Set(defaultProductIds)]
      : categoryProductIds.slice(0, 3),
  }))
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [productFilter, setProductFilter] = useState(defaultCategory ?? '')
  const [defaultsApplied, setDefaultsApplied] = useState(false)

  useEffect(() => {
    if (defaultsApplied || products.length === 0) return
    if (defaultProductIds?.length) {
      const valid = defaultProductIds.filter((id) =>
        products.some((p) => p.id === id),
      )
      if (valid.length) {
        setForm((prev) => ({ ...prev, productIds: [...new Set(valid)] }))
        setDefaultsApplied(true)
        return
      }
    }
    if (defaultCategory) {
      const fromCategory = products
        .filter((p) => p.categorySlug === defaultCategory)
        .map((p) => p.id)
        .slice(0, 3)
      if (fromCategory.length) {
        setForm((prev) =>
          prev.productIds.length
            ? prev
            : { ...prev, productIds: fromCategory },
        )
      }
      setDefaultsApplied(true)
    }
  }, [
    defaultsApplied,
    defaultCategory,
    defaultProductIds,
    products,
  ])

  const visibleProducts = useMemo(() => {
    if (!productFilter) return products
    return products.filter((p) => p.categorySlug === productFilter)
  }, [products, productFilter])

  const selectedProducts = useMemo(
    () => products.filter((p) => form.productIds.includes(p.id)),
    [products, form.productIds],
  )

  const toggleProduct = (id: string) => {
    setForm((prev) => {
      const has = prev.productIds.includes(id)
      return {
        ...prev,
        productIds: has
          ? prev.productIds.filter((x) => x !== id)
          : [...prev.productIds, id],
      }
    })
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (form.gstRequired === null) {
      setError('Please choose whether a GST bill is required.')
      return
    }
    if (form.productIds.length === 0) {
      setError('Select at least one product.')
      return
    }

    setSubmitting(true)
    try {
      if (isSupabaseConfigured) {
        await submitEnquiry({
          name: form.name.trim(),
          phone: form.phone.trim(),
          whatsapp: form.whatsapp.trim(),
          email: form.email.trim(),
          gstRequired: form.gstRequired,
          company: form.company.trim(),
          designation: form.designation.trim(),
          addressLine1: form.addressLine1.trim(),
          addressLine2: form.addressLine2.trim(),
          addressLine3: form.addressLine3.trim(),
          pinCode: form.pinCode.trim(),
          requirement: form.requirement.trim(),
          productIds: form.productIds,
        })
      } else {
        console.info('Enquiry (local only — Supabase not configured):', form)
      }
      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit enquiry. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="enquire-success" role="status">
        <p className="enquire-success__kicker">Thank you</p>
        <h2>We received your enquiry</h2>
        <p>
          Our team will review your requirements
          {selectedProducts.length
            ? ` for ${selectedProducts.length} product${
                selectedProducts.length === 1 ? '' : 's'
              }`
            : ''}{' '}
          and get back to you shortly.
        </p>
        <button
          type="button"
          className="btn btn--brass"
          onClick={() => {
            setSubmitted(false)
            setForm({
              ...initial,
              productIds: defaultProductIds?.length
                ? [...new Set(defaultProductIds)]
                : [],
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
          <span>Contact No *</span>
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
          <span>WhatsApp No</span>
          <input
            type="tel"
            name="whatsapp"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
          />
        </label>
        <label>
          <span>Mail ID *</span>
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
          <span>Company</span>
          <input
            name="company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name"
            autoComplete="organization"
          />
        </label>
        <label>
          <span>Designation</span>
          <input
            name="designation"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            placeholder="Your role"
            autoComplete="organization-title"
          />
        </label>
      </div>

      <fieldset className="enquire-form__gst">
        <legend>GST Bill required *</legend>
        <div className="enquire-form__chips">
          <button
            type="button"
            className={`chip ${form.gstRequired === true ? 'is-selected' : ''}`}
            aria-pressed={form.gstRequired === true}
            onClick={() => setForm({ ...form, gstRequired: true })}
          >
            Yes
          </button>
          <button
            type="button"
            className={`chip ${form.gstRequired === false ? 'is-selected' : ''}`}
            aria-pressed={form.gstRequired === false}
            onClick={() => setForm({ ...form, gstRequired: false })}
          >
            No / NA
          </button>
        </div>
      </fieldset>

      <div className="enquire-form__address">
        <p className="enquire-form__address-label">Address *</p>
        <label>
          <span className="visually-hidden">Address line 1</span>
          <input
            required
            name="addressLine1"
            value={form.addressLine1}
            onChange={(e) =>
              setForm({ ...form, addressLine1: e.target.value })
            }
            placeholder="Address line 1"
            autoComplete="address-line1"
          />
        </label>
        <label>
          <span className="visually-hidden">Address line 2</span>
          <input
            name="addressLine2"
            value={form.addressLine2}
            onChange={(e) =>
              setForm({ ...form, addressLine2: e.target.value })
            }
            placeholder="Address line 2"
            autoComplete="address-line2"
          />
        </label>
        <label>
          <span className="visually-hidden">Address line 3</span>
          <input
            name="addressLine3"
            value={form.addressLine3}
            onChange={(e) =>
              setForm({ ...form, addressLine3: e.target.value })
            }
            placeholder="Address line 3"
            autoComplete="address-line3"
          />
        </label>
        <label>
          <span>PIN code *</span>
          <input
            required
            name="pinCode"
            value={form.pinCode}
            onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
            placeholder="PIN code"
            autoComplete="postal-code"
          />
        </label>
      </div>

      <fieldset className="enquire-form__products">
        <legend>Products interested in *</legend>
        <p className="enquire-form__selected">
          {form.productIds.length} selected
          {selectedProducts.length > 0 && (
            <>
              :{' '}
              {selectedProducts
                .slice(0, 3)
                .map((p) => p.name)
                .join(', ')}
              {selectedProducts.length > 3
                ? ` +${selectedProducts.length - 3} more`
                : ''}
            </>
          )}
        </p>
        <label className="enquire-form__product-filter">
          <span>Filter by category</span>
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <div className="enquire-form__product-list">
          {visibleProducts.map((product) => {
            const selected = form.productIds.includes(product.id)
            return (
              <label
                key={product.id}
                className={`enquire-product ${selected ? 'is-selected' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleProduct(product.id)}
                />
                <span className="enquire-product__copy">
                  <strong>{product.name}</strong>
                  <em>
                    {categories.find((c) => c.slug === product.categorySlug)
                      ?.shortName ?? product.categorySlug}
                  </em>
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <label className="enquire-form__message">
        <span>Brief about requirement *</span>
        <textarea
          required
          name="requirement"
          rows={4}
          value={form.requirement}
          onChange={(e) => setForm({ ...form, requirement: e.target.value })}
          placeholder="Occasion, quantity, branding needs, delivery timeline…"
        />
      </label>

      {error && (
        <p className="enquire-form__hint" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn btn--brass btn--lg"
        disabled={submitting || form.productIds.length === 0}
      >
        {submitting ? 'Submitting…' : 'Submit enquiry'}
      </button>
    </form>
  )
}
