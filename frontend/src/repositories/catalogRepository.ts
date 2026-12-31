import heroImage from '../assets/hero.png'
import type { CategorySlug, CollectionKey, Product } from '../types/catalog'

const menProducts: Product[] = [
  { id: 'fixture-men-1', slug: 'modern-tailored-shirt', name: 'Development Fixture — Tailored Shirt', price: '€120', image: heroImage, secondaryImage: heroImage, imageAlt: 'Development fixture tailored shirt', collection: 'men', categories: ['new-arrivals', 'clothing', 'shirts'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }, { name: 'Black', hex: '#171717' }], badge: 'NEW', isDevelopmentFixture: true },
  { id: 'fixture-men-2', slug: 'relaxed-cotton-tee', name: 'Development Fixture — Cotton T-Shirt', price: '€60', image: heroImage, imageAlt: 'Development fixture cotton T-shirt', collection: 'men', categories: ['new-arrivals', 'clothing', 't-shirts'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-men-3', slug: 'modern-wool-trouser', name: 'Development Fixture — Wool Trouser', price: '€180', image: heroImage, imageAlt: 'Development fixture wool trouser', collection: 'men', categories: ['clothing', 'trousers'], colors: [{ name: 'Stone', hex: '#77736C' }, { name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-4', slug: 'structured-denim-jean', name: 'Development Fixture — Denim Jean', price: '€140', image: heroImage, imageAlt: 'Development fixture denim jean', collection: 'men', categories: ['clothing', 'jeans'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-5', slug: 'contemporary-city-jacket', name: 'Development Fixture — City Jacket', price: '€260', image: heroImage, imageAlt: 'Development fixture city jacket', collection: 'men', categories: ['clothing', 'jackets-coats'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], badge: 'LIMITED EDITION', isDevelopmentFixture: true },
  { id: 'fixture-men-6', slug: 'fine-knit-polo', name: 'Development Fixture — Fine Knit Polo', price: '€110', image: heroImage, imageAlt: 'Development fixture fine knit polo', collection: 'men', categories: ['clothing', 'knitwear'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
  { id: 'fixture-men-7', slug: 'minimal-leather-shoe', name: 'Development Fixture — Leather Shoe', price: '€220', image: heroImage, imageAlt: 'Development fixture leather shoe', collection: 'men', categories: ['shoes'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-men-8', slug: 'editorial-accessory', name: 'Development Fixture — Leather Accessory', price: '€85', image: heroImage, imageAlt: 'Development fixture leather accessory', collection: 'men', categories: ['accessories'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
]

const womenProducts: Product[] = [
  { id: 'fixture-women-1', slug: 'modern-evening-dress', name: 'Development Fixture — Evening Dress', price: '€240', image: heroImage, secondaryImage: heroImage, imageAlt: 'Development fixture evening dress', collection: 'women', categories: ['new-arrivals', 'clothing', 'dresses'], colors: [{ name: 'Black', hex: '#171717' }, { name: 'Sand', hex: '#C5B8A5' }], badge: 'NEW', isDevelopmentFixture: true },
  { id: 'fixture-women-2', slug: 'refined-silk-top', name: 'Development Fixture — Silk Top', price: '€130', image: heroImage, imageAlt: 'Development fixture silk top', collection: 'women', categories: ['new-arrivals', 'clothing', 'tops'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
  { id: 'fixture-women-3', slug: 'minimal-shirt', name: 'Development Fixture — Minimal Shirt', price: '€145', image: heroImage, imageAlt: 'Development fixture minimal shirt', collection: 'women', categories: ['clothing', 'shirts'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-women-4', slug: 'tailored-wide-trouser', name: 'Development Fixture — Wide Trouser', price: '€175', image: heroImage, imageAlt: 'Development fixture wide trouser', collection: 'women', categories: ['clothing', 'trousers'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-women-5', slug: 'editorial-denim', name: 'Development Fixture — Denim Jean', price: '€150', image: heroImage, imageAlt: 'Development fixture denim jean', collection: 'women', categories: ['clothing', 'jeans'], colors: [{ name: 'Stone', hex: '#77736C' }], isDevelopmentFixture: true },
  { id: 'fixture-women-6', slug: 'structured-wool-coat', name: 'Development Fixture — Wool Coat', price: '€290', image: heroImage, imageAlt: 'Development fixture wool coat', collection: 'women', categories: ['clothing', 'jackets-coats'], colors: [{ name: 'Sand', hex: '#C5B8A5' }], isDevelopmentFixture: true },
  { id: 'fixture-women-7', slug: 'modern-city-bag', name: 'Development Fixture — City Bag', price: '€210', image: heroImage, imageAlt: 'Development fixture city bag', collection: 'women', categories: ['bags'], colors: [{ name: 'Black', hex: '#171717' }], isDevelopmentFixture: true },
  { id: 'fixture-women-8', slug: 'refined-shoe', name: 'Development Fixture — Refined Shoe', price: '€195', image: heroImage, imageAlt: 'Development fixture refined shoe', collection: 'women', categories: ['shoes'], colors: [{ name: 'Ivory', hex: '#F5F2EC' }], isDevelopmentFixture: true },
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
}

export const catalogRepository: CatalogRepository = {
  async getCollectionPage(collection, category, page, pageSize) {
    await new Promise((resolve) => setTimeout(resolve, 180))
    const source = collection === 'men' ? menProducts : womenProducts
    const filtered = category
      ? source.filter((product) => product.categories.includes(category))
      : source
    const safePage = Math.max(1, page)
    const start = 0
    const end = safePage * pageSize
    return {
      items: filtered.slice(start, end),
      total: filtered.length,
      page: safePage,
      pageSize,
      hasMore: end < filtered.length,
    }
  },
}
