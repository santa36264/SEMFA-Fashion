<script setup lang="ts">
import ProductGrid from '../collection/ProductGrid.vue'
import type { ProductDetail } from '../../types/product'

defineProps<{
  products: ProductDetail[]
}>()
</script>

<template>
  <section v-if="products.length > 0" aria-labelledby="related-products-title" class="mx-auto max-w-[1536px] px-4 py-12 sm:px-6 lg:px-8">
    <h2 id="related-products-title" class="text-2xl">You may also like</h2>
    <p class="mt-2 text-sm text-stone">Development fixtures from the same collection context.</p>
    <div class="mt-8">
      <ProductGrid :products="products" />
    </div>
  </section>
</template>
