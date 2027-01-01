<script setup lang="ts">
import BaseBadge from '../BaseBadge.vue'
import { resolveBadgeVariant } from '../../utils/badges'
import type { ProductDetail } from '../../types/product'

withDefaults(
  defineProps<{
    product: ProductDetail
    categoryLabel?: string
    selectedColor?: string
    selectedSize?: string
    availabilityText?: string
    availabilityUnavailable?: boolean
  }>(),
  {
    categoryLabel: undefined,
    selectedColor: undefined,
    selectedSize: undefined,
    availabilityText: undefined,
    availabilityUnavailable: false,
  },
)
</script>

<template>
  <div class="flex flex-col gap-4">
    <div>
      <p v-if="categoryLabel" class="text-xs uppercase tracking-[0.18em] text-stone">{{ categoryLabel }}</p>
      <h1 class="mt-2 text-3xl leading-tight sm:text-4xl">{{ product.name }}</h1>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <div class="flex items-baseline gap-2 text-lg">
        <span>{{ product.price }}</span>
        <span v-if="product.originalPrice" class="text-sm text-stone line-through">{{ product.originalPrice }}</span>
      </div>
      <BaseBadge v-if="product.badge" :variant="resolveBadgeVariant(product.badge)">{{ product.badge }}</BaseBadge>
    </div>

    <dl v-if="selectedColor || selectedSize || availabilityText" class="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 sm:gap-x-6">
      <div v-if="selectedColor" class="flex items-baseline justify-between gap-4 border-b border-sand/60 pb-2">
        <dt class="text-xs uppercase tracking-[0.14em] text-stone">Color</dt>
        <dd>{{ selectedColor }}</dd>
      </div>
      <div v-if="selectedSize" class="flex items-baseline justify-between gap-4 border-b border-sand/60 pb-2">
        <dt class="text-xs uppercase tracking-[0.14em] text-stone">Size</dt>
        <dd>{{ selectedSize }}</dd>
      </div>
      <div v-if="availabilityText" class="flex items-baseline justify-between gap-4 border-b border-sand/60 pb-2 sm:col-span-2">
        <dt class="text-xs uppercase tracking-[0.14em] text-stone">Availability</dt>
        <dd :class="availabilityUnavailable ? 'text-error' : 'text-success'">{{ availabilityText }}</dd>
      </div>
    </dl>
  </div>
</template>
