<script setup lang="ts">
import type { CollectionConfig } from '../../types/catalog'

defineProps<{ config: CollectionConfig; categoryName?: string; productCount: number }>()
</script>

<template>
  <header class="mx-auto max-w-[1536px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
    <p class="text-xs uppercase tracking-[0.18em] text-stone">{{ categoryName ? `${config.label} / ${categoryName}` : 'Collection' }}</p>
    <div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 class="m-0 text-3xl leading-tight sm:text-4xl">{{ categoryName?.toUpperCase() || config.title }}</h2>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">{{ config.description }}</p>
      </div>
      <p class="shrink-0 text-xs uppercase tracking-[0.14em] text-stone">{{ productCount }} development fixtures</p>
    </div>
  </header>
</template>
