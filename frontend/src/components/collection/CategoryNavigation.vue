<script setup lang="ts">
import type { CollectionConfig, CollectionCategory } from '../../types/catalog'

defineProps<{
  collection: CollectionConfig
  activeCategory?: CollectionCategory
}>()
</script>

<template>
  <nav aria-label="Product categories" class="border-b border-sand/60">
    <ul class="mx-auto flex max-w-[1536px] overflow-x-auto px-4 sm:px-6 lg:px-8">
      <li class="shrink-0">
        <RouterLink
          :to="`/${collection.key}`"
          :aria-current="!activeCategory ? 'page' : undefined"
          class="flex min-h-14 items-center whitespace-nowrap border-b-2 px-4 text-xs uppercase tracking-[0.14em] transition-colors first:pl-0 hover:text-stone focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black sm:px-5"
          :class="!activeCategory ? 'border-black text-black' : 'border-transparent text-stone'"
        >
          All
        </RouterLink>
      </li>
      <li v-for="category in collection.categories" :key="category.slug" class="shrink-0">
        <RouterLink
          :to="`/${collection.key}/${category.slug}`"
          :aria-current="activeCategory?.slug === category.slug ? 'page' : undefined"
          class="flex min-h-14 items-center whitespace-nowrap border-b-2 px-4 text-xs uppercase tracking-[0.14em] transition-colors hover:text-stone focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black sm:px-5"
          :class="activeCategory?.slug === category.slug ? 'border-black text-black' : 'border-transparent text-stone'"
        >
          {{ category.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
