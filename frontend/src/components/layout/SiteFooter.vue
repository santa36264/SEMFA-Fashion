<script setup lang="ts">
import BaseContainer from '../BaseContainer.vue'
import LogoWordmark from '../LogoWordmark.vue'
</script>

<template>
  <footer class="bg-black py-16 text-ivory">
    <BaseContainer size="xl">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <LogoWordmark />
          <p class="mt-4 text-sm text-sand">THE ART OF MODERN STYLE.</p>
        </div>
        <nav aria-label="Footer shop navigation">
          <h3 class="mb-4 text-sm uppercase tracking-[0.14em] text-ivory">Shop</h3>
          <RouterLink to="/men" class="mb-2 block text-sm text-sand transition-colors hover:text-ivory">Men</RouterLink>
          <RouterLink to="/women" class="mb-2 block text-sm text-sand transition-colors hover:text-ivory">Women</RouterLink>
          <RouterLink to="/men/new-arrivals" class="mb-2 block text-sm text-sand transition-colors hover:text-ivory">Men — New arrivals</RouterLink>
          <RouterLink to="/women/new-arrivals" class="mb-2 block text-sm text-sand transition-colors hover:text-ivory">Women — New arrivals</RouterLink>
        </nav>
        <div>
          <h3 class="mb-4 text-sm uppercase tracking-[0.14em] text-ivory">Information</h3>
          <RouterLink to="/search" class="mb-2 block text-sm text-sand transition-colors hover:text-ivory">Search</RouterLink>
        </div>
        <div>
          <h3 class="mb-4 text-sm uppercase tracking-[0.14em] text-ivory">Legal</h3>
          <span class="mb-2 block text-sm text-sand">Privacy</span>
          <span class="mb-2 block text-sm text-sand">Terms</span>
        </div>
      </div>
      <p class="mt-12 text-xs text-stone">© SEMFA Fashion</p>
    </BaseContainer>
  </footer>
</template>
