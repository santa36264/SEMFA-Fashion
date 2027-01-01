<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import type { ProductDetail, ProductSpecification } from '../../types/product'

withDefaults(
  defineProps<{
    product: ProductDetail
    specifications?: ProductSpecification[]
  }>(),
  { specifications: undefined },
)

const accordions = [
  {
    key: 'details',
    title: 'Product details',
    available: (product: ProductDetail, specs?: ProductSpecification[]) => Boolean(specs && specs.length > 0),
    kind: 'specifications' as const,
  },
  {
    key: 'materials',
    title: 'Materials',
    available: (product: ProductDetail) => Boolean(product.content.materials && product.content.materials.length > 0),
    kind: 'materials' as const,
  },
  {
    key: 'care',
    title: 'Care instructions',
    available: (product: ProductDetail) => Boolean(product.content.care && product.content.care.length > 0),
    kind: 'care' as const,
  },
  {
    key: 'delivery',
    title: 'Delivery information',
    available: (product: ProductDetail) => Boolean(product.content.deliveryNote),
    kind: 'delivery' as const,
  },
  {
    key: 'returns',
    title: 'Returns information',
    available: (product: ProductDetail) => Boolean(product.content.returnsNote),
    kind: 'returns' as const,
  },
]
</script>

<template>
  <div class="flex flex-col gap-6">
    <section v-if="product.content.description" aria-labelledby="product-description-title">
      <h2 id="product-description-title" class="text-xs uppercase tracking-[0.18em] text-stone">Description</h2>
      <p class="mt-3 max-w-3xl text-sm leading-relaxed text-stone">{{ product.content.description }}</p>
    </section>

    <section aria-label="Additional product information">
      <details
        v-for="section in accordions.filter((item) => item.available(product, specifications))"
        :key="section.key"
        class="group border-b border-sand/60"
      >
        <summary class="flex min-h-14 cursor-pointer list-none items-center justify-between text-xs uppercase tracking-[0.14em]">
          {{ section.title }}
          <ChevronDown aria-hidden="true" :size="16" class="transition-transform group-open:rotate-180" />
        </summary>
        <div class="pb-6">
          <dl v-if="section.kind === 'specifications'" class="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-6">
            <div
              v-for="spec in specifications"
              :key="spec.label"
              class="flex items-baseline justify-between gap-4 border-b border-sand/60 pb-2 text-sm"
            >
              <dt class="text-xs uppercase tracking-[0.14em] text-stone">{{ spec.label }}</dt>
              <dd>{{ spec.value }}</dd>
            </div>
          </dl>
          <ul v-else-if="section.kind === 'materials' || section.kind === 'care'" class="flex flex-col gap-2 text-sm text-stone">
            <li v-for="entry in section.kind === 'materials' ? product.content.materials : product.content.care" :key="entry">
              {{ entry }}
            </li>
          </ul>
          <p v-else class="text-sm leading-relaxed text-stone">
            {{ section.kind === 'delivery' ? product.content.deliveryNote : product.content.returnsNote }}
          </p>
        </div>
      </details>
    </section>
  </div>
</template>
