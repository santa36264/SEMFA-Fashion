<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { X } from '@lucide/vue'
import type { SizeGuideDefinition } from '../../config/sizeGuides'

const props = defineProps<{
  open: boolean
  guide: SizeGuideDefinition
}>()

const emit = defineEmits<{
  close: []
}>()

const closeButton = ref<HTMLButtonElement | null>(null)
let previouslyFocused: HTMLElement | null = null

watch(
  () => props.open,
  async (open) => {
    if (!open) return
    if (typeof document !== 'undefined') {
      previouslyFocused = (document.activeElement as HTMLElement | null) ?? null
    }
    await nextTick()
    closeButton.value?.focus()
  },
)

function close() {
  previouslyFocused?.focus?.()
  previouslyFocused = null
  emit('close')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    close()
  }
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-30 flex items-center justify-center bg-black/60 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="`${guide.title} size guide`"
    @keydown="onKeydown"
  >
    <div class="relative w-full max-w-md border border-sand bg-ivory p-6 shadow-lg">
      <button
        ref="closeButton"
        type="button"
        class="absolute right-3 top-3 flex h-11 w-11 items-center justify-center border border-sand transition-colors hover:bg-black hover:text-ivory"
        aria-label="Close size guide"
        @click="close"
      >
        <X aria-hidden="true" :size="18" />
      </button>
      <h2 class="text-2xl">{{ guide.title }}</h2>
      <ul class="mt-4 flex flex-wrap gap-2">
        <li v-for="size in guide.sizeLabels" :key="size" class="min-h-10 border border-sand px-3 text-sm leading-10">
          {{ size }}
        </li>
      </ul>
      <p class="mt-4 text-sm leading-relaxed text-stone">{{ guide.measurementUnitNote }}</p>
      <p class="mt-2 text-sm leading-relaxed text-error">{{ guide.note }}</p>
    </div>
  </div>
</template>
