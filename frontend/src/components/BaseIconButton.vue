<template>
  <button class="inline-flex h-11 w-11 items-center justify-center border border-sand bg-transparent text-black transition-colors hover:bg-black hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50" :aria-label="label" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string; disabled?: boolean }>()
</script>
