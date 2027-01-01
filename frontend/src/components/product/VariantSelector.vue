<script setup lang="ts">
import { computed } from 'vue'
import type { ProductDetail, ProductVariantRef } from '../../types/product'

const props = defineProps<{
  product: ProductDetail
  selectedColor?: string
  selectedSize?: string
}>()

const emit = defineEmits<{
  'update:color': [color: string]
  'update:size': [size: string]
  'open-size-guide': []
}>()

function variantFor(size: string): ProductVariantRef | undefined {
  return props.product.variants.find((variant) => variant.color === props.selectedColor && variant.size === size)
}

const sizeStates = computed(() =>
  props.product.sizes.map((size) => {
    const variant = variantFor(size)
    return {
      size,
      disabled: !variant || variant.availability === 'unavailable',
      unavailableTitle: variant && variant.availability === 'unavailable' ? 'Unavailable for this color' : undefined,
    }
  }),
)

function selectColor(color: string) {
  emit('update:color', color)
}

function selectSize(size: string) {
  emit('update:size', size)
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <fieldset>
      <legend class="text-xs uppercase tracking-[0.14em] text-stone">Color</legend>
      <ul class="mt-3 flex flex-wrap gap-3">
        <li v-for="color in product.colors" :key="color.name">
          <button
            type="button"
            class="flex min-h-11 items-center gap-2 border px-3 transition-colors"
            :class="selectedColor === color.name ? 'border-black bg-black/5' : 'border-sand hover:border-black'"
            :aria-pressed="selectedColor === color.name ? 'true' : 'false'"
            :aria-label="`Select color ${color.name}`"
            @click="selectColor(color.name)"
          >
            <span class="h-4 w-4 rounded-full border border-stone/50" :style="{ backgroundColor: color.hex }" aria-hidden="true" />
            <span class="text-sm">{{ color.name }}</span>
          </button>
        </li>
      </ul>
    </fieldset>

    <fieldset>
      <div class="flex items-center justify-between">
        <legend class="text-xs uppercase tracking-[0.14em] text-stone">Size</legend>
        <button
          type="button"
          class="min-h-11 text-xs uppercase tracking-[0.14em] underline underline-offset-4 transition-colors hover:text-stone"
          @click="emit('open-size-guide')"
        >
          Size guide
        </button>
      </div>
      <ul class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
        <li v-for="state in sizeStates" :key="state.size">
          <button
            type="button"
            class="min-h-11 w-full border text-sm transition-colors"
            :class="[
              selectedSize === state.size ? 'border-black bg-black text-ivory' : 'border-sand hover:border-black',
              state.disabled ? 'cursor-not-allowed border-sand/60 text-stone line-through opacity-50' : '',
            ]"
            :disabled="state.disabled"
            :aria-pressed="selectedSize === state.size ? 'true' : 'false'"
            :title="state.unavailableTitle"
            :aria-label="state.disabled ? `Size ${state.size} unavailable for this color` : `Select size ${state.size}`"
            @click="selectSize(state.size)"
          >
            {{ state.size }}
          </button>
        </li>
      </ul>
    </fieldset>
  </div>
</template>
