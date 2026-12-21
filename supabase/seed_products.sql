-- Sample products for each category (3 each).
-- Run after schema.sql: npx supabase db query --linked -f supabase/seed_products.sql

delete from public.products;

insert into public.products (
  category_id, name, summary, image, moq, budget_min, budget_max, customisable, sort_order
)
select c.id, v.name, v.summary, v.image, v.moq, v.budget_min, v.budget_max, v.customisable, v.sort_order
from public.categories c
join (
  values
    -- luggage
    ('luggage', 'Executive Cabin Trolley', 'Lightweight spinner with branded name tag options.',
      'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=800&q=80',
      '25+', 2500, 5000, true, 1),
    ('luggage', 'Business Check-in Trolley', 'Durable hard-shell case for frequent travellers.',
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=800&q=80',
      '25+', 3500, 7000, true, 2),
    ('luggage', 'Premium Soft Luggage Set', 'Matched cabin and hold bags for leadership gifts.',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      '10+', 5000, 12000, true, 3),
    -- bags-backpacks
    ('bags-backpacks', 'Laptop Backpack', 'Padded sleeve, water-resistant finish, emboss ready.',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      '50+', 800, 2000, true, 1),
    ('bags-backpacks', 'Executive Messenger Bag', 'Clean lines for client visits and boardrooms.',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      '25+', 1200, 3000, true, 2),
    ('bags-backpacks', 'Gym & Travel Duffle', 'Roomy soft-sided bag for offsites and wellness kits.',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
      '50+', 700, 1800, true, 3),
    -- executive-leather-gifts
    ('executive-leather-gifts', 'Leather Wallet', 'Slim bifold with optional foil branding.',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
      '100+', 400, 1200, true, 1),
    ('executive-leather-gifts', 'Classic Belt Gift Set', 'Presentation-ready set for leadership gifting.',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80',
      '50+', 800, 2000, true, 2),
    ('executive-leather-gifts', 'Laptop Sleeve & Organiser', 'Matched sleeve and desk organiser in leatherette.',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      '50+', 600, 1800, true, 3),
    -- premium-lifestyle
    ('premium-lifestyle', 'Premium Watch', 'Gift-ready timepiece with custom packaging.',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      '25+', 2000, 8000, false, 1),
    ('premium-lifestyle', 'Insulated Drinkware Set', 'Matte steel bottles and tumblers for teams.',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
      '100+', 400, 1200, true, 2),
    ('premium-lifestyle', 'Gourmet Lifestyle Hamper', 'Curated treats with branded sleeve options.',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      '50+', 1500, 4000, true, 3),
    -- electronics-gadgets
    ('electronics-gadgets', 'Wireless Earbuds Kit', 'Compact charging case with logo print options.',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      '50+', 800, 2500, true, 1),
    ('electronics-gadgets', 'Fast Charge Power Bank', 'Slim 10,000 mAh bank with sleeve branding.',
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80',
      '100+', 500, 1500, true, 2),
    ('electronics-gadgets', 'Desk Wireless Charger', 'Elegant pad for desks and reception lounges.',
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=800&q=80',
      '50+', 700, 2000, true, 3),
    -- wellness-personal-care
    ('wellness-personal-care', 'Grooming Gift Kit', 'Curated grooming essentials in a branded pouch.',
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80',
      '50+', 600, 1800, true, 1),
    ('wellness-personal-care', 'Yoga Mat Roll', 'Non-slip mat with carry strap branding.',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
      '50+', 500, 1500, true, 2),
    ('wellness-personal-care', 'Wellness Hamper', 'Self-care essentials for employee appreciation.',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
      '50+', 1000, 3000, true, 3),
    -- home-living
    ('home-living', 'Kitchen Appliance Set', 'Compact essentials for modern home kitchens.',
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
      '25+', 1500, 5000, false, 1),
    ('home-living', 'Home Décor Accent', 'Thoughtful décor pieces for festive gifting.',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      '50+', 500, 2000, true, 2),
    ('home-living', 'Crockery Gift Set', 'Serve-ware set ready for branded packaging.',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
      '50+', 800, 2500, true, 3),
    -- sustainable-gifting
    ('sustainable-gifting', 'Eco Bottle', 'Reusable bottle with recycled packaging.',
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
      '100+', 300, 900, true, 1),
    ('sustainable-gifting', 'Bamboo Desk Kit', 'Pen, stand, and card holder in bamboo.',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
      '75+', 400, 1200, true, 2),
    ('sustainable-gifting', 'Jute & Recycled Tote', 'Durable tote made from natural and recycled fibres.',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
      '100+', 200, 700, true, 3),
    -- festive-custom-hampers
    ('festive-custom-hampers', 'Diwali Celebration Hamper', 'Festive assortment with custom sleeve branding.',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      '50+', 1000, 3500, true, 1),
    ('festive-custom-hampers', 'New Year Welcome Kit', 'Curated kit for joiners and partner greetings.',
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80',
      '50+', 800, 2500, true, 2),
    ('festive-custom-hampers', 'Wedding & Event Hamper', 'Elegant hamper for weddings and milestone events.',
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
      '25+', 1500, 5000, true, 3),
    -- branding-customisation
    ('branding-customisation', 'Logo Print Package', 'Screen and digital print options across gift lines.',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80',
      '50+', 50, 300, true, 1),
    ('branding-customisation', 'Embroidery & Laser Engraving', 'Premium mark-making for apparel, leather, and metal.',
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
      '25+', 100, 500, true, 2),
    ('branding-customisation', 'Custom Gift Box & Packaging', 'Branded boxes and inserts for presentation-ready gifts.',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      '50+', 150, 800, true, 3)
) as v(slug, name, summary, image, moq, budget_min, budget_max, customisable, sort_order)
  on c.slug = v.slug;
