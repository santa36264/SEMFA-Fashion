<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CollectionBreadcrumbs from '../components/collection/CollectionBreadcrumbs.vue'
import CollectionHero from '../components/collection/CollectionHero.vue'
import CategoryNavigation from '../components/collection/CategoryNavigation.vue'
import CollectionIntroduction from '../components/collection/CollectionIntroduction.vue'
import CollectionToolbar from '../components/collection/CollectionToolbar.vue'
import ProductGrid from '../components/collection/ProductGrid.vue'
import ProductPagination from '../components/collection/ProductPagination.vue'
import CollectionEditorialFeature from '../components/collection/CollectionEditorialFeature.vue'
import CollectionLoadingState from '../components/collection/CollectionLoadingState.vue'
import CollectionEmptyState from '../components/collection/CollectionEmptyState.vue'
import CollectionErrorState from '../components/collection/CollectionErrorState.vue'
import { getCollectionConfig } from '../config/collections'
import { loadCollectionPage } from '../services/catalogService'
import type { CollectionKey, Product, CategorySlug } from '../types/catalog'

const props = defineProps<{ collection: CollectionKey }>()
const route = useRoute()
const router = useRouter()
const config = computed(() => getCollectionConfig(props.collection))
const activeCategorySlug = computed(() => {
  const value = route.params.category
  return typeof value === 'string' ? (value as CategorySlug) : undefined
})
const activeCategory = computed(() =>
  config.value.categories.find((category) => category.slug === activeCategorySlug.value),
)
const products = ref<Product[]>([])
const total = ref(0)
const hasMore = ref(false)
const loading = ref(true)
const error = ref(false)

function getPage() {
  const value = Array.isArray(route.query.page) ? route.query.page[0] : route.query.page
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

async function load() {
  loading.value = true
  error.value = false
  try {
    const page = getPage()
    const result = await loadCollectionPage(props.collection, activeCategorySlug.value, page, 4)
    products.value = result.items
    total.value = result.total
    hasMore.value = result.hasMore
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
  updateMetadata()
}

async function loadMore() {
  const nextPage = getPage() + 1
  await router.replace({
    query: { ...route.query, page: String(nextPage) },
  })
}

function updateMetadata() {
  if (import.meta.env.SSR || typeof document === 'undefined') return
  const categoryName = activeCategory.value?.label
  const title = categoryName
    ? `${categoryName} — ${config.value.label} | SEMFA Fashion`
    : `${config.value.label} Collection | SEMFA Fashion`
  const description = categoryName
    ? `Explore the SEMFA Fashion ${config.value.label.toLowerCase()} ${categoryName.toLowerCase()} collection. Development fixture catalog.`
    : `${config.value.description} Development fixture catalog.`
  document.title = title
  let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = description
}

watch(
  () => [props.collection, route.params.category, route.query.page],
  () => void load(),
  { immediate: true },
)
</script>

<template>
  <main class="min-h-screen bg-ivory text-black">
    <CollectionBreadcrumbs :collection="config" :category="activeCategory" />
    <CollectionHero :config="config" />
    <CategoryNavigation :collection="config" :active-category="activeCategory" />
    <CollectionIntroduction :config="config" :category-name="activeCategory?.label" :product-count="total" />
    <CollectionToolbar :product-count="total" />

    <section class="mx-auto max-w-[1536px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8" aria-label="Collection products">
      <CollectionLoadingState v-if="loading" />
      <CollectionErrorState v-else-if="error" @retry="load" />
      <CollectionEmptyState v-else-if="total === 0" :parent-href="`/${config.key}`" />
      <template v-else>
        <ProductGrid :products="products" />
        <ProductPagination :has-more="hasMore" :loading="loading" @load-more="loadMore" />
      </template>
    </section>

    <CollectionEditorialFeature :config="config" />
  </main>
</template>
