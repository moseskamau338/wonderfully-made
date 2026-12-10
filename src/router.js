import { createRouter, createWebHashHistory } from 'vue-router'
import Welcome from './views/Welcome.vue'
import Journey from './views/Journey.vue'
import ModuleView from './views/ModuleView.vue'
import Review from './views/Review.vue'
import Profile from './views/Profile.vue'
import About from './views/About.vue'
import { state } from './store/progress'

const routes = [
  { path: '/', component: Welcome },
  { path: '/journey', component: Journey, meta: { auth: true } },
  { path: '/m/:id', component: ModuleView, meta: { auth: true }, props: true },
  { path: '/review', component: Review, meta: { auth: true } },
  { path: '/me', component: Profile, meta: { auth: true } },
  { path: '/about', component: About },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  if (to.meta.auth && !state.current) return '/'
})

export default router
