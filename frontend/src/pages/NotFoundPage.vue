<script setup lang="ts">
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
</script>

<template>
  <StorefrontLayout>
    <div class="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 class="text-3xl">Not Found</h1>
      <p class="mt-4 text-sm leading-relaxed text-stone">The page you requested does not exist in the SEMFA Fashion storefront.</p>
      <RouterLink to="/" class="mt-6 inline-flex min-h-11 items-center border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory">
        Return to homepage
      </RouterLink>
    </div>
  </StorefrontLayout>
</template>
