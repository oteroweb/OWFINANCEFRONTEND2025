import type { RouteLocationGeneric, RouteRecordRaw } from 'vue-router'
import { authRoutes } from './auth.routes'
import { adminRoutes } from './admin.routes'
import { userRoutes } from './user.routes'
import { publicRoutes } from './public.routes'
import { normalizePublicPath } from './publicAliases'

function redirectAppPrefixedPath(to: RouteLocationGeneric) {
  const raw = to.params.pathMatch
  const segments = (Array.isArray(raw) ? raw : raw ? [String(raw)] : [])
    .flatMap((segment) => String(segment).split('/'))
    .filter(Boolean)
  const joined = segments.length > 0 ? `/${segments.join('/')}` : '/'
  return {
    path: normalizePublicPath(joined),
    query: to.query,
    hash: to.hash,
  }
}

const routes: RouteRecordRaw[] = [
  ...publicRoutes,
  ...authRoutes,
  ...adminRoutes,
  ...userRoutes,
  // Friendly alias: decide dashboard based on auth role; fallback to login
  {
    path: '/dashboard',
    redirect: () => {
      const token = localStorage.getItem('token')
      const role = localStorage.getItem('role')
      if (!token) return '/login'
      if (role === 'admin') return '/admin'
      if (role === 'user') return '/user/home'
      return '/login'
    }
  },
  // Short aliases
  {
    path: '/home',
    redirect: '/user/home'
  },
  // El hosting sirve la SPA en / y en /app/. Si el history base no recorta
  // el prefijo (p. ej. base `/`), estas entradas evitan el 404 del catch-all.
  {
    path: '/app',
    redirect: '/',
  },
  {
    path: '/app/:pathMatch(.*)*',
    redirect: redirectAppPrefixedPath,
  },
  // Catch-all 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
];

export default routes;
