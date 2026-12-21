export type ProductSpec = {
  label: string
  value: string
}

export type Product = {
  id: string
  categorySlug: string
  name: string
  summary: string
  specs?: ProductSpec[]
  image: string
  moq: string
  budgetMin?: number | null
  budgetMax?: number | null
  customisable?: boolean
  occasionSlugs?: string[]
}

/** Offline fallback — live catalog loads from Supabase when configured. */
export const products: Product[] = [
  {
    id: 'lg-01',
    categorySlug: 'luggage',
    name: 'Executive Cabin Trolley',
    summary: 'Lightweight spinner with branded name tag options.',
    image:
      'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 2500,
    budgetMax: 5000,
    customisable: true,
  },
  {
    id: 'lg-02',
    categorySlug: 'luggage',
    name: 'Business Check-in Trolley',
    summary: 'Durable hard-shell case for frequent travellers.',
    image:
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 3500,
    budgetMax: 7000,
    customisable: true,
  },
  {
    id: 'lg-03',
    categorySlug: 'luggage',
    name: 'Premium Soft Luggage Set',
    summary: 'Matched cabin and hold bags for leadership gifts.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    moq: '10+',
    budgetMin: 5000,
    budgetMax: 12000,
    customisable: true,
  },
  {
    id: 'bg-01',
    categorySlug: 'bags-backpacks',
    name: 'Laptop Backpack',
    summary: 'Padded sleeve, water-resistant finish, emboss ready.',
    image:
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 800,
    budgetMax: 2000,
    customisable: true,
  },
  {
    id: 'bg-02',
    categorySlug: 'bags-backpacks',
    name: 'Executive Messenger Bag',
    summary: 'Clean lines for client visits and boardrooms.',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 1200,
    budgetMax: 3000,
    customisable: true,
  },
  {
    id: 'bg-03',
    categorySlug: 'bags-backpacks',
    name: 'Gym & Travel Duffle',
    summary: 'Roomy soft-sided bag for offsites and wellness kits.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 700,
    budgetMax: 1800,
    customisable: true,
  },
  {
    id: 'el-01',
    categorySlug: 'executive-leather-gifts',
    name: 'Leather Wallet',
    summary: 'Slim bifold with optional foil branding.',
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
    budgetMin: 400,
    budgetMax: 1200,
    customisable: true,
  },
  {
    id: 'el-02',
    categorySlug: 'executive-leather-gifts',
    name: 'Classic Belt Gift Set',
    summary: 'Presentation-ready set for leadership gifting.',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 800,
    budgetMax: 2000,
    customisable: true,
  },
  {
    id: 'el-03',
    categorySlug: 'executive-leather-gifts',
    name: 'Laptop Sleeve & Organiser',
    summary: 'Matched sleeve and desk organiser in leatherette.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 600,
    budgetMax: 1800,
    customisable: true,
  },
  {
    id: 'pl-01',
    categorySlug: 'premium-lifestyle',
    name: 'Premium Watch',
    summary: 'Gift-ready timepiece with custom packaging.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 2000,
    budgetMax: 8000,
    customisable: false,
  },
  {
    id: 'pl-02',
    categorySlug: 'premium-lifestyle',
    name: 'Insulated Drinkware Set',
    summary: 'Matte steel bottles and tumblers for teams.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
    budgetMin: 400,
    budgetMax: 1200,
    customisable: true,
  },
  {
    id: 'pl-03',
    categorySlug: 'premium-lifestyle',
    name: 'Gourmet Lifestyle Hamper',
    summary: 'Curated treats with branded sleeve options.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 1500,
    budgetMax: 4000,
    customisable: true,
  },
  {
    id: 'eg-01',
    categorySlug: 'electronics-gadgets',
    name: 'Wireless Earbuds Kit',
    summary: 'Compact charging case with logo print options.',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 800,
    budgetMax: 2500,
    customisable: true,
  },
  {
    id: 'eg-02',
    categorySlug: 'electronics-gadgets',
    name: 'Fast Charge Power Bank',
    summary: 'Slim 10,000 mAh bank with sleeve branding.',
    image:
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
    budgetMin: 500,
    budgetMax: 1500,
    customisable: true,
  },
  {
    id: 'eg-03',
    categorySlug: 'electronics-gadgets',
    name: 'Desk Wireless Charger',
    summary: 'Elegant pad for desks and reception lounges.',
    image:
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 700,
    budgetMax: 2000,
    customisable: true,
  },
  {
    id: 'wp-01',
    categorySlug: 'wellness-personal-care',
    name: 'Grooming Gift Kit',
    summary: 'Curated grooming essentials in a branded pouch.',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 600,
    budgetMax: 1800,
    customisable: true,
  },
  {
    id: 'wp-02',
    categorySlug: 'wellness-personal-care',
    name: 'Yoga Mat Roll',
    summary: 'Non-slip mat with carry strap branding.',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 500,
    budgetMax: 1500,
    customisable: true,
  },
  {
    id: 'wp-03',
    categorySlug: 'wellness-personal-care',
    name: 'Wellness Hamper',
    summary: 'Self-care essentials for employee appreciation.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 1000,
    budgetMax: 3000,
    customisable: true,
  },
  {
    id: 'hl-01',
    categorySlug: 'home-living',
    name: 'Kitchen Appliance Set',
    summary: 'Compact essentials for modern home kitchens.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 1500,
    budgetMax: 5000,
    customisable: false,
  },
  {
    id: 'hl-02',
    categorySlug: 'home-living',
    name: 'Home Décor Accent',
    summary: 'Thoughtful décor pieces for festive gifting.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 500,
    budgetMax: 2000,
    customisable: true,
  },
  {
    id: 'hl-03',
    categorySlug: 'home-living',
    name: 'Crockery Gift Set',
    summary: 'Serve-ware set ready for branded packaging.',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 800,
    budgetMax: 2500,
    customisable: true,
  },
  {
    id: 'sg-01',
    categorySlug: 'sustainable-gifting',
    name: 'Eco Bottle',
    summary: 'Reusable bottle with recycled packaging.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
    budgetMin: 300,
    budgetMax: 900,
    customisable: true,
  },
  {
    id: 'sg-02',
    categorySlug: 'sustainable-gifting',
    name: 'Bamboo Desk Kit',
    summary: 'Pen, stand, and card holder in bamboo.',
    image:
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
    moq: '75+',
    budgetMin: 400,
    budgetMax: 1200,
    customisable: true,
  },
  {
    id: 'sg-03',
    categorySlug: 'sustainable-gifting',
    name: 'Jute & Recycled Tote',
    summary: 'Durable tote made from natural and recycled fibres.',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
    budgetMin: 200,
    budgetMax: 700,
    customisable: true,
  },
  {
    id: 'fh-01',
    categorySlug: 'festive-custom-hampers',
    name: 'Diwali Celebration Hamper',
    summary: 'Festive assortment with custom sleeve branding.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 1000,
    budgetMax: 3500,
    customisable: true,
  },
  {
    id: 'fh-02',
    categorySlug: 'festive-custom-hampers',
    name: 'New Year Welcome Kit',
    summary: 'Curated kit for joiners and partner greetings.',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 800,
    budgetMax: 2500,
    customisable: true,
  },
  {
    id: 'fh-03',
    categorySlug: 'festive-custom-hampers',
    name: 'Wedding & Event Hamper',
    summary: 'Elegant hamper for weddings and milestone events.',
    image:
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 1500,
    budgetMax: 5000,
    customisable: true,
  },
  {
    id: 'bc-01',
    categorySlug: 'branding-customisation',
    name: 'Logo Print Package',
    summary: 'Screen and digital print options across gift lines.',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 50,
    budgetMax: 300,
    customisable: true,
  },
  {
    id: 'bc-02',
    categorySlug: 'branding-customisation',
    name: 'Embroidery & Laser Engraving',
    summary: 'Premium mark-making for apparel, leather, and metal.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
    budgetMin: 100,
    budgetMax: 500,
    customisable: true,
  },
  {
    id: 'bc-03',
    categorySlug: 'branding-customisation',
    name: 'Custom Gift Box & Packaging',
    summary: 'Branded boxes and inserts for presentation-ready gifts.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
    budgetMin: 150,
    budgetMax: 800,
    customisable: true,
  },
]

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug)
}
