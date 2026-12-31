<script setup lang="ts">
import type { Product } from '../../types/catalog'
import ProductCard from './ProductCard.vue'

defineProps<{ products: Product[] }>()
</script>

<template>
  <div class="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6" data-testid="product-grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>
