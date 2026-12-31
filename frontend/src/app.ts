import { createApp as createVueApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createRouterInstance } from './router'

export function createApp(url?: string) {
  const app = createVueApp(App)
  const router = createRouterInstance(url)
  const pinia = createPinia()
  app.use(router)
  app.use(pinia)
  return { app, router, pinia }
}
