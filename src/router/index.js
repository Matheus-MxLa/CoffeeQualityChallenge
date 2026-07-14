import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/universidadesfiltro',
      name: 'filtro',
      component: paginaFiltroList,
    },
  ],
  component: () => import('../views/AboutView.vue'),
})

export default router
