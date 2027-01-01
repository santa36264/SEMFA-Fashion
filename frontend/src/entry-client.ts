import { createApp } from './app'
import './style.css'

const { app, router, pinia } = createApp()

const initialState = (window as unknown as { __PINIA_STATE__?: string | object }).__PINIA_STATE__
if (initialState) {
  pinia.state.value = typeof initialState === 'string' ? JSON.parse(initialState) : initialState
}

router.isReady().then(() => {
  app.mount('#app', true)
})
