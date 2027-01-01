import { defineStore } from 'pinia'
import { loadProductDetail } from '../services/catalogService'
import type { ProductDetail } from '../types/product'

interface ProductState {
  key: string
  slug: string
  product: ProductDetail | null
  related: ProductDetail[]
  loading: boolean
  error: boolean
  notFound: boolean
}

export const useProductStore = defineStore('product', {
  state: (): ProductState => ({
    key: '',
    slug: '',
    product: null,
    related: [],
    loading: false,
    error: false,
    notFound: false,
  }),
  actions: {
    async load(slug: string) {
      const key = `product|${slug}`
      if (this.key === key && this.product) return
      this.loading = true
      this.error = false
      this.notFound = false
      this.key = key
      this.slug = slug
      try {
        const result = await loadProductDetail(slug)
        if (!result) {
          this.notFound = true
          this.product = null
          this.related = []
        } else {
          this.product = result.product
          this.related = result.related
        }
      } catch {
        this.error = true
        this.product = null
        this.related = []
        this.notFound = false
      } finally {
        this.loading = false
      }
    },
  },
})
