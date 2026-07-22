export type Category = {
  slug: string
  name: string
  shortName: string
  description: string
  blurb: string
  image: string
}

/** Gyftyx-inspired categories — extend this list anytime. */
export const categories: Category[] = [
  {
    slug: 'travel-accessories',
    name: 'Travel & Accessories',
    shortName: 'Travel',
    description:
      'Crafted for effortless, organised, and stylish journeys.',
    blurb: 'Luggage trolleys, suitcases, and travel essentials.',
    image:
      'https://images.unsplash.com/photo-1565026057447-bc90a1d1e8e8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'bags-backpacks',
    name: 'Bags & Backpacks',
    shortName: 'Bags',
    description:
      'Designed for durability, comfort, and modern professional use.',
    blurb: 'Backpacks, shoulder bags, duffles, and everyday carry.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'leather-leathrites',
    name: 'Leather & Leathrites',
    shortName: 'Leather',
    description: 'Timeless style and everyday sophistication.',
    blurb: 'Laptop bags, wallets, belts, and refined essentials.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'gourmet-gifting',
    name: 'Gourmet Gifting',
    shortName: 'Gourmet',
    description:
      'Festive celebrations, corporate hampers, and meaningful moments.',
    blurb: 'Curated gourmet delights for every palate.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'office-essentials',
    name: 'Office Essentials',
    shortName: 'Office',
    description: 'Thoughtful tools that elevate the everyday workspace.',
    blurb: 'Desk sets, notebooks, organisers, and stationery.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'tech-electronics',
    name: 'Tech & Electronics',
    shortName: 'Tech',
    description: 'Smart gadgets that make a lasting first impression.',
    blurb: 'Chargers, earbuds, power banks, and branded tech.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'apparels',
    name: 'Apparels',
    shortName: 'Apparel',
    description: 'Wearable gifts that carry your brand with pride.',
    blurb: 'Polos, jackets, tees, and custom apparel.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e97a3d3d5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'lifestyle-accessories',
    name: 'Lifestyle Accessories',
    shortName: 'Lifestyle',
    description: 'Everyday pieces that feel personal and premium.',
    blurb: 'Bottles, umbrellas, eyewear cases, and more.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'decor-utilities',
    name: 'Decor & Utilities',
    shortName: 'Decor',
    description: 'Useful accents that brighten desks and homes.',
    blurb: 'Planters, frames, candles, and utility gifts.',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'home-appliances',
    name: 'Home & Appliances',
    shortName: 'Home',
    description: 'Practical luxuries for the modern home.',
    blurb: 'Kitchen gadgets, appliances, and home comforts.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'wellness',
    name: 'Wellness',
    shortName: 'Wellness',
    description: 'Gifts that encourage balance and wellbeing.',
    blurb: 'Self-care kits, fitness accessories, and calming sets.',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'sustainability',
    name: 'Sustainability',
    shortName: 'Sustainable',
    description: 'Thoughtful choices with a lighter footprint.',
    blurb: 'Eco-friendly gifts and reusable essentials.',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
