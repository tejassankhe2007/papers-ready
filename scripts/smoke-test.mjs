// Deterministic smoke test: boots Vite's preview server in-process,
// requests every route, and checks the SPA shell is served.
import { preview } from 'vite'

const port = 4321
const server = await preview({ preview: { port, strictPort: true } })
const base = `http://localhost:${port}`

const routes = [
  '/',
  '/services',
  '/task/passport',
  '/task/passport/questions',
  '/task/passport/checklist',
  '/details-check',
  '/photo-check',
  '/fix-guide',
  '/how-it-works',
  '/sources',
  '/about',
  '/privacy',
  '/does-not-exist',
]

let failed = 0

for (const route of routes) {
  const res = await fetch(base + route)
  const html = await res.text()
  const ok =
    res.status === 200 &&
    html.includes('Papers Ready') &&
    html.includes('id="root"')

  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${route} -> ${res.status} (${html.length} bytes)`,
  )
  if (!ok) failed += 1
}

await server.close()

if (failed) {
  console.error(`\n${failed} route(s) failed`)
  process.exit(1)
}

console.log('\nAll routes served the SPA shell correctly.')
