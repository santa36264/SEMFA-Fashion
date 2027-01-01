<script setup lang="ts">
import { computed } from 'vue'
import type { CollectionCategory, CollectionConfig } from '../../types/catalog'

const props = defineProps<{
  collection: CollectionConfig
  category?: CollectionCategory
}>()

const parentLabel = computed(() =>
  props.category?.parent
    ? props.collection.categories.find((item) => item.slug === props.category?.parent)?.label ?? props.category.parent
    : undefined,
)
</script>

<template>
  <nav aria-label="Breadcrumb" class="border-b border-sand/60">
    <ol class="mx-auto flex min-h-12 max-w-[1536px] flex-wrap items-center gap-2 px-4 text-xs uppercase tracking-[0.14em] text-stone sm:px-6 lg:px-8">
      <li><RouterLink to="/" class="transition-colors hover:text-black focus-visible:text-black">Home</RouterLink></li>
      <li aria-hidden="true">/</li>
      <li v-if="!category">
        <span aria-current="page" class="text-black">{{ collection.label }}</span>
      </li>
      <template v-else>
        <li><RouterLink :to="`/${collection.key}`" class="transition-colors hover:text-black focus-visible:text-black">{{ collection.label }}</RouterLink></li>
        <li aria-hidden="true">/</li>
        <template v-if="category.parent">
          <li>
            <RouterLink :to="`/${collection.key}/${category.parent}`" class="transition-colors hover:text-black focus-visible:text-black">
              {{ parentLabel }}
            </RouterLink>
          </li>
          <li aria-hidden="true">/</li>
        </template>
        <li><span aria-current="page" class="text-black">{{ category.label }}</span></li>
      </template>
    </ol>
  </nav>
</template>
