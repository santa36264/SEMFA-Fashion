import heroImage from '../assets/hero.png'
import type { CollectionConfig, CollectionKey } from '../types/catalog'

export const COLLECTION_PAGE_SIZE = 4

export const menCategories: CollectionConfig['categories'] = [
  { slug: 'new-arrivals', label: 'New Arrivals' },
  { slug: 'clothing', label: 'Clothing' },
  { slug: 'shirts', label: 'Shirts', parent: 'clothing' },
  { slug: 't-shirts', label: 'T-Shirts', parent: 'clothing' },
  { slug: 'trousers', label: 'Trousers', parent: 'clothing' },
  { slug: 'jeans', label: 'Jeans', parent: 'clothing' },
  { slug: 'jackets-coats', label: 'Jackets & Coats', parent: 'clothing' },
  { slug: 'knitwear', label: 'Knitwear', parent: 'clothing' },
  { slug: 'shoes', label: 'Shoes' },
  { slug: 'accessories', label: 'Accessories' },
]

export const womenCategories: CollectionConfig['categories'] = [
  { slug: 'new-arrivals', label: 'New Arrivals' },
  { slug: 'clothing', label: 'Clothing' },
  { slug: 'dresses', label: 'Dresses', parent: 'clothing' },
  { slug: 'tops', label: 'Tops', parent: 'clothing' },
  { slug: 'shirts', label: 'Shirts', parent: 'clothing' },
  { slug: 'trousers', label: 'Trousers', parent: 'clothing' },
  { slug: 'jeans', label: 'Jeans', parent: 'clothing' },
  { slug: 'skirts', label: 'Skirts', parent: 'clothing' },
  { slug: 'jackets-coats', label: 'Jackets & Coats', parent: 'clothing' },
  { slug: 'shoes', label: 'Shoes' },
  { slug: 'bags', label: 'Bags' },
  { slug: 'accessories', label: 'Accessories' },
]

export const collectionConfigs: Record<CollectionKey, CollectionConfig> = {
  men: {
    key: 'men',
    label: 'Men',
    title: "MEN'S COLLECTION",
    description: 'Explore modern menswear, from everyday essentials to carefully selected statement pieces.',
    hero: {
      headline: 'THE MODERN MAN.',
      supportingText: 'Discover refined essentials and contemporary pieces designed for modern expression.',
      image: heroImage,
      imageAlt: 'Contemporary menswear campaign from SEMFA Fashion',
      ctaLabel: 'SHOP MEN',
      ctaHref: '/men/new-arrivals',
    },
    editorial: {
      eyebrow: "MEN'S EDITORIAL",
      headline: 'BEYOND THE ESSENTIALS.',
      description: 'Explore the pieces that define contemporary menswear.',
      image: heroImage,
      imageAlt: 'Editorial menswear styling',
      ctaLabel: 'EXPLORE THE EDIT',
      ctaHref: '/men/clothing',
    },
    categories: menCategories,
  },
  women: {
    key: 'women',
    label: 'Women',
    title: "WOMEN'S COLLECTION",
    description: 'Discover contemporary womenswear combining refined details, modern silhouettes, and timeless expression.',
    hero: {
      headline: 'DEFINED BY ELEGANCE.',
      supportingText: 'Explore considered designs and expressive pieces that redefine modern style.',
      image: heroImage,
      imageAlt: 'Contemporary womenswear campaign from SEMFA Fashion',
      ctaLabel: 'SHOP WOMEN',
      ctaHref: '/women/new-arrivals',
    },
    editorial: {
      eyebrow: "WOMEN'S EDITORIAL",
      headline: 'AN EXPRESSION OF ELEGANCE.',
      description: 'Discover the details that make every look distinctive.',
      image: heroImage,
      imageAlt: 'Editorial womenswear styling',
      ctaLabel: 'EXPLORE THE EDIT',
      ctaHref: '/women/clothing',
    },
    categories: womenCategories,
  },
}

export function getCollectionConfig(collection: CollectionKey): CollectionConfig {
  return collectionConfigs[collection]
}
