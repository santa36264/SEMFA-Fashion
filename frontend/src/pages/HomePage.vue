<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '../components/BaseButton.vue'
import BaseContainer from '../components/BaseContainer.vue'
import BaseSection from '../components/BaseSection.vue'
import LogoWordmark from '../components/LogoWordmark.vue'

const mobileMenuOpen = ref(false)
const newsletterEmail = ref('')
const newsletterStatus = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const newsletterMessage = ref('')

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
</script>

<template>
  <div class="min-h-screen bg-ivory text-black">
    <div class="bg-black px-4 py-2 text-center text-xs uppercase tracking-[0.18em] text-ivory">
      Discover the new SEMFA collection
    </div>

    <header class="sticky top-0 z-20 border-b border-sand/60 bg-ivory">
      <BaseContainer size="xl">
        <nav class="flex items-center justify-between py-4" aria-label="Primary navigation">
          <div class="hidden items-center gap-6 md:flex">
            <RouterLink to="/men" class="text-sm uppercase tracking-[0.14em]">Men</RouterLink>
            <RouterLink to="/women" class="text-sm uppercase tracking-[0.14em]">Women</RouterLink>
            <RouterLink to="/search" class="text-sm uppercase tracking-[0.14em]">Search</RouterLink>
          </div>
          <RouterLink to="/" aria-label="SEMFA Fashion home"><LogoWordmark /></RouterLink>
          <div class="flex items-center gap-4">
            <RouterLink to="/wishlist" aria-label="Wishlist" class="hidden text-sm uppercase tracking-[0.14em] sm:block">Wishlist</RouterLink>
            <RouterLink to="/cart" aria-label="Shopping bag" class="text-sm uppercase tracking-[0.14em]">Bag</RouterLink>
            <button type="button" class="min-h-11 text-sm uppercase tracking-[0.14em] md:hidden" :aria-expanded="mobileMenuOpen" aria-controls="mobile-menu" @click="mobileMenuOpen = !mobileMenuOpen">
              Menu
            </button>
          </div>
        </nav>
      </BaseContainer>
      <div v-if="mobileMenuOpen" id="mobile-menu" class="flex flex-col gap-4 border-t border-sand/60 px-4 py-4 md:hidden">
        <RouterLink to="/men" @click="mobileMenuOpen = false">Men</RouterLink>
        <RouterLink to="/women" @click="mobileMenuOpen = false">Women</RouterLink>
        <RouterLink to="/search" @click="mobileMenuOpen = false">Search</RouterLink>
        <RouterLink to="/wishlist" @click="mobileMenuOpen = false">Wishlist</RouterLink>
        <RouterLink to="/cart" @click="mobileMenuOpen = false">Bag</RouterLink>
      </div>
    </header>

    <section class="relative min-h-[440px] overflow-hidden bg-black sm:min-h-[560px] lg:min-h-[680px]" aria-labelledby="homepage-hero-title">
      <img src="../assets/hero.png" alt="SEMFA fashion campaign" class="absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      <div class="absolute inset-0 bg-black/25" />
      <div class="relative mx-auto flex min-h-[440px] max-w-[1536px] flex-col justify-end px-4 py-10 text-ivory sm:min-h-[560px] sm:px-6 sm:py-14 lg:min-h-[680px] lg:justify-center lg:px-8">
        <h1 id="homepage-hero-title" class="m-0 max-w-xl text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">BEYOND THE ORDINARY.</h1>
        <p class="mt-5 max-w-md text-lg text-ivory">Discover a new expression of modern style.</p>
        <RouterLink to="/men" class="mt-7 inline-flex min-h-11 w-fit items-center bg-ivory px-6 text-xs uppercase tracking-[0.18em] text-black transition-colors hover:bg-transparent hover:text-ivory hover:outline hover:outline-ivory">
          Shop the collection
        </RouterLink>
      </div>
    </section>

    <BaseSection>
      <BaseContainer size="xl">
        <div class="grid gap-4 md:grid-cols-2">
          <RouterLink to="/men" class="group relative block overflow-hidden">
            <img src="../assets/hero.png" alt="Men's collection" class="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[520px]" />
            <span class="absolute bottom-8 left-8 font-heading text-2xl text-ivory">MEN</span>
            <span class="absolute bottom-8 right-8 text-xs uppercase tracking-[0.18em] text-ivory">Explore men</span>
          </RouterLink>
          <RouterLink to="/women" class="group relative block overflow-hidden">
            <img src="../assets/hero.png" alt="Women's collection" class="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[520px]" />
            <span class="absolute bottom-8 left-8 font-heading text-2xl text-ivory">WOMEN</span>
            <span class="absolute bottom-8 right-8 text-xs uppercase tracking-[0.18em] text-ivory">Explore women</span>
          </RouterLink>
        </div>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="xl">
        <h2 class="m-0 text-2xl">NEW ARRIVALS</h2>
        <p class="mt-8 text-sm text-stone">No product data is available yet. Product merchandising will appear here when valid catalog data is provided.</p>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="xl">
        <div class="grid items-center gap-8 md:grid-cols-2">
          <img src="../assets/hero.png" alt="Featured collection" class="h-[420px] w-full object-cover" />
          <div>
            <h2 class="m-0 text-3xl">THE ART OF EVERYDAY ELEGANCE</h2>
            <RouterLink to="/men" class="mt-6 inline-flex min-h-11 items-center justify-center border border-black px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:bg-black hover:text-ivory">
              Explore
            </RouterLink>
          </div>
        </div>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="xl">
        <h2 class="m-0 text-2xl">BEST SELLERS</h2>
        <p class="mt-8 text-sm text-stone">Best-seller data is not available. This section remains hidden until valid merchandising data exists.</p>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="xl">
        <div class="grid items-center gap-8 md:grid-cols-2">
          <img src="../assets/hero.png" alt="Editorial story" class="h-[420px] w-full object-cover" />
          <div>
            <h2 class="m-0 text-3xl">A NEW PERSPECTIVE ON STYLE.</h2>
            <p class="mt-5 leading-relaxed text-stone">Refined silhouettes, considered details, and a modern point of view.</p>
          </div>
        </div>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="md">
        <div class="text-center">
          <h2 class="m-0 text-3xl">THE ART OF MODERN STYLE.</h2>
          <p class="mt-6 leading-relaxed text-stone">SEMFA Fashion is an international premium brand for men and women, built on elegance, confidence, and timeless contemporary design.</p>
        </div>
      </BaseContainer>
    </BaseSection>

    <BaseSection>
      <BaseContainer size="md">
        <div class="text-center">
          <h2 class="m-0 text-2xl">STAY IN TOUCH</h2>
          <p class="mt-4 text-stone">Receive updates on new collections and editorial stories.</p>
          <form class="mt-6 flex flex-col justify-center gap-2 sm:flex-row" @submit.prevent="submitNewsletter">
            <input v-model="newsletterEmail" type="email" placeholder="Email address" aria-label="Email address" class="min-h-11 min-w-0 border border-sand bg-transparent px-4 py-3 sm:min-w-60" />
            <BaseButton variant="primary" :loading="newsletterStatus === 'loading'">Subscribe</BaseButton>
          </form>
          <p v-if="newsletterMessage" class="mt-4 text-sm" :class="newsletterStatus === 'error' ? 'text-error' : 'text-success'">{{ newsletterMessage }}</p>
        </div>
      </BaseContainer>
    </BaseSection>

    <footer class="bg-black py-16 text-ivory">
      <BaseContainer size="xl">
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <LogoWordmark />
            <p class="mt-4 text-sm text-sand">THE ART OF MODERN STYLE.</p>
          </div>
          <div>
            <h3 class="mb-4 text-sm uppercase tracking-[0.14em] text-ivory">Shop</h3>
            <RouterLink to="/men" class="mb-2 block text-sm text-sand">Men</RouterLink>
            <RouterLink to="/women" class="mb-2 block text-sm text-sand">Women</RouterLink>
          </div>
          <div>
            <h3 class="mb-4 text-sm uppercase tracking-[0.14em] text-ivory">Information</h3>
            <RouterLink to="/search" class="mb-2 block text-sm text-sand">Search</RouterLink>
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
  </div>
</template>
