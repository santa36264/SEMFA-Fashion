<script setup lang="ts">
import { onServerPrefetch, ref, watch } from 'vue'
import { ArrowRight } from '@lucide/vue'
import BaseButton from '../components/BaseButton.vue'
import BaseContainer from '../components/BaseContainer.vue'
import BaseSection from '../components/BaseSection.vue'
import LogoMonogram from '../components/LogoMonogram.vue'
import ProductGrid from '../components/collection/ProductGrid.vue'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import { useHomeStore } from '../stores/homeStore'
import type { Product } from '../types/catalog'

const homeStore = useHomeStore()
const bestSellers = ref<Product[]>([])

const newsletterEmail = ref('')
const newsletterStatus = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const newsletterMessage = ref('')

async function loadNewArrivals() {
  await homeStore.loadNewArrivals()
}

function submitNewsletter() {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.value)) {
    newsletterStatus.value = 'error'
    newsletterMessage.value = 'Please enter a valid email address.'
    return
  }
  newsletterStatus.value = 'loading'
  setTimeout(() => {
    newsletterStatus.value = 'error'
    newsletterMessage.value = 'Newsletter service is not connected yet.'
  }, 600)
}

onServerPrefetch(async () => {
  await loadNewArrivals()
})

watch(
  () => homeStore.key,
  () => {
    if (import.meta.env.SSR) return
    void loadNewArrivals()
  },
  { immediate: true },
)
</script>

