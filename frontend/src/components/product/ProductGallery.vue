<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, X } from '@lucide/vue'
import type { ProductImage } from '../../types/product'

const props = defineProps<{
  images: ProductImage[]
  selectedColor?: string
}>()

const activeIndex = ref(0)
const enlarged = ref(false)
const closeButton = ref<HTMLButtonElement | null>(null)
const mainImageButton = ref<HTMLButtonElement | null>(null)
let previouslyFocused: HTMLElement | null = null

const visibleImages = computed(() =>
  props.images.filter((image) => !image.color || !props.selectedColor || image.color === props.selectedColor),
)

watch(
  () => [props.selectedColor, visibleImages.value.length] as const,
  () => {
    activeIndex.value = 0
  },
)

const activeImage = computed(() => visibleImages.value[activeIndex.value])

function step(delta: number) {
  const next = activeIndex.value + delta
  if (next >= 0 && next < visibleImages.value.length) {
    activeIndex.value = next
  }
}

function selectImage(index: number) {
  activeIndex.value = index
}

async function openEnlarged() {
  if (typeof document !== 'undefined') {
    previouslyFocused = (document.activeElement as HTMLElement | null) ?? null
  }
  enlarged.value = true
  await nextTick()
  closeButton.value?.focus()
}

function closeEnlarged() {
  enlarged.value = false
  previouslyFocused?.focus?.()
  previouslyFocused = null
}

function onDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeEnlarged()
  }
}
</script>

<template>
  <section aria-label="Product gallery" class="flex flex-col gap-3">
    <div class="relative aspect-[3/4] w-full overflow-hidden bg-ivory">
      <button
        v-if="activeImage"
        ref="mainImageButton"
        type="button"
        class="group/main block h-full w-full cursor-zoom-in"
        aria-label="Open enlarged product image view"
        @click="openEnlarged"
      >
        <img
          :src="activeImage.url"
          :alt="activeImage.alt"
          class="h-full w-full object-cover"
          fetchpriority="high"
        />
      </button>
      <button
        type="button"
        class="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-black/20 bg-ivory text-black transition-colors hover:bg-black hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="activeIndex === 0"
        aria-label="View previous product image"
        @click="step(-1)"
      >
        <ChevronLeft aria-hidden="true" :size="18" />
      </button>
      <button
        type="button"
        class="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-black/20 bg-ivory text-black transition-colors hover:bg-black hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="activeIndex >= visibleImages.length - 1"
        aria-label="View next product image"
        @click="step(1)"
      >
        <ChevronRight aria-hidden="true" :size="18" />
      </button>
    </div>

    <ul class="flex w-full min-w-0 gap-2 overflow-x-auto pb-1" aria-label="Product image thumbnails">
      <li v-for="(image, index) in visibleImages" :key="`${image.view}-${index}`" class="shrink-0">
        <button
          type="button"
          class="block h-20 w-16 overflow-hidden border transition-colors"
          :class="index === activeIndex ? 'border-black' : 'border-transparent hover:border-stone'"
          :aria-pressed="index === activeIndex ? 'true' : 'false'"
          :aria-label="`Show ${image.view} view`"
          @click="selectImage(index)"
        >
          <img :src="image.url" :alt="image.alt" class="h-full w-full object-cover" loading="lazy" />
        </button>
      </li>
    </ul>

    <p class="text-xs text-stone">Development fixture imagery — sample visuals, not SEMFA inventory.</p>

    <div
      v-if="enlarged && activeImage"
      class="fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged product image"
      @keydown="onDialogKeydown"
    >
      <button
        ref="closeButton"
        type="button"
        class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-ivory/60 text-ivory transition-colors hover:bg-ivory hover:text-black"
        aria-label="Close enlarged image view"
        @click="closeEnlarged"
      >
        <X aria-hidden="true" :size="20" />
      </button>
      <img
        :src="activeImage.url"
        :alt="activeImage.alt"
        class="max-h-[85vh] w-auto max-w-full object-contain"
      />
    </div>
  </section>
</template>
