<script setup lang="ts">
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="mx-auto max-w-lg px-4 py-20 text-center" role="alert">
    <h3 class="text-2xl">Collection unavailable</h3>
    <p class="mt-3 text-sm leading-relaxed text-stone">The product fixtures could not be loaded. Please try again.</p>
    <button type="button" class="mt-6 min-h-11 border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory" @click="$emit('retry')">
      Retry
    </button>
  </div>
</template>
