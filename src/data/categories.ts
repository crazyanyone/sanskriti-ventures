export type Category = {
  id?: string
  slug: string
  name: string
  shortName: string
  description: string
  blurb: string
  image: string
}

/** Offline fallback — live catalog loads from Supabase when configured. */
export const categories: Category[] = [
  {
    slug: 'luggage',
    name: 'Luggage',
    shortName: 'Luggage',
    description:
      'Trolley bags, cabin bags, business and premium collections.',
    blurb: 'Trolley Bags, Cabin Bags, Business Luggage, Premium Collections',
    image:
      'https://pgbriytxxbwpgyajjheb.supabase.co/storage/v1/object/public/catalog/categories/c9686311-663f-4696-b1e7-3748cc43c3ca.jpg',
  },
  {
    slug: 'bags-backpacks',
    name: 'Bags & Backpacks',
    shortName: 'Bags',
    description:
      'Laptop backpacks, executive bags, duffles, gym and travel bags.',
    blurb:
      'Laptop Backpacks, Executive Bags, Duffle Bags, Gym Bags, Travel Bags, Sling Bags, Messenger Bags',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'executive-leather-gifts',
    name: 'Executive & Leather Gifts',
    shortName: 'Leather',
    description:
      'Wallets, belts, card holders, organisers and gift sets.',
    blurb:
      'Wallets, Belts, Card Holders, Organizers, Laptop Sleeves, Gift Sets',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'premium-lifestyle',
    name: 'Premium Lifestyle',
    shortName: 'Lifestyle',
    description:
      'Watches, sunglasses, drinkware, fragrances and gourmet hampers.',
    blurb:
      'Watches, Sunglasses, Drinkware, Fragrances, Gourmet Hampers, Silver Coins, Premium Gift Sets',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'electronics-gadgets',
    name: 'Electronics & Gadgets',
    shortName: 'Electronics',
    description:
      'Power banks, earbuds, speakers, smart watches and desk accessories.',
    blurb:
      'Power Banks, Earbuds, Speakers, Smart Watches, Wireless Chargers, Desk Accessories',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'wellness-personal-care',
    name: 'Wellness & Personal Care',
    shortName: 'Wellness',
    description:
      'Grooming kits, fitness accessories, massagers and wellness hampers.',
    blurb:
      'Grooming Kits, Fitness Accessories, Massagers, Yoga Mats, Wellness Hampers',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'home-living',
    name: 'Home & Living',
    shortName: 'Home',
    description:
      'Kitchen appliances, drinkware, décor, crockery and utility products.',
    blurb:
      'Kitchen Appliances, Drinkware, Home Décor, Crockery, Storage, Utility Products',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'sustainable-gifting',
    name: 'Sustainable Gifting',
    shortName: 'Sustainable',
    description:
      'Eco bottles, bamboo, recycled and jute products for mindful gifting.',
    blurb:
      'Eco Bottles, Bamboo Products, Recycled Bags, Seed Paper, Jute Products, Cork Products',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'festive-custom-hampers',
    name: 'Festive & Custom Gift Hampers',
    shortName: 'Hampers',
    description:
      'Diwali, New Year, wedding, events and welcome kit hampers.',
    blurb: 'Diwali, New Year, Wedding, Events, Welcome kits and more',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'branding-customisation',
    name: 'Branding & Customisation',
    shortName: 'Branding',
    description:
      'Logo printing, embroidery, laser engraving, packaging and gift boxes.',
    blurb:
      'Logo Printing, Embroidery, Laser Engraving, Packaging, Gift Boxes & Product Customisation',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=1200&q=80',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
