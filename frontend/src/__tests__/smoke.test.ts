import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '../App.vue'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/', component: { template: '<div/>' } }],
})

test('app mounts', async () => {
  const wrapper = mount(App, {
    global: { plugins: [createPinia(), router] },
  })
  await router.isReady()
  expect(wrapper.exists()).toBe(true)
})
