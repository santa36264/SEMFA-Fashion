<script setup lang="ts">
import { computed, onMounted, onServerPrefetch, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProductBreadcrumbs from '../components/product/ProductBreadcrumbs.vue'
import ProductGallery from '../components/product/ProductGallery.vue'
import ProductInformation from '../components/product/ProductInformation.vue'
import VariantSelector from '../components/product/VariantSelector.vue'
import SizeGuideDialog from '../components/product/SizeGuideDialog.vue'
import QuantitySelector from '../components/product/QuantitySelector.vue'
import PurchaseActions from '../components/product/PurchaseActions.vue'
import ProductContentSections from '../components/product/ProductContentSections.vue'
import RelatedProducts from '../components/product/RelatedProducts.vue'
import RecentlyViewedProducts from '../components/product/RecentlyViewedProducts.vue'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import { getCollectionConfig } from '../config/collections'
import { sizeGuides } from '../config/sizeGuides'
import { useProductStore } from '../stores/productStore'
import { useRecentlyViewedStore } from '../stores/recentlyViewedStore'
import { submitPurchaseAction } from '../services/purchaseActionService'
import type { ProductSpecification, ProductSelectionPayload, PurchaseTarget } from '../types/product'

const MAX_PURCHASE_QUANTITY = 3

const route = useRoute()
const store = useProductStore()
const recentlyViewed = useRecentlyViewedStore()

const slug = computed(() => {
  const value = route.params.slug
  return typeof value === 'string' ? value : undefined
})

const selectedColor = ref<string | undefined>(undefined)
const selectedSize = ref<string | undefined>(undefined)
const quantity = ref(1)
const sizeGuideOpen = ref(false)
const submitting = ref(false)
const feedbackMessage = ref('')
const feedbackTone = ref<'error' | 'info'>('info')

const product = computed(() => store.product)
const config = computed(() => (product.value ? getCollectionConfig(product.value.collection) : undefined))

const primaryCategory = computed(() => {
  if (!product.value || !config.value) return undefined
  const categories = product.value.categories
  for (let index = categories.length - 1; index >= 0; index -= 1) {
    const match = config.value.categories.find((category) => category.slug === categories[index])
    if (match) return match
  }
  return undefined
})

const specifications = computed<ProductSpecification[]>(() => {
  if (!product.value || !config.value) return []
  const categoryLabels = product.value.categories
    .map((category) => config.value.categories.find((item) => item.slug === category)?.label)
    .filter((label): label is string => Boolean(label))
  const scaleLabels: Record<string, string> = {
    letter: 'Letter (XS–XL)',
    'numeric-eu': 'EU numeric (40–45)',
    'one-size': 'One size',
  }
  return [
    { label: 'Collection', value: config.value.label },
    { label: 'Categories', value: categoryLabels.join(', ') },
    { label: 'Size scale', value: scaleLabels[product.value.sizeScale] ?? product.value.sizeScale },
    { label: 'Colors', value: product.value.colors.map((color) => color.name).join(', ') },
  ]
})

const selectedVariant = computed(() => {
  if (!product.value || !selectedColor.value || !selectedSize.value) return undefined
  return product.value.variants.find(
    (variant) => variant.color === selectedColor.value && variant.size === selectedSize.value,
  )
})

const variantSelectable = computed(() => Boolean(selectedVariant.value && selectedVariant.value.availability === 'available'))

const availabilityText = computed(() => {
  if (!product.value) return undefined
  if (!selectedSize.value) return 'Select a size to view development availability'
  if (!selectedVariant.value) return 'Unavailable combination'
  return selectedVariant.value.availability === 'available'
    ? 'Development fixture availability: available'
    : 'Currently unavailable for this selection'
})

const maxQuantity = computed(() => selectedVariant.value?.stock ?? MAX_PURCHASE_QUANTITY)

const sizeGuide = computed(() => sizeGuides[product.value?.sizeScale ?? 'letter'])

const recentEntries = computed(() => recentlyViewed.entries.filter((entry) => entry.slug !== slug.value))

function applyDefaultSelection() {
  const current = product.value
  if (!current) return
  const firstAvailableColor =
    current.colors.find((color) => current.variants.some((variant) => variant.color === color.name && variant.availability === 'available'))
      ?.name ?? current.colors[0]?.name
  selectedColor.value = firstAvailableColor
  selectedSize.value = current.sizeScale === 'one-size' ? current.sizes[0] : undefined
  quantity.value = 1
}

function resetSelectionForColor() {
  const current = product.value
  if (!current) return
  selectedSize.value = current.sizeScale === 'one-size' ? current.sizes[0] : undefined
  quantity.value = 1
}

async function load() {
  if (!slug.value) return
  await store.load(slug.value)
  if (store.product) applyDefaultSelection()
  updateMetadata()
}

watch(quantity, (value) => {
  if (!Number.isFinite(value) || value < 1) {
    quantity.value = 1
  } else if (value > maxQuantity.value) {
    quantity.value = maxQuantity.value
  }
})

function clearFeedback() {
  feedbackMessage.value = ''
  feedbackTone.value = 'info'
}

async function submitAction(target: PurchaseTarget) {
  if (submitting.value) return
  clearFeedback()
  const current = product.value
  if (!current) return
  if (!selectedColor.value || !selectedSize.value) {
    feedbackTone.value = 'error'
    feedbackMessage.value = current.sizeScale === 'one-size' ? 'Please select a color before continuing.' : 'Please select a color and size before continuing.'
    return
  }
  const variant = selectedVariant.value
  if (!variant || variant.availability !== 'available') {
    feedbackTone.value = 'error'
    feedbackMessage.value = 'The selected variant is unavailable. Please choose another combination.'
    return
  }
  const payload: ProductSelectionPayload = {
    productId: current.id,
    slug: current.slug,
    name: current.name,
    price: current.price,
    color: variant.color,
    size: variant.size,
    quantity: quantity.value,
    variantId: variant.id,
  }
  submitting.value = true
  try {
    const outcome = await submitPurchaseAction(payload, target)
    feedbackTone.value = 'info'
    feedbackMessage.value = outcome.accepted
      ? 'Added.'
      : target === 'cart'
        ? 'Selection validated. Shopping bag integration is enabled in Stage 06.'
        : 'Selection validated. Wishlist integration is enabled in Stage 06.'
  } catch {
    feedbackTone.value = 'error'
    feedbackMessage.value = 'The action could not be completed. Please try again.'
  } finally {
    submitting.value = false
  }
}

function updateMetadata() {
  if (import.meta.env.SSR || typeof document === 'undefined') return
  const current = product.value
  document.title = current ? `${current.name} | SEMFA Fashion` : 'Product Not Found | SEMFA Fashion'
  let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = current?.content.description ?? 'SEMFA Fashion product page.'
}

onServerPrefetch(async () => {
  await load()
})

watch(
  () => slug.value,
  () => {
    if (import.meta.env.SSR) return
    void load()
  },
  { immediate: true },
)

onMounted(() => {
  recentlyViewed.hydrate()
})

watch(
  () => store.product,
  (current) => {
    if (!current || import.meta.env.SSR) return
    recentlyViewed.record(current)
  },
)
</script>

<template>
  <StorefrontLayout>
    <div class="min-h-screen bg-ivory pb-24 text-black lg:pb-0">
    <template v-if="store.loading && !product">
      <div class="mx-auto max-w-[1536px] px-4 py-16 sm:px-6 lg:px-8" role="status" aria-label="Loading product">
        <div class="grid animate-pulse gap-8 lg:grid-cols-2">
          <div class="aspect-[3/4] w-full bg-sand/40" />
          <div class="flex flex-col gap-4">
            <div class="h-4 w-24 bg-sand/40" />
            <div class="h-10 w-3/4 bg-sand/40" />
            <div class="h-6 w-28 bg-sand/40" />
            <div class="h-11 w-full bg-sand/40" />
            <div class="h-11 w-full bg-sand/40" />
          </div>
        </div>
      </div>
    </template>

    <div v-else-if="store.error" class="mx-auto max-w-lg px-4 py-20 text-center" role="alert">
      <h1 class="text-2xl">Product unavailable</h1>
      <p class="mt-3 text-sm leading-relaxed text-stone">The product could not be loaded. Please try again.</p>
      <button
        type="button"
        class="mt-6 min-h-11 border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory"
        @click="load"
      >
        Retry
      </button>
    </div>

    <div v-else-if="store.notFound || !product" class="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 class="text-2xl">Product not found</h1>
      <p class="mt-3 text-sm leading-relaxed text-stone">This product does not exist in the development catalog.</p>
      <RouterLink
        to="/men"
        class="mt-6 inline-flex min-h-11 items-center border border-black px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory"
      >
        Browse the collection
      </RouterLink>
    </div>

    <template v-else>
      <ProductBreadcrumbs
        :collection-label="config?.label ?? ''"
        :collection-href="`/${product.collection}`"
        :category-label="primaryCategory?.label"
        :category-href="primaryCategory ? `/${product.collection}/${primaryCategory.slug}` : undefined"
        :product-name="product.name"
      />

      <div class="mx-auto max-w-[1536px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery :images="product.images" :selected-color="selectedColor" />

          <div class="flex flex-col gap-8">
            <ProductInformation
              :product="product"
              :category-label="primaryCategory?.label"
              :selected-color="selectedColor"
              :selected-size="selectedSize"
              :availability-text="availabilityText"
              :availability-unavailable="Boolean(selectedSize && (!selectedVariant || selectedVariant.availability !== 'available'))"
            />

            <VariantSelector
              :product="product"
              :selected-color="selectedColor"
              :selected-size="selectedSize"
              @update:color="
                (color) => {
                  selectedColor = color
                  resetSelectionForColor()
                  clearFeedback()
                }
              "
              @update:size="
                (size) => {
                  selectedSize = size
                  quantity = 1
                  clearFeedback()
                }
              "
              @open-size-guide="sizeGuideOpen = true"
            />

            <QuantitySelector v-model="quantity" :max="maxQuantity" />

            <PurchaseActions
              :can-submit="variantSelectable"
              :submitting="submitting"
              :feedback-message="feedbackMessage"
              :feedback-tone="feedbackTone"
              @add-to-bag="submitAction('cart')"
              @add-to-wishlist="submitAction('wishlist')"
            />

            <ProductContentSections :product="product" :specifications="specifications" />
          </div>
        </div>
      </div>

      <RelatedProducts :products="store.related" />
      <RecentlyViewedProducts :entries="recentEntries" />

      <SizeGuideDialog :open="sizeGuideOpen" :guide="sizeGuide" @close="sizeGuideOpen = false" />

      <div
        v-if="product"
        class="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 border-t border-sand/60 bg-ivory px-4 py-3 lg:hidden"
        role="complementary"
        aria-label="Purchase actions"
      >
        <div class="min-w-0">
          <p class="truncate text-xs">{{ product.name }}</p>
          <p class="text-sm">{{ product.price }}</p>
        </div>
        <button
          type="button"
          class="min-h-11 shrink-0 bg-black px-6 text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-black/80 disabled:cursor-wait disabled:opacity-60"
          :disabled="submitting"
          aria-label="Add selected product variant to shopping bag"
          @click="submitAction('cart')"
        >
          {{ submitting ? 'Adding…' : 'Add to bag' }}
        </button>
      </div>
    </template>
    </div>
  </StorefrontLayout>
</template>
