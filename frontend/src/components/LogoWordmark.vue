<template>
  <span class="logo-wordmark" :aria-label="label">
    <span class="logo-text">SEMFA</span>
    <span v-if="showTagline" class="logo-tagline">THE ART OF MODERN STYLE.</span>
  </span>
</template>

<script setup lang="ts">
defineProps<{
  showTagline?: boolean
  label?: string
}>()
</script>

<style scoped>
.logo-wordmark { display: inline-flex; flex-direction: column; align-items: flex-start; line-height: 1; }
.logo-text { font-family: var(--font-heading); font-weight: var(--font-weight-medium); letter-spacing: var(--letter-spacing-wider); font-size: 1.5rem; color: var(--color-text); }
.logo-tagline { font-family: var(--font-body); font-size: 0.625rem; letter-spacing: var(--letter-spacing-wide); color: var(--color-text-muted); margin-top: 0.25rem; }
</style>