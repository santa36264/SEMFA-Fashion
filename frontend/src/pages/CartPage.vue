<script setup lang="ts">
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
</script>

<template>
  <StorefrontLayout>
    <div class="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 class="text-3xl">Shopping bag</h1>
      <p class="mt-4 text-sm leading-relaxed text-stone">The shopping bag is scheduled for Stage 06 and is not available yet.</p>
      <RouterLink to="/men" class="mt-6 inline-flex min-h-11 items-center border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory">
        Continue browsing
      </RouterLink>
    </div>
  </StorefrontLayout>
</template>
