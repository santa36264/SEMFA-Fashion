import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { render } from '../entry-server'
import { routes } from '../router'
import {
  loadRecentlyViewed,
  persistRecentlyViewed,
  RECENTLY_VIEWED_LIMIT,
  type KeyValueStorage,
} from '../services/recentlyViewedService'
import { useRecentlyViewedStore } from '../stores/recentlyViewedStore'
import type { ProductDetail, RecentlyViewedEntry } from '../types/product'

async function mountRoute(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  const pinia = createPinia()
  await router.push(path)
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [router, pinia] } })
  await new Promise((resolve) => setTimeout(resolve, 300))
  await wrapper.vm.$nextTick()
  return { wrapper, router }
}

async function findButton(wrapper: ReturnType<typeof mount>, label: string) {
  const button = wrapper.findAll('button').find((candidate) => candidate.attributes('aria-label') === label)
  expect(button).toBeTruthy()
  return button!
}

function fixtureProduct(overrides: Partial<ProductDetail> = {}): ProductDetail {
  return {
    id: 'fixture-x',
    slug: 'fixture-x',
    name: 'Development Fixture — X',
    price: 'EUR 100',
    image: '/x.jpg',
    imageAlt: 'alt',
    collection: 'men',
    categories: ['clothing', 'shirts'],
    colors: [{ name: 'Black', hex: '#171717' }],
    isDevelopmentFixture: true,
    sizeScale: 'letter',
    sizes: ['S', 'M'],
    variants: [
      { id: 'fixture-x-black-s', color: 'Black', size: 'S', availability: 'available', stock: 3 },
      { id: 'fixture-x-black-m', color: 'Black', size: 'M', availability: 'available' },
    ],
    images: [{ url: '/x.jpg', alt: 'alt', view: 'front' }],
    content: { description: 'Development fixture product record.' },
    relatedSlugs: [],
    ...overrides,
  } as ProductDetail
}

describe('Stage 04 product details', () => {
  it('renders product information, gallery, breadcrumbs, and related products', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    expect(wrapper.text()).toContain('Development Fixture — Tailored Shirt')
    expect(wrapper.text()).toContain('EUR 120')
    expect(wrapper.find('nav[aria-label="Breadcrumb"]').text()).toContain('Shirts')
    expect(wrapper.find('section[aria-label="Product gallery"]').exists()).toBe(true)
    expect(wrapper.find('img[fetchpriority="high"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('You may also like')
    const relatedLinks = wrapper.findAll('a').map((link) => link.attributes('href') ?? '')
    expect(relatedLinks).not.toContain('/products/modern-tailored-shirt')
    expect(wrapper.text()).toContain('not SEMFA inventory')
  })

  it('shows unavailable variant sizes as disabled for a selected color', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    const colorButton = await findButton(wrapper, 'Select color Black')
    await colorButton.trigger('click')
    await wrapper.vm.$nextTick()
    const unavailableSize = await findButton(wrapper, 'Size XL unavailable for this color')
    expect(unavailableSize.attributes('disabled')).toBeDefined()
    const availableSize = await findButton(wrapper, 'Select size M')
    expect(availableSize.attributes('disabled')).toBeUndefined()
  })

  it('validates purchase actions before submission', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    const bagButton = wrapper.findAll('button').find((button) => button.text().toLowerCase().includes('add to bag'))
    expect(bagButton).toBeTruthy()
    await bagButton!.trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Please select a color and size')
  })

  it('accepts a complete selection and reports the Stage 06 boundary honestly', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    const sizeButton = await findButton(wrapper, 'Select size M')
    await sizeButton.trigger('click')
    await wrapper.vm.$nextTick()
    const bagButton = wrapper.findAll('button').find((button) => button.text().toLowerCase().includes('add to bag'))
    await bagButton!.trigger('click')
    await new Promise((resolve) => setTimeout(resolve, 450))
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Stage 06')
  })

  it('caps quantity at the fixture stock limit', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    const increase = await findButton(wrapper, 'Increase quantity')
    for (let index = 0; index < 6; index += 1) {
      await increase.trigger('click')
    }
    await wrapper.vm.$nextTick()
    const input = wrapper.find('input[aria-label="Quantity"]')
    expect((input.element as HTMLInputElement).value).toBe('3')
  })

  it('opens and closes the size guide dialog with keyboard support', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    const trigger = wrapper.findAll('button').find((button) => button.text().toLowerCase().includes('size guide'))
    expect(trigger).toBeTruthy()
    await trigger!.trigger('click')
    await wrapper.vm.$nextTick()
    const dialog = wrapper.find('[role="dialog"]')
    expect(dialog.exists()).toBe(true)
    expect(dialog.text()).toContain('Letter sizing')
    expect(dialog.text()).toContain('measurement')
    await dialog.trigger('keydown', { key: 'Escape' })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('auto-selects the single size for one-size fixtures', async () => {
    const { wrapper } = await mountRoute('/products/editorial-accessory')
    expect(wrapper.text()).toContain('Development fixture availability: available')
    const bagButton = wrapper.findAll('button').find((button) => button.text().toLowerCase().includes('add to bag'))
    await bagButton!.trigger('click')
    await new Promise((resolve) => setTimeout(resolve, 450))
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('Stage 06')
  })

  it('renders only content sections with valid fixture data', async () => {
    const { wrapper } = await mountRoute('/products/modern-tailored-shirt')
    expect(wrapper.text()).toContain('Description')
    expect(wrapper.text()).toContain('Product details')
    expect(wrapper.text()).not.toContain('Materials')
    expect(wrapper.text()).not.toContain('Care instructions')
    expect(wrapper.text()).not.toContain('Delivery information')
    expect(wrapper.text()).not.toContain('Returns information')
  })

  it('renders the not-found experience for unknown product slugs', async () => {
    const { wrapper } = await mountRoute('/products/no-such-item')
    expect(wrapper.text()).toContain('Product not found')
  })
})

