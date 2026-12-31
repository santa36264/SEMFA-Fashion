<script setup lang="ts">
import type { CollectionConfig } from '../../types/catalog'

defineProps<{ config: CollectionConfig }>()
</script>

<template>
  <section class="relative min-h-[440px] overflow-hidden bg-black text-ivory sm:min-h-[560px] lg:min-h-[680px]" aria-labelledby="collection-hero-title">
    <picture class="absolute inset-0">
      <source v-if="config.hero.mobileImage" media="(max-width: 767px)" :srcset="config.hero.mobileImage" />
      <img
        :src="config.hero.image"
        :alt="config.hero.imageAlt"
        class="h-full w-full object-cover"
        fetchpriority="high"
      />
    </picture>
    <div class="absolute inset-0 bg-black/25" aria-hidden="true" />
    <div class="relative mx-auto flex min-h-[440px] max-w-[1536px] items-end px-4 py-10 sm:min-h-[560px] sm:px-6 sm:py-14 lg:min-h-[680px] lg:items-center lg:px-8 lg:py-16">
      <div class="max-w-xl">
        <h1 id="collection-hero-title" class="m-0 text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">{{ config.hero.headline }}</h1>
        <p class="mt-5 max-w-md text-base leading-relaxed text-ivory sm:text-lg">{{ config.hero.supportingText }}</p>
        <RouterLink
          :to="config.hero.ctaHref"
          class="mt-7 inline-flex min-h-11 items-center justify-center border border-ivory bg-ivory px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-black transition-colors hover:bg-transparent hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
        >
          {{ config.hero.ctaLabel }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>
