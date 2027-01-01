<script setup lang="ts">
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
</script>

<template>
  <StorefrontLayout>
    <div class="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 class="text-3xl">Search</h1>
      <p class="mt-4 text-sm leading-relaxed text-stone">The search experience is scheduled for Stage 05 and is not available yet.</p>
      <RouterLink to="/men" class="mt-6 inline-flex min-h-11 items-center border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory">
        Browse the collection
      </RouterLink>
    </div>
  </StorefrontLayout>
</template>
