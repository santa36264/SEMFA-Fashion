<script setup lang="ts">
defineProps<{ parentHref: string }>()
</script>

<template>
  <div class="mx-auto max-w-lg px-4 py-20 text-center" role="status">
    <h3 class="text-2xl">No products currently available</h3>
    <p class="mt-3 text-sm leading-relaxed text-stone">This category does not contain valid catalog fixtures yet.</p>
    <RouterLink :to="parentHref" class="mt-6 inline-flex min-h-11 items-center border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory">
      Return to collection
    </RouterLink>
  </div>
</template>
