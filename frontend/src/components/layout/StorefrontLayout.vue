<script setup lang="ts">
import { ref } from 'vue'
import AnnouncementBar from './AnnouncementBar.vue'
import SiteHeader from './SiteHeader.vue'
import MobileNavDrawer from './MobileNavDrawer.vue'
import SiteFooter from './SiteFooter.vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="flex min-h-screen flex-col bg-ivory text-black">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-ivory"
    >
      Skip to content
    </a>
    <AnnouncementBar />
    <SiteHeader :menu-open="menuOpen" @open-menu="menuOpen = true" />
    <MobileNavDrawer :open="menuOpen" @close="menuOpen = false" />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