describe('Recently viewed persistence', () => {
  function memoryStorage(): KeyValueStorage & { dump(): string | null } {
    let value: string | null = null
    return {
      getItem: () => value,
      setItem: (_key: string, next: string) => {
        value = next
      },
      dump: () => value,
    }
  }

  function entry(slug: string): RecentlyViewedEntry {
    return { slug, name: `Fixture ${slug}`, price: 'EUR 10', image: '/x.jpg', imageAlt: 'alt' }
  }

  it('round-trips entries and filters malformed data', () => {
    const storage = memoryStorage()
    persistRecentlyViewed([entry('a'), entry('b')], storage)
    const loaded = loadRecentlyViewed(storage)
    expect(loaded.map((item) => item.slug)).toEqual(['a', 'b'])
    storage.setItem('semfa:recently-viewed:v1', '{"broken":true')
    expect(loadRecentlyViewed(storage)).toEqual([])
    storage.setItem('semfa:recently-viewed:v1', JSON.stringify([{ slug: 'x' }, entry('y')]))
    expect(loadRecentlyViewed(storage).map((item) => item.slug)).toEqual(['y'])
  })

  it('keeps a bounded, duplicate-free history through the store', () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const store = useRecentlyViewedStore()
    for (let index = 0; index < RECENTLY_VIEWED_LIMIT + 3; index += 1) {
      store.record(fixtureProduct({ slug: `fixture-${index}`, id: `fixture-${index}` }))
    }
    store.record(fixtureProduct({ slug: 'fixture-2', id: 'fixture-2', name: 'Development Fixture — X' }))
    expect(store.entries.length).toBe(RECENTLY_VIEWED_LIMIT)
    expect(store.entries[0].slug).toBe('fixture-2')
    const slugs = store.entries.map((item) => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})

describe('Stage 04 SSR', () => {
  it('renders the product page with SEO metadata and structured data', async () => {
    const result = await render('/products/modern-tailored-shirt')
    expect(result.status).toBe(200)
    expect(result.html).toContain('Development Fixture — Tailored Shirt')
    expect(result.metadata.title).toContain('Tailored Shirt')
    expect(result.metadata.description).toContain('Development fixture product record')
    expect(result.ogMetadata?.type).toBe('product')
    expect(result.ogMetadata?.image).toContain('hero')
    expect(result.jsonLd).toContain('"@type":"Product"')
    expect(result.jsonLd).toContain('"price":"120"')
    expect(result.jsonLd).toContain('"priceCurrency":"EUR"')
  })

  it('returns 404 with not-found metadata for unknown product slugs', async () => {
    const result = await render('/products/no-such-item')
    expect(result.status).toBe(404)
    expect(result.html).toContain('Product not found')
    expect(result.metadata.title).toContain('Product Not Found')
    expect(result.jsonLd).toBeUndefined()
  })
})
