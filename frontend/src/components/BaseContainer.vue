<template>
  <div class="mx-auto w-full px-4 sm:px-6 lg:px-8" :class="[size === 'sm' ? 'max-w-[640px]' : size === 'md' ? 'max-w-[768px]' : size === 'lg' ? 'max-w-[1024px]' : 'max-w-[1536px]']">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ size?: 'sm' | 'md' | 'lg' | 'xl' }>()
</script>
