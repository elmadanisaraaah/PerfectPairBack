import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'
import slugify from 'slugify'

const prisma = new PrismaClient()

async function seed() {
  console.log('🌱 Seeding Perfect Pair database...\n')

  // Clean
  await prisma.cartItem.deleteMany()
  await prisma.cart.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.shippingAddress.deleteMany()
  await prisma.order.deleteMany()
  await prisma.productVariant.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.address.deleteMany()
  await prisma.user.deleteMany()

  // ── Users ──────────────────────────────────────
  const adminHash    = await bcrypt.hash('Admin@1234', 12)
  const customerHash = await bcrypt.hash('Customer@1234', 12)

  await prisma.user.create({
    data: {
      email:        'admin@perfectpair.com',
      passwordHash: adminHash,
      firstName:    'Adam',
      lastName:     'Manager',
      role:         'ADMIN',
    },
  })

  await prisma.user.create({
    data: {
      email:        'customer@perfectpair.com',
      passwordHash: customerHash,
      firstName:    'Sara',
      lastName:     'Client',
    },
  })

  console.log('✅ Users created')

  // ── Categories ─────────────────────────────────
  const categoryData = [
    { name: 'Heels',          imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600', sortOrder: 1  },
    { name: 'Sandals',        imageUrl: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600', sortOrder: 2  },
    { name: 'Boots',          imageUrl: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600', sortOrder: 3  },
    { name: 'Flats',          imageUrl: 'https://images.unsplash.com/photo-1529810313688-44ea1c2d81d3?w=600', sortOrder: 4  },
    { name: 'Sneakers Women', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', sortOrder: 5  },
    { name: 'Mules',          imageUrl: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600', sortOrder: 6  },
    { name: 'Sneakers Men',   imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', sortOrder: 7  },
    { name: 'Loafers',        imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600', sortOrder: 8  },
    { name: 'Boots Men',      imageUrl: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600', sortOrder: 9  },
    { name: 'Formal',         imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600', sortOrder: 10 },
    { name: 'Sandals Men',    imageUrl: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600', sortOrder: 11 },
    { name: 'Girls',          imageUrl: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600', sortOrder: 12 },
    { name: 'Boys',           imageUrl: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600', sortOrder: 13 },
    { name: 'Baby',           imageUrl: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600', sortOrder: 14 },
  ]

  const categories: Record<string, string> = {}
  for (const cat of categoryData) {
    const slug    = slugify(cat.name, { lower: true, strict: true })
    const created = await prisma.category.create({
      data: { ...cat, slug },
    })
    categories[slug] = created.id
  }

  console.log(`✅ ${categoryData.length} categories created`)

  // ── Products ───────────────────────────────────
  const products = [
    {
      name:             'Stiletto Heel Pump',
      sku:              'HEL-001',
      shortDescription: 'Classic stiletto pump in genuine leather',
      description:      'Elegant stiletto heel pump crafted from genuine leather. Perfect for formal occasions and evening wear. Features cushioned insole for all-day comfort.',
      categorySlug:     'heels',
      brand:            'Perfect Pair',
      price:            599,
      compareAtPrice:   750,
      isFeatured:       true,
      isNewArrival:     true,
      tags:             ['heels', 'formal', 'leather', 'women'],
      images: [
        { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800', alt: 'Stiletto Heel', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'HEL-001-36', size: '36', stock: 5,  additionalPrice: 0 },
        { sku: 'HEL-001-37', size: '37', stock: 8,  additionalPrice: 0 },
        { sku: 'HEL-001-38', size: '38', stock: 10, additionalPrice: 0 },
        { sku: 'HEL-001-39', size: '39', stock: 7,  additionalPrice: 0 },
        { sku: 'HEL-001-40', size: '40', stock: 4,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Strappy Summer Sandal',
      sku:              'SND-001',
      shortDescription: 'Elegant strappy sandals for summer days',
      description:      'Beautiful strappy sandals perfect for summer. Made from soft genuine leather with adjustable ankle strap. Lightweight and comfortable for all day wear.',
      categorySlug:     'sandals',
      brand:            'Perfect Pair',
      price:            349,
      compareAtPrice:   450,
      isFeatured:       true,
      isNewArrival:     true,
      tags:             ['sandals', 'summer', 'women', 'casual'],
      images: [
        { url: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800', alt: 'Summer Sandal', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'SND-001-GLD-36', size: '36', color: 'Gold',  colorHex: '#FFD700', stock: 6,  additionalPrice: 0 },
        { sku: 'SND-001-GLD-37', size: '37', color: 'Gold',  colorHex: '#FFD700', stock: 8,  additionalPrice: 0 },
        { sku: 'SND-001-GLD-38', size: '38', color: 'Gold',  colorHex: '#FFD700', stock: 10, additionalPrice: 0 },
        { sku: 'SND-001-SLV-37', size: '37', color: 'Silver', colorHex: '#C0C0C0', stock: 5,  additionalPrice: 0 },
        { sku: 'SND-001-SLV-38', size: '38', color: 'Silver', colorHex: '#C0C0C0', stock: 7,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Chelsea Ankle Boot',
      sku:              'BOT-001',
      shortDescription: 'Classic Chelsea boot in premium leather',
      description:      'Timeless Chelsea ankle boot in premium full-grain leather. Elastic side panels for easy on/off. Stacked heel and leather sole.',
      categorySlug:     'boots',
      brand:            'Perfect Pair',
      price:            799,
      compareAtPrice:   950,
      isFeatured:       true,
      isNewArrival:     false,
      tags:             ['boots', 'chelsea', 'leather', 'women'],
      images: [
        { url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800', alt: 'Chelsea Boot', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'BOT-001-BLK-36', size: '36', color: 'Black', colorHex: '#1a1a1a', stock: 4,  additionalPrice: 0 },
        { sku: 'BOT-001-BLK-37', size: '37', color: 'Black', colorHex: '#1a1a1a', stock: 6,  additionalPrice: 0 },
        { sku: 'BOT-001-BLK-38', size: '38', color: 'Black', colorHex: '#1a1a1a', stock: 8,  additionalPrice: 0 },
        { sku: 'BOT-001-TAN-37', size: '37', color: 'Tan',   colorHex: '#D2B48C', stock: 5,  additionalPrice: 0 },
        { sku: 'BOT-001-TAN-38', size: '38', color: 'Tan',   colorHex: '#D2B48C', stock: 7,  additionalPrice: 0 },
      ],
    },
    {
      name:             'White Leather Sneaker',
      sku:              'SNK-W-001',
      shortDescription: 'Clean white leather sneaker for everyday wear',
      description:      'Minimalist white leather sneaker with cushioned sole. Perfect for casual everyday wear. Features breathable lining and durable rubber outsole.',
      categorySlug:     'sneakers-women',
      brand:            'Perfect Pair',
      price:            449,
      compareAtPrice:   550,
      isFeatured:       false,
      isNewArrival:     true,
      tags:             ['sneakers', 'casual', 'white', 'women'],
      images: [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', alt: 'White Sneaker', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'SNK-W-001-36', size: '36', stock: 8,  additionalPrice: 0 },
        { sku: 'SNK-W-001-37', size: '37', stock: 12, additionalPrice: 0 },
        { sku: 'SNK-W-001-38', size: '38', stock: 15, additionalPrice: 0 },
        { sku: 'SNK-W-001-39', size: '39', stock: 10, additionalPrice: 0 },
        { sku: 'SNK-W-001-40', size: '40', stock: 6,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Men Classic Loafer',
      sku:              'LOA-001',
      shortDescription: 'Premium leather loafer for the modern man',
      description:      'Classic penny loafer in premium calfskin leather. Leather lining and cushioned footbed for all-day comfort. Suitable for both casual and formal occasions.',
      categorySlug:     'loafers',
      brand:            'Perfect Pair',
      price:            699,
      compareAtPrice:   850,
      isFeatured:       true,
      isNewArrival:     false,
      tags:             ['loafers', 'men', 'leather', 'formal'],
      images: [
        { url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800', alt: 'Classic Loafer', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'LOA-001-BLK-40', size: '40', color: 'Black', colorHex: '#1a1a1a', stock: 5,  additionalPrice: 0 },
        { sku: 'LOA-001-BLK-41', size: '41', color: 'Black', colorHex: '#1a1a1a', stock: 7,  additionalPrice: 0 },
        { sku: 'LOA-001-BLK-42', size: '42', color: 'Black', colorHex: '#1a1a1a', stock: 9,  additionalPrice: 0 },
        { sku: 'LOA-001-BRN-41', size: '41', color: 'Brown', colorHex: '#8B4513', stock: 6,  additionalPrice: 0 },
        { sku: 'LOA-001-BRN-42', size: '42', color: 'Brown', colorHex: '#8B4513', stock: 8,  additionalPrice: 0 },
        { sku: 'LOA-001-BRN-43', size: '43', color: 'Brown', colorHex: '#8B4513', stock: 5,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Men Running Sneaker',
      sku:              'SNK-M-001',
      shortDescription: 'High performance running sneaker for men',
      description:      'Lightweight and responsive running sneaker with advanced cushioning technology. Breathable mesh upper and durable rubber outsole for maximum performance.',
      categorySlug:     'sneakers-men',
      brand:            'Perfect Pair',
      price:            549,
      compareAtPrice:   650,
      isFeatured:       false,
      isNewArrival:     true,
      tags:             ['sneakers', 'men', 'running', 'sport'],
      images: [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', alt: 'Running Sneaker', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'SNK-M-001-BLK-40', size: '40', color: 'Black', colorHex: '#1a1a1a', stock: 6,  additionalPrice: 0 },
        { sku: 'SNK-M-001-BLK-41', size: '41', color: 'Black', colorHex: '#1a1a1a', stock: 8,  additionalPrice: 0 },
        { sku: 'SNK-M-001-BLK-42', size: '42', color: 'Black', colorHex: '#1a1a1a', stock: 10, additionalPrice: 0 },
        { sku: 'SNK-M-001-WHT-41', size: '41', color: 'White', colorHex: '#ffffff', stock: 5,  additionalPrice: 0 },
        { sku: 'SNK-M-001-WHT-42', size: '42', color: 'White', colorHex: '#ffffff', stock: 7,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Girls Glitter Sandal',
      sku:              'GRL-001',
      shortDescription: 'Cute glitter sandal for girls',
      description:      'Adorable glitter sandal for girls. Soft padded insole for comfort. Adjustable velcro strap for easy wear. Perfect for parties and special occasions.',
      categorySlug:     'girls',
      brand:            'Perfect Pair Kids',
      price:            199,
      compareAtPrice:   250,
      isFeatured:       false,
      isNewArrival:     true,
      tags:             ['girls', 'kids', 'sandals', 'glitter'],
      images: [
        { url: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800', alt: 'Girls Sandal', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'GRL-001-PNK-28', size: '28', color: 'Pink',   colorHex: '#FFB6C1', stock: 8,  additionalPrice: 0 },
        { sku: 'GRL-001-PNK-29', size: '29', color: 'Pink',   colorHex: '#FFB6C1', stock: 10, additionalPrice: 0 },
        { sku: 'GRL-001-PNK-30', size: '30', color: 'Pink',   colorHex: '#FFB6C1', stock: 8,  additionalPrice: 0 },
        { sku: 'GRL-001-GLD-29', size: '29', color: 'Gold',   colorHex: '#FFD700', stock: 6,  additionalPrice: 0 },
        { sku: 'GRL-001-GLD-30', size: '30', color: 'Gold',   colorHex: '#FFD700', stock: 7,  additionalPrice: 0 },
      ],
    },
    {
      name:             'Boys Sport Sneaker',
      sku:              'BOY-001',
      shortDescription: 'Durable sport sneaker for active boys',
      description:      'Tough and comfortable sport sneaker for boys. Reinforced toe cap and non-slip rubber sole. Easy lace-up closure. Perfect for school and outdoor activities.',
      categorySlug:     'boys',
      brand:            'Perfect Pair Kids',
      price:            229,
      compareAtPrice:   280,
      isFeatured:       false,
      isNewArrival:     false,
      tags:             ['boys', 'kids', 'sneakers', 'sport'],
      images: [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', alt: 'Boys Sneaker', isPrimary: true, sortOrder: 0 },
      ],
      variants: [
        { sku: 'BOY-001-BLU-28', size: '28', color: 'Blue',  colorHex: '#1E90FF', stock: 8,  additionalPrice: 0 },
        { sku: 'BOY-001-BLU-29', size: '29', color: 'Blue',  colorHex: '#1E90FF', stock: 10, additionalPrice: 0 },
        { sku: 'BOY-001-BLU-30', size: '30', color: 'Blue',  colorHex: '#1E90FF', stock: 9,  additionalPrice: 0 },
        { sku: 'BOY-001-BLK-29', size: '29', color: 'Black', colorHex: '#1a1a1a', stock: 6,  additionalPrice: 0 },
        { sku: 'BOY-001-BLK-30', size: '30', color: 'Black', colorHex: '#1a1a1a', stock: 7,  additionalPrice: 0 },
      ],
    },
  ]

  for (const p of products) {
    const { categorySlug, variants, images, ...rest } = p
    const categoryId = categories[categorySlug]
    if (!categoryId) {
      console.warn(`⚠️  Category not found: ${categorySlug}`)
      continue
    }
    const slug = slugify(p.name, { lower: true, strict: true })
    await prisma.product.create({
      data: {
        ...rest,
        slug,
        categoryId,
        images:   { create: images },
        variants: { create: variants },
      },
    })
  }

  console.log(`✅ ${products.length} products created`)

  await prisma.$disconnect()

  console.log('\n🎉 Perfect Pair seed complete!\n')
  console.log('Login credentials:')
  console.log('  Admin:    admin@perfectpair.com    / Admin@1234')
  console.log('  Customer: customer@perfectpair.com / Customer@1234\n')
}

seed().catch(async (err) => {
  console.error('❌ Seed failed:', err)
  await prisma.$disconnect()
  process.exit(1)
})