// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

// Lazy imports (code-splitting)
const SearchPage   = () => import('@/views/SearchPage.vue')
const ResultsPage  = () => import('@/views/ResultsPage.vue')
const DocViewPage  = () => import('@/views/DocViewPage.vue')
const AdminNewDoc  = () => import('@/views/AdminNewDoc.vue')
const LoginPage    = () => import('@/views/LoginPage.vue')

const routes = [
  // Public
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { requiresAuth: false },
  },

  // Protected
  {
    path: '/',
    name: 'search',
    component: SearchPage,
    meta: { requiresAuth: false },
  },
  {
    path: '/results',
    name: 'results',
    component: ResultsPage,
    meta: { requiresAuth: false },
  },
  {
    path: '/doc/:id',
    name: 'doc',
    component: DocViewPage,
    meta: { requiresAuth: false },
    props: true,
  },
  {
    path: '/admin/new-doc',
    name: 'admin-new-doc',
    component: AdminNewDoc,
    meta: { requiresAuth: false },
  },

  // (optional) catch-all 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue').catch(() => ({ template: '<div class="p-6">Not Found</div>' })),
    meta: { requiresAuth: false },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// Global auth guard
router.beforeEach((to, _from, next) => {
  const { isAuthenticated } = useAuth()

  if (to.meta?.requiresAuth && !isAuthenticated.value) {
    // redirect to login and keep intended path
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  // If user is already logged in and goes to /login, bounce them to redirect or home
  if (to.name === 'login' && isAuthenticated.value) {
    const redirect = (to.query.redirect as string) || { name: 'search' }
    return next(redirect)
  }

  next()
})

export default router
