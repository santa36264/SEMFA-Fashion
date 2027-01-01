import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import { createRouterInstance } from './router'

const app = createApp(App)
app.use(createPinia())
app.use(createRouterInstance())
app.mount('#app')
