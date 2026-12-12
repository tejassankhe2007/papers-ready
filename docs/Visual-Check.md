# Browser checks (responsive, Hindi, question flow)

`npm run test:visual` drives a real Chrome over the DevTools Protocol. It is the
only check that measures the rendered page, so it is what the responsive and
Hindi claims in the README and handoff are based on.

## What it checks

For every route × width × language case (160 total):

- `document.documentElement.lang` matches the active language.
- No horizontal overflow: `scrollWidth <= innerWidth`.
- Every visible `button`, `input`, `summary`, `select` and `textarea` is at
  least 44px tall. Visually hidden inputs (the `sr-only` checkboxes, whose
  visible target is the wrapping label) are excluded by measuring 4px+ only.
- No console errors or uncaught exceptions.
- Screenshots are written to `.screens/` for the flagged cases.

Widths covered: 360, 375, 390, 430, 768, 1024, 1280 and 1440. Routes covered:
home, About, question flow, checklist, the Maharashtra income, ration and
domicile tasks, a Coming soon service, an unknown service and the 404 page, in
English and Hindi.

It also walks the question flow: answer question 1, reload, confirm the next
question and the saved answer come back, press Back, confirm the earlier answer
is still selected, then press Start over and confirm the draft is cleared.

## How to run it

Two terminals, from the `papers-ready` folder.

```powershell
# 1. Serve the production build (build first if the source changed)
npm run build
npm run preview -- --port 4173 --strictPort
```

```powershell
# 2. Start Chrome with remote debugging, pointing at the preview server
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new `
  --disable-gpu --remote-debugging-port=9222 `
  --user-data-dir="$PWD\.screens\profile" "http://localhost:4173/"
```

```powershell
# 3. Run the checks
npm run test:visual
```

Use `localhost`, not `127.0.0.1`: on this machine Vite's preview server binds to
`localhost`, and `127.0.0.1` returns a connection error.

Override the targets with environment variables if the ports differ:

```powershell
$env:VISUAL_BASE_URL = "http://localhost:4173"
$env:VISUAL_DEBUG_URL = "http://localhost:9222"
```

## Limitations

- It is not a substitute for a physical phone test. It measures a desktop
  Chrome with an emulated viewport, so touch behaviour, on-screen keyboards and
  real font rendering on a phone are still unverified.
- Screenshots use `captureBeyondViewport`, so very long pages (the Hindi
  checklist) are captured in full rather than one screen at a time.
- The check fails on console **errors** only; warnings are not treated as
  failures.
