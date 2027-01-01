<template>
  <span class="inline-flex flex-col items-start leading-none" :aria-label="label">
    <span class="font-heading text-2xl font-medium tracking-[0.18em] text-black">SEMFA</span>
    <span v-if="showTagline" class="mt-1 font-body text-[0.625rem] tracking-[0.08em] text-stone">THE ART OF MODERN STYLE.</span>
  </span>
</template>

<script setup lang="ts">
defineProps<{
  showTagline?: boolean
  label?: string
}>()
</script>
