import { renderToString } from '@vue/server-renderer'
import { createApp } from './app'
import { getCollectionConfig } from './config/collections'
import type { CollectionKey } from './types/catalog'

export interface SeoMetadata {
  title: string
  description: string
  canonical: string
}

export async function render(url: string) {
  const { app, router, pinia } = createApp(url)
  await router.push(url)
  await router.isReady()
  const html = await renderToString(app)
  const pathname = router.currentRoute.value.path
  const collectionMatch = pathname.match(/^\/(men|women)(?:\/([^/]+))?/)
  let metadata: SeoMetadata = {
    title: 'SEMFA Fashion',
    description: 'The Art of Modern Style.',
    canonical: pathname,
  }

  if (collectionMatch) {
    const collection = collectionMatch[1] as CollectionKey
    const categorySlug = collectionMatch[2]
    const config = getCollectionConfig(collection)
    const category = config.categories.find((item) => item.slug === categorySlug)
    metadata = {
      title: category
        ? `${category.label} — ${config.label} | SEMFA Fashion`
        : `${config.label} Collection | SEMFA Fashion`,
      description: category
        ? `Explore the SEMFA Fashion ${config.label.toLowerCase()} ${category.label.toLowerCase()} collection. Development fixture catalog.`
        : `${config.description} Development fixture catalog.`,
      canonical: pathname,
    }
  }

  const piniaState = JSON.stringify(pinia.state.value).replace(/</g, '\\u003c')
  const currentRoute = router.currentRoute.value
  const isNotFound = currentRoute.name === 'not-found' || currentRoute.matched.length === 0
  return { html, status: isNotFound ? 404 : 200, metadata, piniaState }
}