<template>
  <StorefrontLayout>
    <div class="bg-ivory text-black">
      <section class="relative min-h-[72svh] overflow-hidden bg-black" aria-labelledby="homepage-hero-title">
        <img
          src="../assets/hero.png"
          alt="SEMFA fashion campaign"
          class="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          fetchpriority="high"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" aria-hidden="true" />
        <div class="relative mx-auto flex min-h-[72svh] max-w-[1536px] flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:justify-center lg:px-8 lg:py-24">
          <div class="max-w-2xl text-ivory">
            <span class="mb-6 block h-px w-16 bg-sand" aria-hidden="true" />
            <p class="text-xs uppercase tracking-[0.3em] text-sand">SEMFA FASHION</p>
            <h1 id="homepage-hero-title" class="m-0 mt-4 text-4xl leading-[1.02] text-ivory sm:text-5xl lg:text-6xl">BEYOND THE ORDINARY.</h1>
            <p class="mt-5 max-w-md text-lg leading-relaxed text-ivory/85">Discover a new expression of modern style.</p>
            <RouterLink
              to="/men"
              class="mt-8 inline-flex min-h-12 w-fit items-center border border-ivory bg-black px-7 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-stone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
            >
              SHOP THE COLLECTION
            </RouterLink>
          </div>
        </div>
      </section>

      <BaseSection>
        <BaseContainer size="xl">
          <div class="grid gap-4 md:grid-cols-2 lg:gap-6">
            <RouterLink to="/men" class="group relative block aspect-[3/4] overflow-hidden sm:aspect-[4/5] lg:mb-12">
              <img
                src="../assets/hero.png"
                alt="Men's collection"
                class="h-full w-full object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-105"
              />
              <span class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" aria-hidden="true" />
              <span class="absolute inset-x-6 bottom-6 text-ivory">
                <span class="block text-[0.625rem] uppercase tracking-[0.3em] text-sand">COLLECTION</span>
                <span class="mt-2 block font-heading text-3xl">MEN</span>
                <span class="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em]">
                  Explore men
                  <ArrowRight aria-hidden="true" :size="14" class="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </RouterLink>
            <RouterLink to="/women" class="group relative block aspect-[3/4] overflow-hidden sm:aspect-[4/5] lg:mt-12">
              <img
                src="../assets/hero.png"
                alt="Women's collection"
                class="h-full w-full object-cover object-[center_75%] transition-transform duration-700 group-hover:scale-105"
              />
              <span class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" aria-hidden="true" />
              <span class="absolute inset-x-6 bottom-6 text-ivory">
                <span class="block text-[0.625rem] uppercase tracking-[0.3em] text-sand">COLLECTION</span>
                <span class="mt-2 block font-heading text-3xl">WOMEN</span>
                <span class="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em]">
                  Explore women
                  <ArrowRight aria-hidden="true" :size="14" class="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </RouterLink>
          </div>
        </BaseContainer>
      </BaseSection>

      <section class="border-t border-sand/60 py-16 lg:py-20" aria-labelledby="homepage-new-arrivals-title">
        <BaseContainer size="xl">
          <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="text-xs uppercase tracking-[0.3em] text-stone">LATEST</p>
              <h2 id="homepage-new-arrivals-title" class="m-0 mt-3 text-3xl">NEW ARRIVALS</h2>
              <p class="mt-3 text-sm text-stone">Development catalog fixtures — sample data only, not SEMFA inventory.</p>
            </div>
            <nav class="flex gap-6 text-xs uppercase tracking-[0.14em]" aria-label="New arrivals navigation">
              <RouterLink to="/men/new-arrivals" class="min-h-11 underline underline-offset-4 transition-colors hover:text-stone">Men — New arrivals</RouterLink>
              <RouterLink to="/women/new-arrivals" class="min-h-11 underline underline-offset-4 transition-colors hover:text-stone">Women — New arrivals</RouterLink>
            </nav>
          </div>

          <div v-if="homeStore.loading" class="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6" role="status" aria-label="Loading new arrivals">
            <div v-for="index in 4" :key="index" class="aspect-[3/4] w-full animate-pulse bg-sand/30" />
          </div>
          <div v-else-if="homeStore.error" class="mt-10" role="alert">
            <p class="text-sm text-error">New arrivals could not be loaded. Please try again.</p>
            <button
              type="button"
              class="mt-4 min-h-11 border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory"
              @click="loadNewArrivals"
            >
              Retry
            </button>
          </div>
          <div v-else-if="homeStore.newArrivals.length > 0" class="mt-10">
            <ProductGrid :products="homeStore.newArrivals" />
          </div>
          <p v-else class="mt-10 text-sm text-stone">No product data is available yet. Product merchandising will appear here when valid catalog data is provided.</p>
        </BaseContainer>
      </section>

      <section class="py-16 lg:py-24" aria-labelledby="homepage-featured-title">
        <BaseContainer size="xl">
          <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div class="relative aspect-[4/5] overflow-hidden">
              <img src="../assets/hero.png" alt="Featured collection" class="h-full w-full object-cover object-[center_20%]" />
            </div>
            <div>
              <p class="text-xs uppercase tracking-[0.3em] text-stone">FEATURED</p>
              <h2 id="homepage-featured-title" class="m-0 mt-3 max-w-md text-4xl leading-tight">THE ART OF EVERYDAY ELEGANCE</h2>
              <p class="mt-5 max-w-md leading-relaxed text-stone">A curated view from the current men's development catalog.</p>
              <RouterLink
                to="/men"
                class="mt-8 inline-flex min-h-11 items-center justify-center border border-black px-6 text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:bg-black hover:text-ivory"
              >
                Explore
              </RouterLink>
            </div>
          </div>
        </BaseContainer>
      </section>

      <section v-if="bestSellers.length > 0" aria-labelledby="homepage-best-sellers-title">
        <BaseContainer size="xl">
          <h2 id="homepage-best-sellers-title" class="m-0 text-2xl">BEST SELLERS</h2>
        </BaseContainer>
      </section>

      <section class="bg-black py-20 text-ivory lg:py-28" aria-labelledby="homepage-editorial-title">
        <BaseContainer size="xl">
          <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p class="text-xs uppercase tracking-[0.3em] text-sand">EDITORIAL STORY</p>
              <h2 id="homepage-editorial-title" class="m-0 mt-3 max-w-md text-4xl leading-tight text-ivory">A NEW PERSPECTIVE ON STYLE.</h2>
              <p class="mt-5 max-w-md leading-relaxed text-ivory/80">Refined silhouettes, considered details, and a modern point of view.</p>
            </div>
            <div class="relative aspect-[4/5] overflow-hidden">
              <img src="../assets/hero.png" alt="Editorial story" class="h-full w-full object-cover object-[center_70%]" />
            </div>
          </div>
        </BaseContainer>
      </section>

      <section class="py-20 lg:py-28" aria-labelledby="homepage-philosophy-title">
        <BaseContainer size="md">
          <div class="text-center">
            <span class="inline-flex h-12 w-12 items-center justify-center border border-sand" aria-hidden="true">
              <LogoMonogram />
            </span>
            <h2 id="homepage-philosophy-title" class="m-0 mt-8 text-4xl">THE ART OF MODERN STYLE.</h2>
            <span class="mx-auto my-8 block h-px w-24 bg-sand" aria-hidden="true" />
            <p class="mx-auto max-w-xl leading-relaxed text-stone">SEMFA Fashion is an international premium brand for men and women, built on elegance, confidence, and timeless contemporary design.</p>
          </div>
        </BaseContainer>
      </section>

      <section class="border-t border-sand/60 py-16 lg:py-24" aria-labelledby="homepage-newsletter-title">
        <BaseContainer size="md">
          <div class="grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <h2 id="homepage-newsletter-title" class="m-0 text-3xl">STAY IN TOUCH</h2>
              <p class="mt-4 text-sm leading-relaxed text-stone">Receive updates on new collections and editorial stories.</p>
            </div>
            <div>
              <form class="flex flex-col gap-2 sm:flex-row" @submit.prevent="submitNewsletter">
                <input
                  v-model="newsletterEmail"
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  class="min-h-12 min-w-0 flex-1 border border-stone/60 bg-transparent px-4 py-3 text-sm transition-colors focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2"
                />
                <BaseButton variant="primary" :loading="newsletterStatus === 'loading'">Subscribe</BaseButton>
              </form>
              <p v-if="newsletterMessage" class="mt-3 text-sm" :class="newsletterStatus === 'error' ? 'text-error' : 'text-success'">{{ newsletterMessage }}</p>
              <p class="mt-3 text-xs text-stone">Newsletter delivery is not connected yet.</p>
            </div>
          </div>
        </BaseContainer>
      </section>
    </div>
  </StorefrontLayout>
</template>
