import { renderToString } from '@vue/server-renderer'
import { createApp } from './app'
import { getCollectionConfig } from './config/collections'
import type { CollectionKey } from './types/catalog'
import type { ProductDetail } from './types/product'

export interface SeoMetadata {
  title: string
  description: string
  canonical: string
}

export interface OgMetadata {
  type: string
  title: string
  description: string
  image: string
}

interface ProductPiniaState {
  product?: ProductDetail | null
  notFound?: boolean
}

function buildProductJsonLd(product: ProductDetail, canonical: string): string | undefined {
  const priceMatch = product.price.match(/^([A-Z]{3})\s+(\d+)$/)
  const hasAvailableVariant = product.variants.some((variant) => variant.availability === 'available')
  if (!priceMatch || !hasAvailableVariant) return undefined
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.content.description ?? product.imageAlt,
    image: [product.image],
    sku: product.id,
    brand: { '@type': 'Brand', name: 'SEMFA Fashion' },
    offers: {
      '@type': 'Offer',
      url: canonical,
      price: priceMatch[2],
      priceCurrency: priceMatch[1],
      availability: 'https://schema.org/InStock',
    },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

export async function render(url: string) {
  const { app, router, pinia } = createApp(url)
  await router.push(url)
  await router.isReady()
  const html = await renderToString(app)
  const currentRoute = router.currentRoute.value
  const pathname = currentRoute.path
  const productState = pinia.state.value.product as ProductPiniaState | undefined
  const productDetail = productState?.product ?? null
  const collectionMatch = pathname.match(/^\/(men|women)(?:\/([^/]+))?/)
  let metadata: SeoMetadata = {
    title: 'SEMFA Fashion',
    description: 'The Art of Modern Style.',
    canonical: pathname,
  }
  let ogMetadata: OgMetadata | undefined
  let jsonLd: string | undefined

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

  if (currentRoute.name === 'product') {
    const product = productDetail
    if (!product) {
      metadata = {
        title: 'Product Not Found | SEMFA Fashion',
        description: 'The requested product does not exist in the SEMFA Fashion development catalog.',
        canonical: pathname,
      }
    } else {
      const description = `${product.content.description ?? `${product.name} development fixture product page.`}`
      metadata = {
        title: `${product.name} | SEMFA Fashion`,
        description,
        canonical: pathname,
      }
      ogMetadata = {
        type: 'product',
        title: product.name,
        description,
        image: product.images[0]?.url ?? product.image,
      }
      jsonLd = buildProductJsonLd(product, pathname)
    }
  }

  const piniaState = JSON.stringify(pinia.state.value).replace(/</g, '\\u003c')
  const currentRouteName = currentRoute.name
  const isNotFound =
    currentRouteName === 'not-found' ||
    currentRoute.matched.length === 0 ||
    (currentRouteName === 'product' && !productDetail)
  return { html, status: isNotFound ? 404 : 200, metadata, ogMetadata, jsonLd, piniaState }
}
