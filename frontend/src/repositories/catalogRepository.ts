import heroImage from '../assets/hero.png'
import type { CategorySlug, CollectionKey, Product } from '../types/catalog'
import type { ProductDetail, ProductDetailResult, ProductImage, ProductVariantRef, SizeScale } from '../types/product'
import { LETTER_SIZES, NUMERIC_EU_SIZES, ONE_SIZE } from '../config/sizeGuides'

const menProducts: Product[] = [
  { id: 'fixture-men-1', slug: 'modern-tailored-shirt', name: 'Development Fixture — Tailored Shirt', price: 'EUR 120', image: heroImage, secondaryImage: heroImage, imageAlt: 'Development fixture tailored shirt', collection: 'men', categories: ['new-arrivals', 'clothing', 'shirts'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }, { name: 'Black', hex: '#171717' }], badge: 'NEW', isDevelopmentFixture: true },
  { id: 'fixture-men-2', slug: 'relaxed-cotton-tee', name: 'Development Fixture — Cotton T-Shirt', price: 'EUR 60', image: heroImage, imageAlt: 'Development fixture cotton T-shirt', collection: 'men', categories: ['new-arrivals', 'clothing', 't-shirts'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-men-3', slug: 'modern-wool-trouser', name: 'Development Fixture — Wool Trouser', price: 'EUR 180', image: heroImage, imageAlt: 'Development fixture wool trouser', collection: 'men', categories: ['clothing', 'trousers'], colors: [{ name: 'Stone', hex: '#77736C' }, { name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-4', slug: 'structured-denim-jean', name: 'Development Fixture — Denim Jean', price: 'EUR 140', image: heroImage, imageAlt: 'Development fixture denim jean', collection: 'men', categories: ['clothing', 'jeans'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-5', slug: 'contemporary-city-jacket', name: 'Development Fixture — City Jacket', price: 'EUR 260', image: heroImage, imageAlt: 'Development fixture city jacket', collection: 'men', categories: ['clothing', 'jackets-coats'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], badge: 'LIMITED EDITION', isDevelopmentFixture: true },
  { id: 'fixture-men-6', slug: 'fine-knit-polo', name: 'Development Fixture — Fine Knit Polo', price: 'EUR 110', image: heroImage, imageAlt: 'Development fixture fine knit polo', collection: 'men', categories: ['clothing', 'knitwear'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
  { id: 'fixture-men-7', slug: 'minimal-leather-shoe', name: 'Development Fixture — Leather Shoe', price: 'EUR 220', image: heroImage, imageAlt: 'Development fixture leather shoe', collection: 'men', categories: ['shoes'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-8', slug: 'editorial-accessory', name: 'Development Fixture — Leather Accessory', price: 'EUR 85', image: heroImage, imageAlt: 'Development fixture leather accessory', collection: 'men', categories: ['accessories'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
]

const womenProducts: Product[] = [
  { id: 'fixture-women-1', slug: 'modern-evening-dress', name: 'Development Fixture — Evening Dress', price: 'EUR 240', image: heroImage, secondaryImage: heroImage, imageAlt: 'Development fixture evening dress', collection: 'women', categories: ['new-arrivals', 'clothing', 'dresses'], colors: [{ name: 'Black', hex: '#171717' }, { name: 'Sand', hex: '#C5B8A5' }], badge: 'NEW', isDevelopmentFixture: true },
  { id: 'fixture-women-2', slug: 'refined-silk-top', name: 'Development Fixture — Silk Top', price: 'EUR 130', image: heroImage, imageAlt: 'Development fixture silk top', collection: 'women', categories: ['new-arrivals', 'clothing', 'tops'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
  { id: 'fixture-women-3', slug: 'minimal-shirt', name: 'Development Fixture — Minimal Shirt', price: 'EUR 145', image: heroImage, imageAlt: 'Development fixture minimal shirt', collection: 'women', categories: ['clothing', 'shirts'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-women-4', slug: 'tailored-wide-trouser', name: 'Development Fixture — Wide Trouser', price: 'EUR 175', image: heroImage, imageAlt: 'Development fixture wide trouser', collection: 'women', categories: ['clothing', 'trousers'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-women-5', slug: 'editorial-denim', name: 'Development Fixture — Denim Jean', price: 'EUR 150', image: heroImage, imageAlt: 'Development fixture denim jean', collection: 'women', categories: ['clothing', 'jeans'], colors: [{ name: 'Stone', hex: '#77736C' }], isDevelopmentFixture: true },
  { id: 'fixture-women-6', slug: 'structured-wool-coat', name: 'Development Fixture — Wool Coat', price: 'EUR 290', image: heroImage, imageAlt: 'Development fixture wool coat', collection: 'women', categories: ['clothing', 'jackets-coats'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-women-7', slug: 'modern-city-bag', name: 'Development Fixture — City Bag', price: 'EUR 210', image: heroImage, imageAlt: 'Development fixture city bag', collection: 'women', categories: ['bags'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-women-8', slug: 'refined-shoe', name: 'Development Fixture — Refined Shoe', price: 'EUR 195', image: heroImage, imageAlt: 'Development fixture refined shoe', collection: 'women', categories: ['shoes'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
]

export interface CatalogPage {
  items: Product[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface CatalogRepository {
  getCollectionPage(collection: CollectionKey, category: CategorySlug | undefined, page: number, pageSize: number): Promise<CatalogPage>
  getProductDetail(slug: string): Promise<ProductDetailResult | undefined>
}

function resolveSizeScale(categories: CategorySlug[]): SizeScale {
  if (categories.includes('shoes')) return 'numeric-eu'
  if (categories.includes('accessories') || categories.includes('bags')) return 'one-size'
  return 'letter'
}

function sizesForScale(scale: SizeScale): string[] {
  if (scale === 'numeric-eu') return [...NUMERIC_EU_SIZES]
  if (scale === 'one-size') return [...ONE_SIZE]
  return [...LETTER_SIZES]
}

function fixtureGalleryAlt(name: string, view: string): string {
  return `Development fixture imagery — ${view} view placeholder for ${name}. Sample image, not SEMFA inventory.`
}

function slugPart(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function withFixtureDetails(product: Product): ProductDetail {
  const sizeScale = resolveSizeScale(product.categories)
  const sizes = sizesForScale(sizeScale)
  const colorNames = product.colors.map((color) => color.name)
  const variants: ProductVariantRef[] = []
  colorNames.forEach((color, colorIndex) => {
    sizes.forEach((size, sizeIndex) => {
      const unavailable = colorIndex === colorNames.length - 1 && sizeIndex === sizes.length - 1 && sizes.length > 1
      variants.push({
        id: `${product.id}-${slugPart(color)}-${slugPart(size)}`,
        color,
        size,
        availability: unavailable ? 'unavailable' : 'available',
        ...(colorIndex === 0 ? { stock: 3 } : {}),
      })
    })
  })
  const images: ProductImage[] = [
    { url: product.image, alt: fixtureGalleryAlt(product.name, 'front'), view: 'front' },
    { url: product.secondaryImage ?? product.image, alt: fixtureGalleryAlt(product.name, 'back'), view: 'back' },
    { url: heroImage, alt: fixtureGalleryAlt(product.name, 'side'), view: 'side' },
    { url: heroImage, alt: fixtureGalleryAlt(product.name, 'fabric detail'), view: 'detail' },
  ]
  if (colorNames[0]) {
    images.push({ url: product.image, alt: fixtureGalleryAlt(product.name, 'model'), view: 'model', color: colorNames[0] })
  }
  return {
    ...product,
    sizeScale,
    sizes,
    variants,
    images,
    content: {
      description: `Development fixture product record for ${product.name}. Verified editorial product copy is not configured for fixture data.`,
    },
    relatedSlugs: [],
  }
}

const allFixtureDetails: ProductDetail[] = [...menProducts, ...womenProducts].map(withFixtureDetails)

for (const detail of allFixtureDetails) {
  const sameCollection = allFixtureDetails.filter((other) => other.collection === detail.collection && other.slug !== detail.slug)
  const sharingCategory = sameCollection.filter((other) => other.categories.some((category) => detail.categories.includes(category)))
  const related = (sharingCategory.length > 0 ? sharingCategory : sameCollection).slice(0, 4)
  detail.relatedSlugs = related.map((item) => item.slug)
}

function fixtureDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 180))
}

export const catalogRepository: CatalogRepository = {
  async getCollectionPage(collection, category, page, pageSize) {
    await fixtureDelay()
    const source = collection === 'men' ? menProducts : womenProducts
    const filtered = category
      ? source.filter((product) => product.categories.includes(category))
      : source
    const safePage = Math.max(1, page)
    const end = safePage * pageSize
    return {
      items: filtered.slice(0, end),
      total: filtered.length,
      page: safePage,
      pageSize,
      hasMore: end < filtered.length,
    }
  },

  async getProductDetail(slug) {
    await fixtureDelay()
    const product = allFixtureDetails.find((item) => item.slug === slug)
    if (!product) return undefined
    const related = product.relatedSlugs
      .map((relatedSlug) => allFixtureDetails.find((item) => item.slug === relatedSlug))
      .filter((item): item is ProductDetail => Boolean(item))
    return { product, related }
  },
}
