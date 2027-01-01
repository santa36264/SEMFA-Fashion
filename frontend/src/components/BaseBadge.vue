<template>
  <span
    class="inline-block border px-2 py-0.5 font-body text-[0.6875rem] uppercase tracking-[0.08em]"
    :class="variant === 'sale'
      ? 'border-error bg-error text-ivory'
      : variant === 'new'
        ? 'border-black bg-black text-ivory'
        : 'border-sand bg-ivory text-black'"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
defineProps<{ variant?: 'new' | 'bestseller' | 'limited' | 'sale' }>()
</script>
