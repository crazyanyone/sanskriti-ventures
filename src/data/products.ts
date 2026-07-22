export type Product = {
  id: string
  categorySlug: string
  name: string
  summary: string
  image: string
  moq: string
}

/** Sample catalog items — add more products freely. */
export const products: Product[] = [
  {
    id: 'tr-01',
    categorySlug: 'travel-accessories',
    name: 'Executive Cabin Trolley',
    summary: 'Lightweight spinner with branded name tag options.',
    image:
      'https://images.unsplash.com/photo-1565026057447-bc90a1d1e8e8?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
  },
  {
    id: 'tr-02',
    categorySlug: 'travel-accessories',
    name: 'Weekender Duffel',
    summary: 'Soft-sided carry for short trips and offsites.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'tr-03',
    categorySlug: 'travel-accessories',
    name: 'Travel Organiser Set',
    summary: 'Packing cubes and toiletry pouch in matching tones.',
    image:
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'bg-01',
    categorySlug: 'bags-backpacks',
    name: 'Urban Commute Backpack',
    summary: 'Laptop sleeve, water-resistant finish, emboss ready.',
    image:
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'bg-02',
    categorySlug: 'bags-backpacks',
    name: 'Slim Laptop Messenger',
    summary: 'Clean lines for client visits and boardrooms.',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
  },
  {
    id: 'bg-03',
    categorySlug: 'bags-backpacks',
    name: 'Soft Shoulder Tote',
    summary: 'Versatile everyday tote for teams and partners.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'lt-01',
    categorySlug: 'leather-leathrites',
    name: 'Premium Laptop Brief',
    summary: 'Full-grain look with custom foil branding.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
  },
  {
    id: 'lt-02',
    categorySlug: 'leather-leathrites',
    name: 'Card Wallet Duo',
    summary: 'Slim wallet with optional key fob pairing.',
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'lt-03',
    categorySlug: 'leather-leathrites',
    name: 'Classic Belt Gift Set',
    summary: 'Presentation-ready set for leadership gifting.',
    image:
      'https://images.unsplash.com/photo-1624222247344-550fb60583fd?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'gm-01',
    categorySlug: 'gourmet-gifting',
    name: 'Festive Gourmet Hamper',
    summary: 'Assorted sweets, dry fruits, and artisanal treats.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'gm-02',
    categorySlug: 'gourmet-gifting',
    name: 'Tea & Biscuit Collection',
    summary: 'Premium teas with branded tin packaging.',
    image:
      'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'gm-03',
    categorySlug: 'gourmet-gifting',
    name: 'Chocolate Connoisseur Box',
    summary: 'Handpicked chocolates for client appreciation.',
    image:
      'https://images.unsplash.com/photo-1549007994-cb92beebff4c?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'of-01',
    categorySlug: 'office-essentials',
    name: 'Executive Desk Set',
    summary: 'Notebook, pen, and card holder in matched finish.',
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'of-02',
    categorySlug: 'office-essentials',
    name: 'Branded Journal Duo',
    summary: 'Hardcover journals with custom foil stamp.',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20836c33?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'of-03',
    categorySlug: 'office-essentials',
    name: 'Desktop Organiser',
    summary: 'Minimal wood-look organiser for new joiners.',
    image:
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'te-01',
    categorySlug: 'tech-electronics',
    name: 'Wireless Earbuds Kit',
    summary: 'Compact charging case with logo print options.',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'te-02',
    categorySlug: 'tech-electronics',
    name: 'Fast Charge Power Bank',
    summary: 'Slim 10,000 mAh bank with sleeve branding.',
    image:
      'https://images.unsplash.com/photo-1609091839311-b9b3c4a2a5e0?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'te-03',
    categorySlug: 'tech-electronics',
    name: 'Desk Wireless Charger',
    summary: 'Elegant pad for desks and reception lounges.',
    image:
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'ap-01',
    categorySlug: 'apparels',
    name: 'Premium Polo Shirt',
    summary: 'Breathable cotton blend with embroidered logo.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e97a3d3d5?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'ap-02',
    categorySlug: 'apparels',
    name: 'Softshell Jacket',
    summary: 'All-weather layer for field and event teams.',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'ap-03',
    categorySlug: 'apparels',
    name: 'Event Tee Pack',
    summary: 'Custom printed tees for launches and offsites.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    moq: '200+',
  },
  {
    id: 'ls-01',
    categorySlug: 'lifestyle-accessories',
    name: 'Insulated Bottle',
    summary: 'Double-wall steel bottle with matte finish.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'ls-02',
    categorySlug: 'lifestyle-accessories',
    name: 'Compact Umbrella',
    summary: 'Wind-resistant fold with branded sleeve.',
    image:
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'ls-03',
    categorySlug: 'lifestyle-accessories',
    name: 'Everyday Cap',
    summary: 'Structured cap for outdoor events and merch.',
    image:
      'https://images.unsplash.com/photo-1588850561407-ed78ebb49540?auto=format&fit=crop&w=800&q=80',
    moq: '150+',
  },
  {
    id: 'dc-01',
    categorySlug: 'decor-utilities',
    name: 'Scented Candle Set',
    summary: 'Two-piece set in reusable glass jars.',
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'dc-02',
    categorySlug: 'decor-utilities',
    name: 'Desk Planter Duo',
    summary: 'Low-maintenance greens for workspace warmth.',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'dc-03',
    categorySlug: 'decor-utilities',
    name: 'Photo Frame Keepsake',
    summary: 'Minimal frame for milestone recognitions.',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'hm-01',
    categorySlug: 'home-appliances',
    name: 'Mini Coffee Maker',
    summary: 'Compact brew station for home offices.',
    image:
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
  },
  {
    id: 'hm-02',
    categorySlug: 'home-appliances',
    name: 'Smart Kettle',
    summary: 'Temperature-control kettle with gift sleeve.',
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    moq: '25+',
  },
  {
    id: 'hm-03',
    categorySlug: 'home-appliances',
    name: 'Kitchen Tool Set',
    summary: 'Essential utensils in a branded caddy.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'wl-01',
    categorySlug: 'wellness',
    name: 'Mindful Self-Care Kit',
    summary: 'Bath salts, balm, and calming tea sampler.',
    image:
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'wl-02',
    categorySlug: 'wellness',
    name: 'Yoga Mat Roll',
    summary: 'Non-slip mat with carry strap branding.',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    moq: '50+',
  },
  {
    id: 'wl-03',
    categorySlug: 'wellness',
    name: 'Hydration & Wellness Bundle',
    summary: 'Bottle, resistance band, and wellness card.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    moq: '75+',
  },
  {
    id: 'su-01',
    categorySlug: 'sustainability',
    name: 'Recycled Tote Bundle',
    summary: 'RPET tote with notebook made from scrap paper.',
    image:
      'https://images.unsplash.com/photo-1597481499750-3e6b22627149?auto=format&fit=crop&w=800&q=80',
    moq: '100+',
  },
  {
    id: 'su-02',
    categorySlug: 'sustainability',
    name: 'Bamboo Desk Kit',
    summary: 'Pen, stand, and card holder in bamboo.',
    image:
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
    moq: '75+',
  },
  {
    id: 'su-03',
    categorySlug: 'sustainability',
    name: 'Reusable Cutlery Set',
    summary: 'Travel-friendly set in a linen pouch.',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    moq: '150+',
  },
]

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug)
}
