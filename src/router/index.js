import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ReportFraudView from '../views/ReportFraudView.vue'
import TrackCaseView from '../views/TrackCaseView.vue'
import ScamAwarenessView from '../views/ScamAwarenessView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/report',
      name: 'report',
      component: ReportFraudView,
    },
    {
      path: '/track',
      name: 'track',
      component: TrackCaseView,
    },
    {
      path: '/awareness',
      name: 'awareness',
      component: ScamAwarenessView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
  ],
})

export default router
