<script setup lang="ts">
defineProps<{ productCount: number }>()
</script>

<template>
  <div class="mx-auto flex min-h-14 max-w-[1536px] items-center justify-between border-y border-sand/60 px-4 sm:px-6 lg:px-8" aria-label="Collection listing controls">
    <p class="text-xs uppercase tracking-[0.14em] text-stone">{{ productCount }} development fixtures</p>
    <div class="flex items-center gap-2">
      <button
        type="button"
        disabled
        class="min-h-11 border border-sand px-3 text-xs uppercase tracking-[0.12em] text-stone disabled:cursor-not-allowed disabled:opacity-60"
        title="Advanced filters are available in Stage 05"
      >
        Filter
      </button>
      <button
        type="button"
        disabled
        class="min-h-11 border border-sand px-3 text-xs uppercase tracking-[0.12em] text-stone disabled:cursor-not-allowed disabled:opacity-60"
        title="Sorting is available in Stage 05"
      >
        Sort
      </button>
    </div>
  </div>
</template>
