<script setup lang="ts">
defineProps<{
  collectionLabel: string
  collectionHref: string
  categoryLabel?: string
  categoryHref?: string
  productName: string
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="border-b border-sand/60">
    <ol class="mx-auto flex min-h-12 max-w-[1536px] flex-wrap items-center gap-2 px-4 text-xs uppercase tracking-[0.14em] text-stone sm:px-6 lg:px-8">
      <li><RouterLink to="/" class="transition-colors hover:text-black focus-visible:text-black">Home</RouterLink></li>
      <li aria-hidden="true">/</li>
      <li><RouterLink :to="collectionHref" class="transition-colors hover:text-black focus-visible:text-black">{{ collectionLabel }}</RouterLink></li>
      <template v-if="categoryLabel && categoryHref">
        <li aria-hidden="true">/</li>
        <li><RouterLink :to="categoryHref" class="transition-colors hover:text-black focus-visible:text-black">{{ categoryLabel }}</RouterLink></li>
      </template>
      <li aria-hidden="true">/</li>
      <li><span aria-current="page" class="text-black">{{ productName }}</span></li>
    </ol>
  </nav>
</template>
