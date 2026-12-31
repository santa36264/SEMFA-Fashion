import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import MenPage from '../pages/MenPage.vue'
import WomenPage from '../pages/WomenPage.vue'
import CategoryPage from '../pages/CategoryPage.vue'
import ProductPage from '../pages/ProductPage.vue'
import SearchPage from '../pages/SearchPage.vue'
import WishlistPage from '../pages/WishlistPage.vue'
import CartPage from '../pages/CartPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

export function createRouterInstance(url?: string) {
  return createRouter({
    history: import.meta.env.SSR
      ? createMemoryHistory(url)
      : createWebHistory(),
    routes: [
      { path: '/', name: 'home', component: HomePage },
      { path: '/men', name: 'men', component: MenPage },
      { path: '/men/:category', name: 'men-category', component: CategoryPage },
      { path: '/women', name: 'women', component: WomenPage },
      { path: '/women/:category', name: 'women-category', component: CategoryPage },
      { path: '/products/:slug', name: 'product', component: ProductPage },
      { path: '/search', name: 'search', component: SearchPage },
      { path: '/wishlist', name: 'wishlist', component: WishlistPage },
      { path: '/cart', name: 'cart', component: CartPage },
      { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
    ],
  })
}

export default createRouterInstance
