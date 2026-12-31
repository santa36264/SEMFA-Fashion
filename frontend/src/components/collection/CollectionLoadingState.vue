<template>
  <div class="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6" aria-label="Loading products" aria-busy="true">
    <div v-for="item in 8" :key="item" class="animate-pulse">
      <div class="aspect-[3/4] bg-sand/50" />
      <div class="mt-3 h-4 w-3/4 bg-sand/60" />
      <div class="mt-2 h-3 w-1/3 bg-sand/40" />
    </div>
  </div>
</template>
