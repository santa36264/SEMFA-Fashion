import { catalogRepository, type CatalogPage } from '../repositories/catalogRepository'
import type { CategorySlug, CollectionKey } from '../types/catalog'

export async function loadCollectionPage(
  collection: CollectionKey,
  category: CategorySlug | undefined,
  page = 1,
  pageSize = 8,
): Promise<CatalogPage> {
  return catalogRepository.getCollectionPage(collection, category, page, pageSize)
}
