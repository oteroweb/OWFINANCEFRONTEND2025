import { readFile } from 'node:fs/promises'

const componentPath = new URL('../src/components/SmartTransactionModal.vue', import.meta.url)
const source = await readFile(componentPath, 'utf8')
const voiceBlock = source.slice(
  source.indexOf('async function stopVoice()'),
  source.indexOf('// ── OCR / Photo ───────────────────────────────────────────')
)
const photoBlock = source.slice(
  source.indexOf('// ── OCR / Photo ───────────────────────────────────────────'),
  source.indexOf('// ── Auto IA text ──────────────────────────────────────────')
)
const textBlock = source.slice(
  source.indexOf('async function runTextAi()'),
  source.indexOf('// ── OWF-319 (capa 1)')
)

const checks = [
  ['OCR sends file.name as the instruction', /extractFromImage\('ocr', file\.name, base64\)/.test(photoBlock)],
  ['OCR does not direct-create', !photoBlock.includes('createDirectlyFromAiResult')],
  ['voice direct-create remains enabled', voiceBlock.includes('createDirectlyFromAiResult(result)')],
  ['text direct-create remains enabled', textBlock.includes('createDirectlyFromAiResult(result)')],
]

const failures = checks.filter(([, passed]) => !passed)
for (const [label, passed] of checks) console.log(`${passed ? 'PASS' : 'FAIL'}: ${label}`)

if (failures.length) process.exitCode = 1
