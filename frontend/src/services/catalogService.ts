import { catalogRepository, type CatalogPage, type ProductDetailResult } from '../repositories/catalogRepository'
import { COLLECTION_PAGE_SIZE } from '../config/collections'
import type { CategorySlug, CollectionKey } from '../types/catalog'

export async function loadCollectionPage(
  collection: CollectionKey,
  category: CategorySlug | undefined,
  page = 1,
  pageSize = COLLECTION_PAGE_SIZE,
): Promise<CatalogPage> {
  return catalogRepository.getCollectionPage(collection, category, page, pageSize)
}

export async function loadProductDetail(slug: string): Promise<ProductDetailResult | undefined> {
  return catalogRepository.getProductDetail(slug)
}
