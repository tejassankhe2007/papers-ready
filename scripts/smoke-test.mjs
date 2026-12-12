// Deterministic smoke test: boots Vite's preview server in-process,
// requests every route, and checks the SPA shell is served.
import { preview } from 'vite'

const port = 4321
const server = await preview({ preview: { port, strictPort: true } })
const base = `http://localhost:${port}`

const routes = [
  '/',
  '/about',
  '/task/passport',
  '/task/passport/checklist?applicationType=fresh&age=adult&serviceType=normal&employment=other',
  '/task/voter-id',
  '/task/income-certificate',
  '/task/ration-card',
  '/task/domicile-certificate',
  '/task/bank-account',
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

// The social preview and branding tags are generated at build time; check
// they survived into the served HTML.
const home = await fetch(`${base}/`)
const homeHtml = await home.text()
const seoChecks = [
  ['<title>Papers Ready', 'page title'],
  ['property="og:image"', 'og:image'],
  ['property="og:title"', 'og:title'],
  ['property="og:description"', 'og:description'],
  ['name="twitter:card"', 'twitter:card'],
  ['name="theme-color"', 'theme colour'],
  ['rel="icon"', 'favicon'],
]

for (const [needle, label] of seoChecks) {
  const ok = homeHtml.includes(needle)
  console.log(`${ok ? 'PASS' : 'FAIL'}  metadata — ${label}`)
  if (!ok) failed += 1
}

await server.close()

if (failed) {
  console.error(`\n${failed} route(s) failed`)
  process.exit(1)
}

console.log('\nAll routes served the SPA shell correctly.')
