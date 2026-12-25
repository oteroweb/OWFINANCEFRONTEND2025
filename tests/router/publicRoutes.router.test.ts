import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { createMemoryHistory, createRouter } from 'vue-router'
import { publicPathRedirect } from '../../src/router/publicAliases.ts'

const stub = { template: '<div />' }

function createTestRouter(base: string) {
  const router = createRouter({
    history: createMemoryHistory(base),
    routes: [
      {
        path: '/',
        component: stub,
        children: [
          { path: '', name: 'landing', component: stub },
          { path: 'planes', name: 'planes', component: stub },
          { path: 'pricing', redirect: { name: 'planes' } },
          { path: 'terminos', name: 'terminos', component: stub },
          { path: 'terms', redirect: { name: 'terminos' } },
          { path: 'privacidad', name: 'privacidad', component: stub },
          { path: 'privacy', redirect: { name: 'privacidad' } },
        ],
      },
      { path: '/login', name: 'login', component: stub },
      { path: '/user/home', name: 'user-home', component: stub },
      { path: '/app', redirect: '/' },
      {
        path: '/app/:pathMatch(.*)*',
        redirect: (to) => {
          const raw = to.params.pathMatch
          const segments = (Array.isArray(raw) ? raw : raw ? [String(raw)] : [])
            .flatMap((segment) => String(segment).split('/'))
            .filter(Boolean)
          const joined = segments.length > 0 ? `/${segments.join('/')}` : '/'
          const canonical = publicPathRedirect(joined) ?? joined
          return { path: canonical }
        },
      },
      { path: '/:catchAll(.*)*', name: 'not-found', component: stub },
    ],
  })

  router.beforeEach((to) => {
    const canonical = publicPathRedirect(to.path)
    if (canonical) return canonical
    return true
  })

  return router
}

async function resolveName(base: string, path: string) {
  const router = createTestRouter(base)
  await router.push(path)
  await router.isReady()
  return {
    name: router.currentRoute.value.name,
    path: router.currentRoute.value.path,
  }
}

describe('public router aliases', () => {
  for (const base of ['/', '/app/']) {
    it(`resuelve aliases en inglés con history base ${base}`, async () => {
      assert.deepEqual(await resolveName(base, '/pricing'), { name: 'planes', path: '/planes' })
      assert.deepEqual(await resolveName(base, '/privacy'), { name: 'privacidad', path: '/privacidad' })
      assert.deepEqual(await resolveName(base, '/terms'), { name: 'terminos', path: '/terminos' })
    })

    it(`resuelve /app y slugs bajo /app con history base ${base}`, async () => {
      assert.deepEqual(await resolveName(base, '/app'), { name: 'landing', path: '/' })
      assert.deepEqual(await resolveName(base, '/app/'), { name: 'landing', path: '/' })
      assert.deepEqual(await resolveName(base, '/app/pricing'), { name: 'planes', path: '/planes' })
      assert.deepEqual(await resolveName(base, '/app/privacy'), { name: 'privacidad', path: '/privacidad' })
      assert.deepEqual(await resolveName(base, '/app/terms'), { name: 'terminos', path: '/terminos' })
    })

    it(`conserva rutas en español y login con history base ${base}`, async () => {
      assert.deepEqual(await resolveName(base, '/planes'), { name: 'planes', path: '/planes' })
      assert.deepEqual(await resolveName(base, '/privacidad'), { name: 'privacidad', path: '/privacidad' })
      assert.deepEqual(await resolveName(base, '/terminos'), { name: 'terminos', path: '/terminos' })
      assert.deepEqual(await resolveName(base, '/login'), { name: 'login', path: '/login' })
    })
  }
})
