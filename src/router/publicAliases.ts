/**
 * Canonical Spanish public paths and the English /app-prefixed aliases that
 * production URLs (and older links) still hit. Vue Router history base is `/app/`
 * on web, but the SPA is also served at the site root, so both shapes must resolve.
 */

export const PUBLIC_EN_TO_ES: Readonly<Record<string, string>> = {
  '/pricing': '/planes',
  '/privacy': '/privacidad',
  '/terms': '/terminos',
}

function stripTrailingSlash(path: string): string {
  if (!path || path === '/') return '/'
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path
}

/**
 * Maps a request path to the canonical in-app path.
 * `/pricing`, `/app/pricing` and `/app/pricing/` all become `/planes`.
 * `/app` and `/app/` become `/`.
 * Paths that are already canonical are returned unchanged (slash-normalized).
 */
export function normalizePublicPath(path: string): string {
  const raw = (path || '/').split('?')[0]?.split('#')[0] || '/'
  let normalized = raw.startsWith('/') ? raw : `/${raw}`
  normalized = stripTrailingSlash(normalized)

  if (normalized === '/app') {
    normalized = '/'
  } else if (normalized.startsWith('/app/')) {
    normalized = stripTrailingSlash(normalized.slice('/app'.length) || '/')
  }

  return PUBLIC_EN_TO_ES[normalized] ?? normalized
}

export function publicPathRedirect(path: string): string | null {
  const resolved = normalizePublicPath(path)
  return resolved === stripTrailingSlash(path || '/') ? null : resolved
}
