<template>
  <span class="badge" :class="`badge--${variant}`"><slot /></span>
</template>

<script setup lang="ts">
defineProps<{ variant?: 'new' | 'bestseller' | 'limited' | 'sale' }>()
</script>

<style scoped>
.badge { display: inline-block; font-family: var(--font-body); font-size: 0.6875rem; letter-spacing: var(--letter-spacing-wide); text-transform: uppercase; padding: 2px 8px; border-radius: var(--radius-sm); border: 1px solid var(--color-border); color: var(--color-text); background: var(--color-surface); }
.badge--sale { background: var(--color-error); color: var(--color-ivory); border-color: var(--color-error); }
.badge--new { background: var(--color-black); color: var(--color-ivory); border-color: var(--color-black); }
</style>