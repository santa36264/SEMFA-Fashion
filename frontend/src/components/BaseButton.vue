<template>
  <button
    class="inline-flex min-h-11 items-center justify-center gap-2 border px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
    :class="[
      variant === 'secondary'
        ? 'border-black bg-transparent text-black hover:bg-black hover:text-ivory'
        : variant === 'text'
          ? 'border-transparent bg-transparent px-0 text-black underline underline-offset-4'
          : 'border-black bg-black text-ivory hover:border-stone hover:bg-stone',
      { 'cursor-not-allowed opacity-50': disabled || loading },
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading"
  >
    <span v-if="loading" class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'text'
  disabled?: boolean
  loading?: boolean
}>()
</script>
