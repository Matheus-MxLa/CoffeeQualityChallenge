import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RankingView from '../views/RankingView.vue'
import CoffeeList from '@/components/card/CoffeeList.vue'
import ErroView from '../views/ErroView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    { 
      path: '/avaliacoes',
      name: 'avaliacoes',
      component: CoffeeList,
    },
    {
      path: '/ranking',
      name: 'ranking',
      component: RankingView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'erro',
      component: ErroView,
    },
  ],
})

export default router
