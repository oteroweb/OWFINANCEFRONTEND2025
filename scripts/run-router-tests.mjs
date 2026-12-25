import { spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { build } from 'esbuild'

const cacheRoot = join(process.cwd(), 'node_modules/.cache')
await mkdir(cacheRoot, { recursive: true })
const outdir = await mkdtemp(join(cacheRoot, 'owf-router-tests-'))

try {
  await build({
    entryPoints: [
      'tests/router/publicAliases.test.ts',
      'tests/router/publicRoutes.router.test.ts',
    ],
    outdir,
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    sourcemap: false,
  })

  const result = spawnSync(
    process.execPath,
    [
      '--test',
      join(outdir, 'publicAliases.test.js'),
      join(outdir, 'publicRoutes.router.test.js'),
    ],
    { stdio: 'inherit' },
  )

  process.exitCode = result.status ?? 1
} finally {
  await rm(outdir, { recursive: true, force: true })
}
