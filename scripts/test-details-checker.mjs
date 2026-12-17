// Runs every Details-Match Checker test suite with one command.
// Run with: npm run test:details
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

const suites = [
  { name: 'Integration (form -> compare -> privacy)', file: 'test-details-integration.mjs' },
  { name: 'Form helpers', file: 'test-details-form.mjs' },
  { name: 'Text normalisation', file: 'test-normalise-details.mjs' },
  { name: 'Detail comparison', file: 'test-compare-details.mjs' },
  { name: 'Format checks', file: 'test-format-checks.mjs' },
]

let totalPassed = 0
let totalFailed = 0
let failedSuites = 0

for (const suite of suites) {
  const result = spawnSync(process.execPath, [join(here, suite.file)], {
    encoding: 'utf8',
  })
  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`
  const passed = (output.match(/^PASS /gm) ?? []).length
  const failed = (output.match(/^FAIL /gm) ?? []).length
  const ok = !result.error && result.status === 0 && failed === 0

  totalPassed += passed
  totalFailed += failed

  const counts = failed
    ? `${passed} passed, ${failed} failed`
    : `${passed} passed`
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${suite.name} (${counts})`)

  if (!ok) {
    failedSuites += 1
    if (result.error) {
      console.log(`      Could not run suite: ${result.error.message}`)
    } else {
      const lines = output
        .trim()
        .split(/\r?\n/)
        .map((line) => `      ${line}`)
      console.log(lines.join('\n'))
    }
  }
}

const summary = `${totalPassed} tests passed${
  totalFailed ? `, ${totalFailed} failed` : ''
} across ${suites.length} suites.`
console.log(`\n${summary}`)

if (failedSuites) {
  console.error(`\n${failedSuites} suite(s) failed`)
  process.exit(1)
}

console.log('All Details-Match Checker tests passed.')
