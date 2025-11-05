import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Historico from '../pages/Historico.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/historico', component: Historico }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
