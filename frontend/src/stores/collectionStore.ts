import { defineStore } from 'pinia'
import type { CategorySlug, CollectionKey, Product } from '../types/catalog'
import { loadCollectionPage } from '../services/catalogService'

interface CollectionState {
  key: string
  items: Product[]
  total: number
  hasMore: boolean
  loading: boolean
  error: boolean
}

export const useCollectionStore = defineStore('collection', {
  state: (): CollectionState => ({
    key: '',
    items: [],
    total: 0,
    hasMore: false,
    loading: false,
    error: false,
  }),
  actions: {
    async load(collection: CollectionKey, category: CategorySlug | undefined, page: number, pageSize: number) {
      const key = `${collection}|${category ?? 'all'}|${page}|${pageSize}`
      if (this.key === key && this.items.length > 0) return
      this.loading = true
      this.error = false
      this.key = key
      try {
        const result = await loadCollectionPage(collection, category, page, pageSize)
        this.items = result.items
        this.total = result.total
        this.hasMore = result.hasMore
      } catch {
        this.error = true
        this.items = []
        this.total = 0
        this.hasMore = false
      } finally {
        this.loading = false
      }
    },
  },
})
