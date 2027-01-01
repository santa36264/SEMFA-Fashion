<script setup lang="ts">
import { computed, onServerPrefetch, watch } from 'vue'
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
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import { getCollectionConfig, COLLECTION_PAGE_SIZE } from '../config/collections'
import { useCollectionStore } from '../stores/collectionStore'
import type { CollectionKey, CategorySlug } from '../types/catalog'

const props = defineProps<{ collection: CollectionKey }>()
const route = useRoute()
const router = useRouter()
const store = useCollectionStore()
const config = computed(() => getCollectionConfig(props.collection))
const activeCategorySlug = computed(() => {
  const value = route.params.category
  return typeof value === 'string' ? (value as CategorySlug) : undefined
})
const activeCategory = computed(() =>
  config.value.categories.find((category) => category.slug === activeCategorySlug.value),
)

function getPage() {
  const value = Array.isArray(route.query.page) ? route.query.page[0] : route.query.page
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

async function load() {
  await store.load(props.collection, activeCategorySlug.value, getPage(), COLLECTION_PAGE_SIZE)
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

onServerPrefetch(async () => {
  await load()
})

watch(
  () => [props.collection, route.params.category, route.query.page],
  () => {
    if (import.meta.env.SSR) return
    void load()
  },
  { immediate: true },
)
</script>

<template>
  <StorefrontLayout>
    <div class="bg-ivory text-black">
    <CollectionBreadcrumbs :collection="config" :category="activeCategory" />
    <CollectionHero :config="config" />
    <CategoryNavigation :collection="config" :active-category="activeCategory" />
    <CollectionIntroduction :config="config" :category-name="activeCategory?.label" :product-count="store.total" />
    <CollectionToolbar :product-count="store.total" />

    <section class="mx-auto max-w-[1536px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8" aria-label="Collection products">
      <CollectionLoadingState v-if="store.loading" />
      <CollectionErrorState v-else-if="store.error" @retry="load" />
      <CollectionEmptyState v-else-if="store.total === 0" :parent-href="`/${config.key}`" />
      <template v-else>
        <ProductGrid :products="store.items" />
        <ProductPagination :has-more="store.hasMore" :loading="store.loading" @load-more="loadMore" />
      </template>
    </section>

    <CollectionEditorialFeature :config="config" />
    </div>
  </StorefrontLayout>
</template>
