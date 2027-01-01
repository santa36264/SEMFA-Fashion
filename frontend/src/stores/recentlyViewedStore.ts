import { defineStore } from 'pinia'
import { loadRecentlyViewed, persistRecentlyViewed, RECENTLY_VIEWED_LIMIT } from '../services/recentlyViewedService'
import type { ProductDetail, RecentlyViewedEntry } from '../types/product'

interface RecentlyViewedState {
  entries: RecentlyViewedEntry[]
  hydrated: boolean
}

function toEntry(product: ProductDetail): RecentlyViewedEntry {
  return {
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.images[0]?.url ?? product.image,
    imageAlt: product.images[0]?.alt ?? product.imageAlt,
  }
}

export const useRecentlyViewedStore = defineStore('recentlyViewed', {
  state: (): RecentlyViewedState => ({
    entries: [],
    hydrated: false,
  }),
  actions: {
    hydrate() {
      if (import.meta.env.SSR || typeof window === 'undefined') return
      if (this.hydrated) return
      this.entries = loadRecentlyViewed()
      this.hydrated = true
    },
    record(product: ProductDetail) {
      if (import.meta.env.SSR || typeof window === 'undefined') return
      const entry = toEntry(product)
      const next = [entry, ...this.entries.filter((item) => item.slug !== entry.slug)].slice(0, RECENTLY_VIEWED_LIMIT)
      this.entries = next
      persistRecentlyViewed(next)
    },
  },
})
