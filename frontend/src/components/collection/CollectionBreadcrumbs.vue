<script setup lang="ts">
import type { CollectionCategory, CollectionConfig } from '../../types/catalog'

defineProps<{
  collection: CollectionConfig
  category?: CollectionCategory
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="border-b border-sand/60">
    <ol class="mx-auto flex min-h-12 max-w-[1536px] items-center gap-2 px-4 text-xs uppercase tracking-[0.14em] text-stone sm:px-6 lg:px-8">
      <li><RouterLink to="/" class="transition-colors hover:text-black focus-visible:text-black">Home</RouterLink></li>
      <li aria-hidden="true">/</li>
      <li v-if="!category">
        <span aria-current="page" class="text-black">{{ collection.label }}</span>
      </li>
      <template v-else>
        <li><RouterLink :to="`/${collection.key}`" class="transition-colors hover:text-black focus-visible:text-black">{{ collection.label }}</RouterLink></li>
        <li aria-hidden="true">/</li>
        <li v-if="category.parent">
          <RouterLink :to="`/${collection.key}/${category.parent}`" class="transition-colors hover:text-black focus-visible:text-black">
            {{ category.parent === 'clothing' ? 'Clothing' : category.parent }}
          </RouterLink>
          <span aria-hidden="true" class="mx-2">/</span>
        </li>
        <li><span aria-current="page" class="text-black">{{ category.label }}</span></li>
      </template>
    </ol>
  </nav>
</template>
