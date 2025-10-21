import FormsView from '@/pages/FormsView.vue'
import RequestsView from '@/pages/RequestsView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: FormsView },
  { path: '/requests', component: RequestsView},
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
