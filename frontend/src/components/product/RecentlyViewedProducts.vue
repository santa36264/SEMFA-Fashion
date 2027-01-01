<script setup lang="ts">
import type { RecentlyViewedEntry } from '../../types/product'

defineProps<{
  entries: RecentlyViewedEntry[]
}>()
</script>

<template>
  <section v-if="entries.length > 0" aria-labelledby="recently-viewed-title" class="mx-auto max-w-[1536px] px-4 pb-16 sm:px-6 lg:px-8">
    <h2 id="recently-viewed-title" class="text-2xl">Recently viewed</h2>
    <ul class="mt-6 flex w-full min-w-0 gap-4 overflow-x-auto pb-2">
      <li v-for="entry in entries" :key="entry.slug" class="w-40 shrink-0">
        <RouterLink :to="`/products/${entry.slug}`" class="block" :aria-label="`View ${entry.name}`">
          <div class="aspect-[3/4] overflow-hidden bg-ivory">
            <img :src="entry.image" :alt="entry.imageAlt" class="h-full w-full object-cover" loading="lazy" />
          </div>
          <p class="mt-2 text-xs leading-snug">{{ entry.name }}</p>
          <p class="mt-1 text-xs text-stone">{{ entry.price }}</p>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
