import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { render } from '../entry-server'
import { routes } from '../router'
import ProductCard from '../components/collection/ProductCard.vue'
import CollectionEmptyState from '../components/collection/CollectionEmptyState.vue'
import { getCollectionConfig } from '../config/collections'

async function mountCollection(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  const pinia = createPinia()
  await router.push(path)
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [router, pinia] } })
  await new Promise((r) => setTimeout(r, 250))
  await wrapper.vm.$nextTick()
  return { wrapper }
}

describe('Stage 03 collections', () => {
  it('renders men collection with hero and products', async () => {
    const { wrapper } = await mountCollection('/men')
    expect(wrapper.text()).toContain('THE MODERN MAN.')
    expect(wrapper.text()).toContain('Development Fixture')
    expect(wrapper.findAll('[data-testid="product-grid"] article').length).toBeGreaterThan(0)
  })

  it('renders women collection with hero and products', async () => {
    const { wrapper } = await mountCollection('/women')
    expect(wrapper.text()).toContain('DEFINED BY ELEGANCE.')
    expect(wrapper.text()).toContain('Development Fixture')
  })

  it('renders category navigation and breadcrumbs for category route', async () => {
    const { wrapper } = await mountCollection('/men/shirts')
    expect(wrapper.find('nav[aria-label="Product categories"]').exists()).toBe(true)
    expect(wrapper.find('nav[aria-label="Breadcrumb"]').text()).toContain('Shirts')
  })

  it('product card shows name, price, image, and disabled wishlist control', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    await router.push('/men')
    await router.isReady()
    const product = {
      id: '1', slug: 'test', name: 'Development Fixture — Test', price: 'EUR 100',
      image: '/x.jpg', imageAlt: 'alt', collection: 'men' as const,
      categories: ['shirts' as const], colors: [{ name: 'Black', hex: '#000' }], isDevelopmentFixture: true as const,
    }
    const wrapper = mount(ProductCard, { props: { product }, global: { plugins: [router] } })
    expect(wrapper.text()).toContain('Development Fixture — Test')
    expect(wrapper.text()).toContain('EUR 100')
    expect(wrapper.find('img').attributes('alt')).toBe('alt')
    expect(wrapper.find('span.sr-only').text()).toContain('Available development colors: Black')
    const wish = wrapper.find('button[aria-label]')
    expect(wish.exists()).toBe(true)
    expect(wish.attributes('disabled')).toBeDefined()
  })

  it('renders a development fixture badge through the shared badge component', () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    const product = {
      id: '2', slug: 'test-2', name: 'Development Fixture — Badge', price: 'EUR 90',
      image: '/x.jpg', imageAlt: 'alt', collection: 'women' as const,
      categories: ['dresses' as const], colors: [{ name: 'Sand', hex: '#C5B8A5' }],
      badge: 'LIMITED EDITION' as const, isDevelopmentFixture: true as const,
    }
    const wrapper = mount(ProductCard, { props: { product }, global: { plugins: [router] } })
    expect(wrapper.text()).toContain('LIMITED EDITION')
  })

  it('pagination load more increases visible products', async () => {
    const { wrapper } = await mountCollection('/men')
    const initial = wrapper.findAll('[data-testid="product-grid"] article').length
    const btn = wrapper.findAll('button').find(b => b.text().toLowerCase().includes('load more'))
    expect(btn).toBeTruthy()
    await btn!.trigger('click')
    await new Promise((r) => setTimeout(r, 300))
    await wrapper.vm.$nextTick()
    const after = wrapper.findAll('[data-testid="product-grid"] article').length
    expect(after).toBeGreaterThan(initial)
  })

  it('redirects unknown category slugs to the not-found experience', async () => {
    const { wrapper } = await mountCollection('/men/bags')
    expect(wrapper.text()).toContain('Not Found')
  })

  it('renders the empty state component for collections without fixtures', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    await router.push('/men')
    await router.isReady()
    const wrapper = mount(CollectionEmptyState, { props: { parentHref: '/men' }, global: { plugins: [router] } })
    expect(wrapper.text()).toContain('No products currently available')
    expect(wrapper.find('a[href="/men"]').exists()).toBe(true)
  })

  it('collection configs have required fields', () => {
    const men = getCollectionConfig('men')
    const women = getCollectionConfig('women')
    expect(men.hero.headline).toBe('THE MODERN MAN.')
    expect(women.hero.headline).toBe('DEFINED BY ELEGANCE.')
    expect(men.categories.length).toBeGreaterThan(5)
    expect(women.categories.length).toBeGreaterThan(5)
  })
})

describe('SSR', () => {
  it('renders men collection page on server', async () => {
    const result = await render('/men')
    expect(result.status).toBe(200)
    expect(result.html).toContain('THE MODERN MAN.')
    expect(result.html).toContain('Development Fixture')
    expect(result.metadata.title).toContain('Men')
  })

  it('renders women category page on server with metadata', async () => {
    const result = await render('/women/dresses')
    expect(result.status).toBe(200)
    expect(result.html).toContain('DEFINED BY ELEGANCE.')
    expect(result.metadata.title).toContain('Dresses')
    expect(result.metadata.description).toContain('women')
  })

  it('returns 404 status for unknown category slugs', async () => {
    const result = await render('/men/bags')
    expect(result.status).toBe(404)
    expect(result.html).toContain('Not Found')
  })

  it('returns 404 status for unknown routes', async () => {
    const result = await render('/this-route-does-not-exist')
    expect(result.status).toBe(404)
    expect(result.html).toContain('Not Found')
  })
})
