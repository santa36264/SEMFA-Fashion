<script setup lang="ts">
import type { CollectionConfig } from '../../types/catalog'

defineProps<{ config: CollectionConfig }>()
</script>

<template>
  <section class="mx-auto max-w-[1536px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24" aria-labelledby="collection-editorial-title">
    <div class="grid overflow-hidden bg-black md:grid-cols-2">
      <img :src="config.editorial.image" :alt="config.editorial.imageAlt" class="h-[320px] w-full object-cover sm:h-[440px] md:h-full" loading="lazy" />
      <div class="flex min-h-[320px] flex-col justify-center px-6 py-10 text-ivory sm:px-10 lg:px-16">
        <p class="text-xs uppercase tracking-[0.18em] text-sand">{{ config.editorial.eyebrow }}</p>
        <h2 id="collection-editorial-title" class="mt-4 text-3xl leading-tight text-ivory sm:text-4xl">{{ config.editorial.headline }}</h2>
        <p class="mt-4 max-w-md leading-relaxed text-ivory/80">{{ config.editorial.description }}</p>
        <RouterLink :to="config.editorial.ctaHref" class="mt-7 inline-flex min-h-11 w-fit items-center border border-ivory px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-ivory hover:text-black">
          {{ config.editorial.ctaLabel }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>
