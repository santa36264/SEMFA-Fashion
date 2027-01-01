import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { render } from '../entry-server'
import { routes } from '../router'

async function mountHome() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  const pinia = createPinia()
  await router.push('/')
  await router.isReady()
  const wrapper = mount({ template: '<router-view />' }, { global: { plugins: [router, pinia] } })
  await new Promise((resolve) => setTimeout(resolve, 350))
  await wrapper.vm.$nextTick()
  return wrapper
}

describe('Stage 04.5 homepage', () => {
  it('renders the approved hero copy and primary CTA', async () => {
    const wrapper = await mountHome()
    expect(wrapper.text()).toContain('BEYOND THE ORDINARY.')
    expect(wrapper.text()).toContain('Discover a new expression of modern style.')
    expect(wrapper.text()).toContain('SHOP THE COLLECTION')
  })

  it('renders new arrivals from honest development fixtures', async () => {
    const wrapper = await mountHome()
    expect(wrapper.text()).toContain('NEW ARRIVALS')
    expect(wrapper.text()).toContain('Development catalog fixtures')
    const articles = wrapper.findAll('[data-testid="product-grid"] article')
    expect(articles.length).toBeGreaterThanOrEqual(4)
    const productLinks = wrapper.findAll('a').map((link) => link.attributes('href') ?? '')
    expect(productLinks.some((href) => href.startsWith('/products/'))).toBe(true)
  })

  it('keeps best sellers hidden without valid merchandising data', async () => {
    const wrapper = await mountHome()
    expect(wrapper.text()).not.toContain('BEST SELLERS')
  })

  it('renders shared layout chrome across the homepage', async () => {
    const wrapper = await mountHome()
    expect(wrapper.text()).toContain('DISCOVER THE NEW SEMFA COLLECTION')
    expect(wrapper.text()).toContain('© SEMFA Fashion')
    expect(wrapper.text()).toContain('Skip to content')
  })

  it('renders newsletter honesty messaging without fake success', async () => {
    const wrapper = await mountHome()
    expect(wrapper.text()).toContain('Newsletter delivery is not connected yet.')
  })
})

describe('Stage 04.5 homepage SSR', () => {
  it('server-renders hero copy and fixture-backed new arrivals', async () => {
    const result = await render('/')
    expect(result.status).toBe(200)
    expect(result.html).toContain('BEYOND THE ORDINARY.')
    expect(result.html).toContain('Development Fixture')
    expect(result.metadata.title).toBe('SEMFA Fashion')
    expect(result.piniaState).toContain('"home"')
  })
})
