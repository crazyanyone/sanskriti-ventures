import type { Product, ProductSpec } from './products'

const CORE_LABELS = ['Brand', 'Model', 'Item', 'Category', 'Style', 'Size', 'Price']

export function formatProductPrice(product: Product): string {
  const min = product.budgetMin
  const max = product.budgetMax
  if (min != null && max != null) {
    return `₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}`
  }
  if (min != null) return `From ₹${min.toLocaleString('en-IN')}`
  if (max != null) return `Up to ₹${max.toLocaleString('en-IN')}`
  return 'On request'
}

export function cleanSpecs(specs: ProductSpec[] | undefined): ProductSpec[] {
  if (!specs?.length) return []
  return specs
    .map((spec) => ({
      label: spec.label.trim(),
      value: spec.value.trim(),
    }))
    .filter((spec) => spec.label && spec.value)
}

function inferItem(name: string): string {
  const value = name.toLowerCase()
  if (value.includes('front-open') || value.includes('colorado')) {
    return 'Cabin suitcase'
  }
  if (value.includes('rolling tote')) return 'Rolling tote'
  if (value.includes('wheel') && value.includes('duffle')) return 'Wheeled duffle'
  if (value.includes('packable duffle')) return 'Packable duffle'
  if (value.includes('duffle')) return 'Duffle'
  if (value.includes('briefcase')) return 'Briefcase'
  if (value.includes('shoulder')) return 'Shoulder bag'
  if (value.includes('tote')) return 'Tote'
  if (value.includes('wheeled laptop backpack') || value.includes('wheel backpack')) {
    return 'Wheeled backpack'
  }
  if (value.includes('backpack')) return 'Laptop backpack'
  if (value.includes('toiletry')) return 'Toiletry kit'
  if (value.includes('passport')) return 'Passport holder'
  if (value.includes('waist')) return 'Waist bag'
  if (value.includes('mini-conic') || value.includes('kit')) return 'Travel kit'
  if (value.includes('excursion')) return 'Excursion bag'
  return name.replace(/^American Tourister - /, '')
}

function inferSize(product: Product): string | null {
  const text = `${product.name} ${product.summary}`
  const cm = text.match(/(\d+(?:\.\d+)?)\s*cm/i)
  if (cm) return `${cm[1]} cm`
  const inch = text.match(/(\d+(?:\.\d+)?)\s*-?\s*inch/i)
  if (inch) return `${inch[1]}-inch laptop`
  if (/cabin|sp55/i.test(text)) return 'Cabin'
  return null
}

function inferStyle(product: Product): string | null {
  const text = `${product.name} ${product.summary}`.toLowerCase()
  if (text.includes('polypropylene') || text.includes('hard')) return 'Hard shell'
  if (text.includes('polyester') || text.includes('dobby') || text.includes('soft')) {
    return 'Soft sided'
  }
  if (text.includes('leatherette')) return 'Leatherette'
  if (text.includes('leather')) return 'Leather'
  if (text.includes('bamboo')) return 'Bamboo'
  if (text.includes('jute')) return 'Jute and recycled fibre'
  return null
}

export function deriveProductSpecs(
  product: Product,
  categoryName?: string,
): ProductSpec[] {
  const specs: ProductSpec[] = []
  const branded = product.name.startsWith('American Tourister - ')

  if (branded) {
    specs.push({ label: 'Brand', value: 'American Tourister' })
    specs.push({
      label: 'Model',
      value: product.name.replace(/^American Tourister - /, ''),
    })
  }

  specs.push({ label: 'Item', value: inferItem(product.name) })
  if (categoryName) specs.push({ label: 'Category', value: categoryName })

  const style = inferStyle(product)
  if (style) specs.push({ label: 'Style', value: style })

  const size = inferSize(product)
  if (size) specs.push({ label: 'Size', value: size })

  specs.push({ label: 'Price', value: formatProductPrice(product) })
  if (product.moq) specs.push({ label: 'MOQ', value: product.moq })
  specs.push({
    label: 'Customisation',
    value: product.customisable ? 'Available' : 'Standard only',
  })

  return specs
}

function upsertSpec(specs: ProductSpec[], label: string, value: string) {
  if (specs.some((spec) => spec.label.toLowerCase() === label.toLowerCase())) {
    return
  }
  specs.push({ label, value })
}

export function displayProductSpecs(
  product: Product,
  categoryName?: string,
): ProductSpec[] {
  const stored = cleanSpecs(product.specs)
  const specs = stored.length
    ? [...stored]
    : deriveProductSpecs(product, categoryName)

  if (categoryName) upsertSpec(specs, 'Category', categoryName)
  upsertSpec(specs, 'Price', formatProductPrice(product))
  if (product.moq) upsertSpec(specs, 'MOQ', product.moq)
  upsertSpec(
    specs,
    'Customisation',
    product.customisable ? 'Available' : 'Standard only',
  )

  return specs.sort((a, b) => {
    const ai = CORE_LABELS.findIndex(
      (label) => label.toLowerCase() === a.label.toLowerCase(),
    )
    const bi = CORE_LABELS.findIndex(
      (label) => label.toLowerCase() === b.label.toLowerCase(),
    )
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })
}

export function productSpecPreview(
  product: Product,
  categoryName?: string,
): string {
  const specs = displayProductSpecs(product, categoryName)
  const preferred = ['Brand', 'Item', 'Style', 'Size']
  const picked = preferred
    .map((label) =>
      specs.find((spec) => spec.label.toLowerCase() === label.toLowerCase()),
    )
    .filter((spec): spec is ProductSpec => Boolean(spec))
    .slice(0, 3)

  if (picked.length) return picked.map((spec) => spec.value).join(' · ')
  return specs
    .slice(0, 3)
    .map((spec) => spec.value)
    .join(' · ')
}

export function specsSearchText(product: Product): string {
  return cleanSpecs(product.specs)
    .map((spec) => `${spec.label} ${spec.value}`)
    .join(' ')
}
