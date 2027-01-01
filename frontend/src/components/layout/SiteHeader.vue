<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Heart, Menu, Search, ShoppingBag } from '@lucide/vue'
import BaseContainer from '../BaseContainer.vue'
import LogoWordmark from '../LogoWordmark.vue'

defineProps<{ menuOpen: boolean }>()

const emit = defineEmits<{
  'open-menu': []
}>()

const compact = ref(false)

function onScroll() {
  if (typeof window === 'undefined') return
  compact.value = window.scrollY > 48
}

onMounted(() => {
  if (typeof window === 'undefined') return
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-sand/60 bg-ivory">
    <BaseContainer size="xl">
      <nav
        class="grid grid-cols-[1fr_auto_1fr] items-center transition-[padding] duration-300"
        :class="compact ? 'py-2' : 'py-4'"
        aria-label="Primary navigation"
      >
        <div class="hidden items-center gap-6 md:flex">
          <RouterLink to="/men" class="min-h-11 text-sm uppercase tracking-[0.14em] transition-colors hover:text-stone">Men</RouterLink>
          <RouterLink to="/women" class="min-h-11 text-sm uppercase tracking-[0.14em] transition-colors hover:text-stone">Women</RouterLink>
        </div>
        <div class="md:col-start-2">
          <RouterLink to="/" aria-label="SEMFA Fashion home" class="inline-flex min-h-14 items-center">
            <span class="inline-block transition-transform duration-300" :class="compact ? 'scale-90' : 'scale-100'">
              <LogoWordmark />
            </span>
          </RouterLink>
        </div>
        <div class="flex items-center justify-end gap-2">
          <RouterLink
            to="/search"
            aria-label="Search"
            class="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-stone"
          >
            <Search aria-hidden="true" :size="20" />
            <span class="ml-2 hidden text-sm uppercase tracking-[0.14em] lg:inline">Search</span>
          </RouterLink>
          <RouterLink
            to="/wishlist"
            aria-label="Wishlist"
            class="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-stone"
          >
            <Heart aria-hidden="true" :size="20" />
            <span class="ml-2 hidden text-sm uppercase tracking-[0.14em] lg:inline">Wishlist</span>
          </RouterLink>
          <RouterLink
            to="/cart"
            aria-label="Shopping bag"
            class="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-stone"
          >
            <ShoppingBag aria-hidden="true" :size="20" />
            <span class="ml-2 hidden text-sm uppercase tracking-[0.14em] lg:inline">Bag</span>
          </RouterLink>
          <button
            type="button"
            class="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-stone md:hidden"
            :aria-expanded="menuOpen ? 'true' : 'false'"
            aria-controls="site-menu-drawer"
            aria-label="Open site menu"
            @click="emit('open-menu')"
          >
            <Menu aria-hidden="true" :size="22" />
          </button>
        </div>
      </nav>
    </BaseContainer>
  </header>
</template>
