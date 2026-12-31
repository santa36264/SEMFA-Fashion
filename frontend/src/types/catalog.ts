export type CollectionKey = 'men' | 'women'

export type CategorySlug =
  | 'new-arrivals'
  | 'clothing'
  | 'shirts'
  | 't-shirts'
  | 'trousers'
  | 'jeans'
  | 'jackets-coats'
  | 'knitwear'
  | 'dresses'
  | 'tops'
  | 'skirts'
  | 'shoes'
  | 'bags'
  | 'accessories'

export interface CollectionCategory {
  slug: CategorySlug
  label: string
  parent?: 'clothing'
}

export interface CollectionConfig {
  key: CollectionKey
  label: string
  title: string
  description: string
  hero: {
    headline: string
    supportingText: string
    image: string
    mobileImage?: string
    imageAlt: string
    ctaLabel: string
    ctaHref: string
  }
  editorial: {
    eyebrow: string
    headline: string
    description: string
    image: string
    imageAlt: string
    ctaLabel: string
    ctaHref: string
  }
  categories: CollectionCategory[]
}

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  slug: string
  name: string
  price: string
  originalPrice?: string
  image: string
  secondaryImage?: string
  imageAlt: string
  collection: CollectionKey
  categories: CategorySlug[]
  colors: ProductColor[]
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED EDITION' | 'SALE'
  isDevelopmentFixture: true
}
