import Auth from '@/routes/Auth.vue'
import Dash from '@/routes/Dash.vue'
import Infra from '@/routes/Infra.vue'
import Log from '@/routes/Log.vue'
import Map from '@/routes/Map.vue'
import Registry from '@/routes/Registry.vue'
import Resources from '@/routes/Resources.vue'
import { useAuthStore } from '@/stores/auth'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Dash },
    { path: '/auth', component: Auth },
    { path: '/reg', component: Registry },
    { path: '/res', component: Resources },
    { path: '/infra', component: Infra },
    { path: '/log', component: Log },
    { path: '/map', component: Map },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.initialize()
  if (!auth.ready) {
    await auth.initialize()
  }

  if (!auth.user && to.fullPath !== '/auth') {
    return '/auth'
  }
  if (auth.user && to.fullPath == '/auth') {
    return '/'
  }
})

export default router
