const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const sentrySource = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'boot', 'sentry.ts'),
  'utf8',
)

test('Sentry Replay masks text and blocks media', () => {
  const replayConfig = sentrySource.match(
    /Sentry\.replayIntegration\(\{([\s\S]*?)\}\)/,
  )

  assert.ok(replayConfig, 'replayIntegration configuration must exist')
  assert.match(replayConfig[1], /\bmaskAllText:\s*true\b/)
  assert.match(replayConfig[1], /\bblockAllMedia:\s*true\b/)
})
