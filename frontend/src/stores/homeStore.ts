import { defineStore } from 'pinia'
import { loadCollectionPage } from '../services/catalogService'
import type { Product } from '../types/catalog'

interface HomeState {
  key: string
  newArrivals: Product[]
  loading: boolean
  error: boolean
}

function interleave(first: Product[], second: Product[]): Product[] {
  const merged: Product[] = []
  const length = Math.max(first.length, second.length)
  for (let index = 0; index < length; index += 1) {
    if (first[index]) merged.push(first[index])
    if (second[index]) merged.push(second[index])
  }
  return merged
}

export const useHomeStore = defineStore('home', {
  state: (): HomeState => ({
    key: '',
    newArrivals: [],
    loading: false,
    error: false,
  }),
  actions: {
    async loadNewArrivals() {
      const key = 'home|new-arrivals'
      if (this.key === key && this.newArrivals.length > 0) return
      this.loading = true
      this.error = false
      this.key = key
      try {
        const [men, women] = await Promise.all([
          loadCollectionPage('men', 'new-arrivals', 1, 4),
          loadCollectionPage('women', 'new-arrivals', 1, 4),
        ])
        this.newArrivals = interleave(men.items, women.items).slice(0, 4)
      } catch {
        this.error = true
        this.newArrivals = []
      } finally {
        this.loading = false
      }
    },
  },
})
