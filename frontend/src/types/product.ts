import type { Product } from './catalog'

export type ProductImageView = 'front' | 'back' | 'side' | 'model' | 'detail'

export interface ProductImage {
  url: string
  alt: string
  view: ProductImageView
  color?: string
}

export type SizeScale = 'letter' | 'numeric-eu' | 'one-size'

export interface ProductVariantRef {
  id: string
  color: string
  size: string
  availability: 'available' | 'unavailable'
  stock?: number
}

export interface ProductSpecification {
  label: string
  value: string
}

export interface ProductContent {
  description?: string
  specifications?: ProductSpecification[]
  materials?: string[]
  care?: string[]
  deliveryNote?: string
  returnsNote?: string
}

export interface ProductDetail extends Product {
  sizeScale: SizeScale
  sizes: string[]
  variants: ProductVariantRef[]
  images: ProductImage[]
  content: ProductContent
  relatedSlugs: string[]
}

export interface ProductDetailResult {
  product: ProductDetail
  related: ProductDetail[]
}

export interface ProductSelectionPayload {
  productId: string
  slug: string
  name: string
  price: string
  color: string
  size: string
  quantity: number
  variantId: string
}

export type PurchaseTarget = 'cart' | 'wishlist'

export interface PurchaseActionOutcome {
  accepted: boolean
  reason: 'stage-06-pending' | 'invalid-selection'
}

export interface RecentlyViewedEntry {
  slug: string
  name: string
  price: string
  image: string
  imageAlt: string
}
