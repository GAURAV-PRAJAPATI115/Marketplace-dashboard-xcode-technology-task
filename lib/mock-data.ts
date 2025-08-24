import { Product, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@/types'

const VENDORS = [
  '3M',
  'MSA',
  'Honeywell',
  'Ansell',
  'DuPont',
  'Miller Electric',
  'Lincoln Electric',
  'DeWalt',
  'Milwaukee',
  'Caterpillar'
]

const PRODUCT_NAMES = [
  'Speedglas Welding Helmet',
  'V-Gard Hard Hat',
  '6200 Respirator Half Face',
  'Cut Resistant Gloves',
  'Safety Goggles Pro',
  'High-Vis Safety Vest',
  'Steel Toe Boots',
  'Hearing Protection Earplugs',
  'Chemical Resistant Gloves',
  'Fall Protection Harness',
  'Emergency Eye Wash Station',
  'Fire Extinguisher ABC Type',
  'First Aid Kit Deluxe',
  'Welding Jacket Leather',
  'Safety Cone Orange',
  'Lockout Tagout Kit',
  'Disposable Coveralls',
  'Safety Barrier Tape',
  'Reflective Traffic Vest',
  'Protective Face Shield'
]

const PRODUCT_IMAGE = ["/images/product-image-1.png","/images/product-image-2.png","/images/product-image-3.png","/images/product-image-4.png"]

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function getRandomPrice(): number {
  return Math.floor(Math.random() * 500) + 10
}

function getRandomStock(): number {
  return Math.floor(Math.random() * 200) + 1
}

function generateDescription(name: string): string {
  const descriptions = [
    `High-quality ${name.toLowerCase()} designed for maximum safety and durability.`,
    `Professional-grade ${name.toLowerCase()} meeting industry standards.`,
    `Premium ${name.toLowerCase()} with advanced features for workplace safety.`,
    `Reliable ${name.toLowerCase()} built to withstand demanding conditions.`,
    `Industry-leading ${name.toLowerCase()} with superior protection capabilities.`
  ]
  return getRandomElement(descriptions)
}

function generateImages(): string[] {
  const imageCount = Math.floor(Math.random() * 3) + 1
  const images = []
  
  for (let i = 0; i < imageCount; i++) {
    images.push(`https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=300&fit=crop`)
  }
  
  return images
}

function generateRandomDate(start: Date, end: Date): string {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString()
}

export function generateMockProducts(count: number = 50): Product[] {
  const products: Product[] = []
  const startDate = new Date('2023-01-01')
  const endDate = new Date()
  
  for (let i = 0; i < count; i++) {
    const name = getRandomElement(PRODUCT_NAMES)
    const vendor = getRandomElement(VENDORS)
    const createdAt = generateRandomDate(startDate, endDate)
    
    const product: Product = {
      id: `product-${i + 1}`,
      name: `${vendor} ${name}`,
      price: getRandomPrice(),
      stockQuantity: getRandomStock(),
      category: getRandomElement(PRODUCT_CATEGORIES),
      status: getRandomElement(PRODUCT_STATUSES),
      description: generateDescription(name),
      vendor,
      createdAt,
      updatedAt: createdAt,
      images: PRODUCT_IMAGE[i % PRODUCT_IMAGE.length]
    }
    
    products.push(product)
  }
  
  return products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export const mockProducts = generateMockProducts(75)