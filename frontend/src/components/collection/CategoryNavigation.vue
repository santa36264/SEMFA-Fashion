<script setup lang="ts">
import type { CollectionConfig, CollectionCategory } from '../../types/catalog'

defineProps<{
  collection: CollectionConfig
  activeCategory?: CollectionCategory
}>()
</script>

<template>
  <nav aria-label="Product categories" class="border-b border-sand/60">
    <div class="mx-auto flex max-w-[1536px] overflow-x-auto px-4 sm:px-6 lg:px-8" role="list">
      <RouterLink
        :to="`/${collection.key}`"
        role="listitem"
        :aria-current="!activeCategory ? 'page' : undefined"
        class="flex min-h-14 shrink-0 items-center border-b-2 px-4 text-xs uppercase tracking-[0.14em] transition-colors first:pl-0 hover:text-stone sm:px-5"
        :class="!activeCategory ? 'border-black text-black' : 'border-transparent text-stone'"
      >
        All
      </RouterLink>
      <RouterLink
        v-for="category in collection.categories"
        :key="category.slug"
        :to="`/${collection.key}/${category.slug}`"
        role="listitem"
        :aria-current="activeCategory?.slug === category.slug ? 'page' : undefined"
        class="flex min-h-14 shrink-0 items-center border-b-2 px-4 text-xs uppercase tracking-[0.14em] transition-colors hover:text-stone sm:px-5"
        :class="activeCategory?.slug === category.slug ? 'border-black text-black' : 'border-transparent text-stone'"
      >
        {{ category.label }}
      </RouterLink>
    </div>
  </nav>
</template>
