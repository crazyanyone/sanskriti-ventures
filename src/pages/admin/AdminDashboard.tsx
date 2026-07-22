import { useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useCatalog } from '../../data/CatalogContext'
import type { Category } from '../../data/categories'
import type { Product } from '../../data/products'
import type { CatalogData } from '../../data/catalogTypes'
import { newProductId, slugify } from '../../data/catalogTypes'
import { fileToCatalogImage } from '../../lib/imageUpload'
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
  image: '',
  moq: '50+',
})

export function AdminDashboard() {
  const {
    categories,
    products,
    updatedAt,
    upsertCategory,
    deleteCategory,
    upsertProduct,
    deleteProduct,
    resetToDefaults,
    importCatalog,
    exportCatalog,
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
      const image = await fileToCatalogImage(file)
      setCategoryForm((prev) => ({ ...prev, image }))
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
      const image = await fileToCatalogImage(file)
      setProductForm((prev) => ({ ...prev, image }))
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Image upload failed.')
    } finally {
      setBusy(false)
    }
  }

  const saveCategory = (e: FormEvent) => {
    e.preventDefault()
    if (!categoryForm.name.trim()) {
      flash('Category name is required.')
      return
    }
    if (!categoryForm.image.trim()) {
      flash('Add an image URL or upload an image.')
      return
    }
    const slug = categoryForm.slug.trim() || slugify(categoryForm.name)
    upsertCategory(
      {
        ...categoryForm,
        slug,
        shortName: categoryForm.shortName.trim() || categoryForm.name.trim(),
        description: categoryForm.description.trim(),
        blurb: categoryForm.blurb.trim(),
      },
      editingCategorySlug ?? undefined,
    )
    setCategoryForm(emptyCategory())
    setEditingCategorySlug(null)
    flash('Category saved.')
  }

  const saveProduct = (e: FormEvent) => {
    e.preventDefault()
    if (!productForm.name.trim() || !productForm.categorySlug) {
      flash('Product name and category are required.')
      return
    }
    if (!productForm.image.trim()) {
      flash('Add an image URL or upload an image.')
      return
    }
    upsertProduct({
      ...productForm,
      id: productForm.id || newProductId(),
      name: productForm.name.trim(),
      summary: productForm.summary.trim(),
      moq: productForm.moq.trim() || '50+',
    })
    setProductForm({
      ...emptyProduct(),
      categorySlug: productForm.categorySlug,
    })
    flash('Product saved.')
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
          Changes are saved in this browser and show on the live site for
          visitors using the same browser profile. Use Export/Import to back up
          or move the catalog. For a shared cloud database later, we can wire
          Supabase or similar.
        </p>
        {updatedAt && (
          <p className="admin-note__meta">
            Last updated: {new Date(updatedAt).toLocaleString()}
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
          <button type="button" className="btn btn--ghost-dark" onClick={downloadExport}>
            Export JSON
          </button>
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
        </div>
      </div>

      {tab === 'categories' && (
        <div className="admin-panels">
          <form className="admin-form" onSubmit={saveCategory}>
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
                    slug: editingCategorySlug
                      ? prev.slug
                      : slugify(name),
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
                  setCategoryForm((prev) => ({ ...prev, blurb: e.target.value }))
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
                  setCategoryForm((prev) => ({ ...prev, image: e.target.value }))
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
                {editingCategorySlug ? 'Update category' : 'Add category'}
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
                      onClick={() => {
                        if (
                          window.confirm(
                            `Delete “${cat.name}” and its products?`,
                          )
                        ) {
                          deleteCategory(cat.slug)
                          flash('Category deleted.')
                        }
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
          <form className="admin-form" onSubmit={saveProduct}>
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
            <label>
              <span>Summary</span>
              <textarea
                rows={2}
                value={productForm.summary}
                onChange={(e) =>
                  setProductForm((prev) => ({
                    ...prev,
                    summary: e.target.value,
                  }))
                }
              />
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
                {productForm.id ? 'Update product' : 'Add product'}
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
                          setProductForm(product)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="is-danger"
                        onClick={() => {
                          if (window.confirm(`Delete “${product.name}”?`)) {
                            deleteProduct(product.id)
                            flash('Product deleted.')
                          }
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
