# Papers Ready

**DigiLocker stores your papers. We tell you if they will actually get accepted.**

Papers Ready is a mobile-first guidance tool for Indian government services.
Pick a task (passport, driving licence, PAN, Aadhaar and more), answer a few
simple questions, and get the exact document checklist for your situation —
with official sources and the top reasons people get rejected.

> This is a guidance tool. Always confirm details on the official website
> before visiting an office.

## Tech stack

- React + Vite (JavaScript / JSX)
- Tailwind CSS v3
- React Router
- lucide-react icons
- JSON data + localStorage (no backend, no login)

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`). If `localhost`
resolves to IPv6 on Windows, use `http://127.0.0.1:5173`.

## Build and test

```bash
npm run build      # production build into dist/
npm run lint       # oxlint
npm run test:logic # buildChecklist + readiness test cases
npm run test:storage # localStorage key, read, write and clear tests
npm run test:data    # sources, alternatives, tips, help channels and trust fields
npm run test:smoke # boots the preview server and checks every route
```

## Project structure

```
src/
  components/   Navbar, Footer, Layout, TaskCard, DocumentItem,
                RejectionTips, OfficeInfo, HelpPanel, TrustPanel
  pages/        Home, Questions, Checklist, About, NotFound
  data/         tasks.json, taskCatalog.js
  utils/        buildChecklist.js, checklistStorage.js
  index.css     Tailwind entry + design tokens
tailwind.config.js   Brand colours and fonts
vercel.json          SPA rewrite so deep links work on refresh
public/_redirects    Netlify equivalent
docs/                Blueprint and step prompts
scripts/             Logic + smoke tests
```

## Data sources

The Passport task was checked against these official pages on 11 Dec 2026:

- https://www.passportindia.gov.in/psp/onlineHtml/feeDocument
- https://www.passportindia.gov.in/psp/docAdvisor/attachmentAdvFreshInp
- https://www.passportindia.gov.in/psp/GettingStarted
- https://www.passportindia.gov.in/psp/apply
- https://www.passportindia.gov.in/psp/FeeCalculator
- https://services1.passportindia.gov.in/psp/FaqServicesAvailable

Official help channels were checked on 12 Dec 2026:

- https://www.passportindia.gov.in/psp/CallCenter
- https://www.passportindia.gov.in/psp/ContactUs
- https://www.passportindia.gov.in/psp/FaqCallCentre

Known caveats:

- Processing time is not published as a fixed number; the app says to check
  the official site.
- The official fee page lists ₹2,500 for a 36-page adult passport, while an RPO
  advisory PDF shows ₹1,500. The app tells users to confirm on the official Fee
  Calculator.

## Deploy

The repo is ready for Vercel (or Netlify). `vercel.json` rewrites every path
to `index.html`, so refreshing `/task/passport/checklist` works.

## Docs

- `docs/Reject-Proof-Checker-Project-Blueprint.md` — the source of truth.
- `docs/Papers-Ready-Step-Prompts.md` — build steps and master prompt.
