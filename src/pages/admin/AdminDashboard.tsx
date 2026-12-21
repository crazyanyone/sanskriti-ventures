import { useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useCatalog } from '../../data/CatalogContext'
import type { Category } from '../../data/categories'
import type { Product } from '../../data/products'
import { cleanSpecs, deriveProductSpecs } from '../../data/productSpecs'
import type { CatalogData } from '../../data/catalogTypes'
import { slugify } from '../../data/catalogTypes'
import { uploadCatalogImage } from '../../data/catalogApi'
import { dataUrlToBlob, fileToCatalogUpload } from '../../lib/imageUpload'
import { isSupabaseConfigured } from '../../lib/supabase'
import './Admin.css'

type Tab = 'categories' | 'products'

const emptyCategory = (): Category => ({
  slug: '',
  name: '',
  shortName: '',
  description: '',
  blurb: '',
  image: '',
})

const emptyProduct = (): Product => ({
  id: '',
  categorySlug: '',
  name: '',
  summary: '',
  specs: [
    { label: 'Brand', value: '' },
    { label: 'Model', value: '' },
    { label: 'Item', value: '' },
    { label: 'Style', value: '' },
    { label: 'Size', value: '' },
  ],
  image: '',
  moq: '50+',
  customisable: true,
})

async function ensurePublicImageUrl(
  image: string,
  folder: 'products' | 'categories',
): Promise<string> {
  if (!image.startsWith('data:')) return image
  if (!isSupabaseConfigured) return image
  const { blob, contentType, extension } = await dataUrlToBlob(image)
  return uploadCatalogImage(blob, folder, contentType, extension)
}

