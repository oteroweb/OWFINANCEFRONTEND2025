import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { normalizePublicPath, publicPathRedirect } from '../../src/router/publicAliases.ts'

describe('normalizePublicPath', () => {
  it('redirige los slugs en inglés a las páginas canónicas en español', () => {
    assert.equal(normalizePublicPath('/pricing'), '/planes')
    assert.equal(normalizePublicPath('/privacy'), '/privacidad')
    assert.equal(normalizePublicPath('/terms'), '/terminos')
  })

  it('acepta los mismos slugs bajo el prefijo /app', () => {
    assert.equal(normalizePublicPath('/app/pricing'), '/planes')
    assert.equal(normalizePublicPath('/app/privacy'), '/privacidad')
    assert.equal(normalizePublicPath('/app/terms'), '/terminos')
    assert.equal(normalizePublicPath('/app/pricing/'), '/planes')
  })

  it('trata /app y /app/ como la entrada de la SPA', () => {
    assert.equal(normalizePublicPath('/app'), '/')
    assert.equal(normalizePublicPath('/app/'), '/')
  })

  it('conserva las rutas públicas en español y el flujo autenticado', () => {
    assert.equal(normalizePublicPath('/planes'), '/planes')
    assert.equal(normalizePublicPath('/privacidad'), '/privacidad')
    assert.equal(normalizePublicPath('/terminos'), '/terminos')
    assert.equal(normalizePublicPath('/funciones'), '/funciones')
    assert.equal(normalizePublicPath('/login'), '/login')
    assert.equal(normalizePublicPath('/user/home'), '/user/home')
    assert.equal(normalizePublicPath('/app/user/home'), '/user/home')
    assert.equal(normalizePublicPath('/app/planes'), '/planes')
  })

  it('no redirige cuando el path ya es canónico', () => {
    assert.equal(publicPathRedirect('/planes'), null)
    assert.equal(publicPathRedirect('/'), null)
    assert.equal(publicPathRedirect('/pricing'), '/planes')
    assert.equal(publicPathRedirect('/app'), '/')
    assert.equal(publicPathRedirect('/app/privacy'), '/privacidad')
  })
})
