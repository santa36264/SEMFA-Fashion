<template>
  <article class="group relative min-w-0">
    <RouterLink :to="`/products/${product.slug}`" class="block" :aria-label="`View ${product.name}`">
      <div class="relative aspect-[3/4] overflow-hidden bg-ivory">
        <img :src="product.image" :alt="product.imageAlt" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
        <img v-if="product.secondaryImage" :src="product.secondaryImage" :alt="''" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" loading="lazy" />
        <BaseBadge v-if="product.badge" :variant="badgeVariant" class="absolute left-2 top-2">
          {{ product.badge }}
        </BaseBadge>
      </div>
      <div class="mt-3">
        <h3 class="m-0 text-sm font-medium leading-snug">{{ product.name }}</h3>
        <div class="mt-1 flex items-baseline gap-2 text-sm">
          <span>{{ product.price }}</span>
          <span v-if="product.originalPrice" class="text-stone line-through">{{ product.originalPrice }}</span>
        </div>
        <div v-if="product.colors.length" class="mt-2">
          <span class="sr-only">Available development colors: {{ colorNames }}</span>
          <ul class="flex list-none items-center gap-1.5" aria-hidden="true">
            <li
              v-for="color in product.colors"
              :key="color.name"
              class="h-3 w-3 rounded-full border border-stone/50"
              :style="{ backgroundColor: color.hex }"
              :title="color.name"
            />
          </ul>
        </div>
      </div>
    </RouterLink>
    <button
      type="button"
      disabled
      class="absolute bottom-[5.75rem] right-2 flex h-11 w-11 items-center justify-center border border-black/20 bg-ivory text-black opacity-100 transition-opacity disabled:cursor-not-allowed md:opacity-0 md:group-hover:opacity-100"
      aria-label="Wishlist is available in Stage 06"
      title="Wishlist is available in Stage 06"
    >
      <Heart aria-hidden="true" :size="18" />
    </button>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Heart } from '@lucide/vue'
import BaseBadge from '../BaseBadge.vue'
import type { Product } from '../../types/catalog'

const props = defineProps<{ product: Product }>()

const badgeVariants = {
  NEW: 'new',
  BESTSELLER: 'bestseller',
  'LIMITED EDITION': 'limited',
  SALE: 'sale',
} as const

const badgeVariant = computed(() => (props.product.badge ? badgeVariants[props.product.badge] : undefined))
const colorNames = computed(() => props.product.colors.map((color) => color.name).join(', '))
</script>