export function AdminDashboard() {
  const {
    categories,
    products,
    updatedAt,
    source,
    upsertCategory,
    deleteCategory,
    upsertProduct,
    deleteProduct,
    resetToDefaults,
    importCatalog,
    exportCatalog,
    refresh,
  } = useCatalog()

  const [tab, setTab] = useState<Tab>('categories')
  const [categoryForm, setCategoryForm] = useState<Category>(emptyCategory())
  const [editingCategorySlug, setEditingCategorySlug] = useState<string | null>(
    null,
  )
  const [productForm, setProductForm] = useState<Product>(emptyProduct())
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const importRef = useRef<HTMLInputElement>(null)

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.name.localeCompare(b.name)),
    [categories],
  )

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => a.name.localeCompare(b.name)),
    [products],
  )

  const flash = (text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 3200)
  }

  const onCategoryImage = async (file: File | null) => {
    if (!file) return
    setBusy(true)
    try {
      const prepared = await fileToCatalogUpload(file)
      if (isSupabaseConfigured) {
        const url = await uploadCatalogImage(
          prepared.blob,
          'categories',
          prepared.contentType,
          prepared.extension,
        )
        setCategoryForm((prev) => ({ ...prev, image: url }))
      } else {
        setCategoryForm((prev) => ({ ...prev, image: prepared.dataUrl }))
      }
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload failed.')
    } finally {
      setBusy(false)
    }
  }

  const onProductImage = async (file: File | null) => {
    if (!file) return
    setBusy(true)
    try {
      const prepared = await fileToCatalogUpload(file)
      if (isSupabaseConfigured) {
        const url = await uploadCatalogImage(
          prepared.blob,
          'products',
          prepared.contentType,
          prepared.extension,
        )
        setProductForm((prev) => ({ ...prev, image: url }))
      } else {
        setProductForm((prev) => ({ ...prev, image: prepared.dataUrl }))
      }
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload failed.')
    } finally {
      setBusy(false)
    }
  }

  const saveCategory = async (e: FormEvent) => {
    e.preventDefault()
    if (!categoryForm.name.trim()) {
      flash('Category name is required.')
      return
    }
    if (!categoryForm.image.trim()) {
      flash('Add an image URL or upload an image.')
      return
    }
    setBusy(true)
    try {
      const slug = categoryForm.slug.trim() || slugify(categoryForm.name)
      const image = await ensurePublicImageUrl(categoryForm.image, 'categories')
      await upsertCategory(
        {
          ...categoryForm,
          slug,
          image,
          shortName: categoryForm.shortName.trim() || categoryForm.name.trim(),
          description: categoryForm.description.trim(),
          blurb: categoryForm.blurb.trim(),
        },
        editingCategorySlug ?? undefined,
      )
      setCategoryForm(emptyCategory())
      setEditingCategorySlug(null)
      flash(
        source === 'supabase'
          ? 'Category saved to Supabase.'
          : 'Category saved.',
      )
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not save category.')
    } finally {
      setBusy(false)
    }
  }

  const saveProduct = async (e: FormEvent) => {
    e.preventDefault()
    if (!productForm.name.trim() || !productForm.categorySlug) {
      flash('Product name and category are required.')
      return
    }
    if (!productForm.image.trim()) {
      flash('Add an image URL or upload an image.')
      return
    }
    setBusy(true)
    try {
      const image = await ensurePublicImageUrl(productForm.image, 'products')
      const specs = cleanSpecs(productForm.specs)
      await upsertProduct({
        ...productForm,
        image,
        name: productForm.name.trim(),
        specs,
        summary:
          productForm.summary.trim() ||
          specs.map((spec) => `${spec.label}: ${spec.value}`).join('. '),
        moq: productForm.moq.trim() || '50+',
      })
      setProductForm({
        ...emptyProduct(),
        categorySlug: productForm.categorySlug,
      })
      flash(
        source === 'supabase' ? 'Product saved to Supabase.' : 'Product saved.',
      )
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not save product.')
    } finally {
      setBusy(false)
    }
  }

  const downloadExport = () => {
    const data = exportCatalog()
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `sanskriti-catalog-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    flash('Catalog exported.')
  }

  const onImportFile = async (file: File | null) => {
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as CatalogData
      importCatalog(parsed)
      flash('Catalog imported.')
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Import failed.')
    }
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-note">
        <p>
          {source === 'supabase' ? (
            <>
              Connected to Supabase. Saves, deletes, and image uploads write to
              the live catalog.{' '}
              <button
                type="button"
                className="text-link"
                onClick={() => void refresh()}
              >
                Reload from cloud
              </button>
            </>
          ) : (
            <>
              Changes are saved in this browser. Connect Supabase via{' '}
              <code>.env</code> for a shared live catalog.
            </>
          )}
        </p>
        {updatedAt && (
          <p className="admin-note__meta">
            Last updated: {new Date(updatedAt).toLocaleString()}
            {source === 'supabase' ? ' · source: Supabase' : ' · source: local'}
          </p>
        )}
      </div>

      {message && <p className="admin-toast">{message}</p>}

      <div className="admin-toolbar">
        <div className="admin-tabs">
          <button
            type="button"
            className={tab === 'categories' ? 'is-active' : ''}
            onClick={() => setTab('categories')}
          >
            Categories ({categories.length})
          </button>
          <button
            type="button"
            className={tab === 'products' ? 'is-active' : ''}
            onClick={() => setTab('products')}
          >
            Products ({products.length})
          </button>
        </div>
        <div className="admin-toolbar__right">
          <button
            type="button"
            className="btn btn--ghost-dark"
            onClick={downloadExport}
          >
            Export JSON
          </button>
          {source !== 'supabase' && (
            <>
              <button
                type="button"
                className="btn btn--ghost-dark"
                onClick={() => importRef.current?.click()}
              >
                Import JSON
              </button>
              <input
                ref={importRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => {
                  void onImportFile(e.target.files?.[0] ?? null)
                  e.target.value = ''
                }}
              />
              <button
                type="button"
                className="btn btn--ghost-dark"
                onClick={() => {
                  if (
                    window.confirm(
                      'Reset catalog to the original seeded categories and products?',
                    )
                  ) {
                    resetToDefaults()
                    setCategoryForm(emptyCategory())
                    setProductForm(emptyProduct())
                    setEditingCategorySlug(null)
                    flash('Catalog reset to defaults.')
                  }
                }}
              >
                Reset defaults
              </button>
            </>
          )}
        </div>
      </div>

      {tab === 'categories' && (
        <div className="admin-panels">
          <form className="admin-form" onSubmit={(e) => void saveCategory(e)}>
            <h2>{editingCategorySlug ? 'Edit category' : 'Add category'}</h2>
            <label>
              <span>Name *</span>
              <input
                value={categoryForm.name}
                onChange={(e) => {
                  const name = e.target.value
                  setCategoryForm((prev) => ({
                    ...prev,
                    name,
                    slug: editingCategorySlug ? prev.slug : slugify(name),
                    shortName: prev.shortName || name,
                  }))
                }}
                required
              />
            </label>
            <div className="admin-form__row">
              <label>
                <span>Short name</span>
                <input
                  value={categoryForm.shortName}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({
                      ...prev,
                      shortName: e.target.value,
                    }))
                  }
                />
              </label>
              <label>
                <span>Slug</span>
                <input
                  value={categoryForm.slug}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({
                      ...prev,
                      slug: slugify(e.target.value),
                    }))
                  }
                  placeholder="auto-from-name"
                />
              </label>
            </div>
            <label>
              <span>Description</span>
              <textarea
                rows={2}
                value={categoryForm.description}
                onChange={(e) =>
                  setCategoryForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </label>
            <label>
              <span>Blurb</span>
              <input
                value={categoryForm.blurb}
                onChange={(e) =>
                  setCategoryForm((prev) => ({
                    ...prev,
                    blurb: e.target.value,
                  }))
                }
              />
            </label>
            <label>
              <span>Image URL</span>
              <input
                value={
                  categoryForm.image.startsWith('data:')
                    ? ''
                    : categoryForm.image
                }
                onChange={(e) =>
                  setCategoryForm((prev) => ({
                    ...prev,
                    image: e.target.value,
                  }))
                }
                placeholder="https://… or upload below"
              />
            </label>
            <label className="admin-upload">
              <span>Or upload image</span>
              <input
                type="file"
                accept="image/*"
                disabled={busy}
                onChange={(e) => {
                  void onCategoryImage(e.target.files?.[0] ?? null)
                  e.target.value = ''
                }}
              />
            </label>
            {categoryForm.image && (
              <div className="admin-preview">
                <img src={categoryForm.image} alt="" />
              </div>
            )}
            <div className="admin-form__actions">
              <button type="submit" className="btn btn--brass" disabled={busy}>
                {busy
                  ? 'Saving…'
                  : editingCategorySlug
                    ? 'Update category'
                    : 'Add category'}
              </button>
              {editingCategorySlug && (
                <button
                  type="button"
                  className="btn btn--ghost-dark"
                  onClick={() => {
                    setCategoryForm(emptyCategory())
                    setEditingCategorySlug(null)
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="admin-list">
            <h2>All categories</h2>
            <ul>
              {sortedCategories.map((cat) => (
                <li key={cat.slug}>
                  <img src={cat.image} alt="" />
                  <div>
                    <strong>{cat.name}</strong>
                    <span>{cat.slug}</span>
                  </div>
                  <div className="admin-list__actions">
                    <button
                      type="button"
                      onClick={() => {
                        setCategoryForm(cat)
                        setEditingCategorySlug(cat.slug)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="is-danger"
                      disabled={busy}
                      onClick={() => {
                        if (
                          !window.confirm(
                            `Delete “${cat.name}” and its products?`,
                          )
                        ) {
                          return
                        }
                        setBusy(true)
                        void deleteCategory(cat.slug)
                          .then(() => flash('Category deleted.'))
                          .catch((err) =>
                            flash(
                              err instanceof Error
                                ? err.message
                                : 'Delete failed.',
                            ),
                          )
                          .finally(() => setBusy(false))
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="admin-panels">
          <form className="admin-form" onSubmit={(e) => void saveProduct(e)}>
            <h2>{productForm.id ? 'Edit product' : 'Add product'}</h2>
            <label>
              <span>Name *</span>
              <input
                value={productForm.name}
                onChange={(e) =>
                  setProductForm((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </label>
            <div className="admin-form__row">
              <label>
                <span>Category *</span>
                <select
                  value={productForm.categorySlug}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      categorySlug: e.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select…</option>
                  {sortedCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>MOQ</span>
                <input
                  value={productForm.moq}
                  onChange={(e) =>
                    setProductForm((prev) => ({ ...prev, moq: e.target.value }))
                  }
                  placeholder="50+"
                />
              </label>
            </div>
            <div className="admin-specs">
              <div className="admin-specs__head">
                <span>Specifications</span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() =>
                    setProductForm((prev) => ({
                      ...prev,
                      specs: [...(prev.specs ?? []), { label: '', value: '' }],
                    }))
                  }
                >
                  Add field
                </button>
              </div>
              {(productForm.specs ?? []).map((spec, index) => (
                <div key={index} className="admin-specs__row">
                  <input
                    value={spec.label}
                    placeholder="Brand, Style, Size…"
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        specs: (prev.specs ?? []).map((row, rowIndex) =>
                          rowIndex === index
                            ? { ...row, label: e.target.value }
                            : row,
                        ),
                      }))
                    }
                  />
                  <input
                    value={spec.value}
                    placeholder="Value"
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        specs: (prev.specs ?? []).map((row, rowIndex) =>
                          rowIndex === index
                            ? { ...row, value: e.target.value }
                            : row,
                        ),
                      }))
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProductForm((prev) => ({
                        ...prev,
                        specs: (prev.specs ?? []).filter(
                          (_, rowIndex) => rowIndex !== index,
                        ),
                      }))
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={Boolean(productForm.customisable)}
                onChange={(e) =>
                  setProductForm((prev) => ({
                    ...prev,
                    customisable: e.target.checked,
                  }))
                }
              />
              <span>Customisable</span>
            </label>
            <label>
              <span>Image URL</span>
              <input
                value={
                  productForm.image.startsWith('data:') ? '' : productForm.image
                }
                onChange={(e) =>
                  setProductForm((prev) => ({ ...prev, image: e.target.value }))
                }
                placeholder="https://… or upload below"
              />
            </label>
            <label className="admin-upload">
              <span>Or upload image</span>
              <input
                type="file"
                accept="image/*"
                disabled={busy}
                onChange={(e) => {
                  void onProductImage(e.target.files?.[0] ?? null)
                  e.target.value = ''
                }}
              />
            </label>
            {productForm.image && (
              <div className="admin-preview">
                <img src={productForm.image} alt="" />
              </div>
            )}
            <div className="admin-form__actions">
              <button type="submit" className="btn btn--brass" disabled={busy}>
                {busy
                  ? 'Saving…'
                  : productForm.id
                    ? 'Update product'
                    : 'Add product'}
              </button>
              {productForm.id && (
                <button
                  type="button"
                  className="btn btn--ghost-dark"
                  onClick={() => setProductForm(emptyProduct())}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="admin-list">
            <h2>All products</h2>
            <ul>
              {sortedProducts.map((product) => {
                const cat = categories.find(
                  (c) => c.slug === product.categorySlug,
                )
                return (
                  <li key={product.id}>
                    <img src={product.image} alt="" />
                    <div>
                      <strong>{product.name}</strong>
                      <span>
                        {cat?.name ?? product.categorySlug} · MOQ {product.moq}
                      </span>
                    </div>
                    <div className="admin-list__actions">
                      <button
                        type="button"
                        onClick={() => {
                          const specs = cleanSpecs(product.specs)
                          setProductForm({
                            ...product,
                            specs: specs.length
                              ? specs
                              : deriveProductSpecs(product, cat?.name),
                          })
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="is-danger"
                        disabled={busy}
                        onClick={() => {
                          if (!window.confirm(`Delete “${product.name}”?`)) {
                            return
                          }
                          setBusy(true)
                          void deleteProduct(product.id)
                            .then(() => flash('Product deleted.'))
                            .catch((err) =>
                              flash(
                                err instanceof Error
                                  ? err.message
                                  : 'Delete failed.',
                              ),
                            )
                            .finally(() => setBusy(false))
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
