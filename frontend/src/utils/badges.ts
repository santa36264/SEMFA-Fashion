import type { Product } from '../types/catalog'

export type BadgeVariant = 'new' | 'bestseller' | 'limited' | 'sale'

const badgeVariantByLabel: Record<NonNullable<Product['badge']>, BadgeVariant> = {
  NEW: 'new',
  BESTSELLER: 'bestseller',
  'LIMITED EDITION': 'limited',
  SALE: 'sale',
}

export function resolveBadgeVariant(badge: Product['badge']): BadgeVariant | undefined {
  return badge ? badgeVariantByLabel[badge] : undefined
}
