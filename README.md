# Papers Ready

**DigiLocker stores your papers. We tell you if they will actually get accepted.**

Papers Ready is a mobile-first guidance tool for Indian government services.
Pick a task (passport, driving licence, PAN, Aadhaar and more), answer a few
simple questions, and get the exact document checklist for your situation —
with official sources, the top reasons people get rejected, a shareable link
and a printable one-page checklist.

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
npm run test:logic   # buildChecklist + readiness test cases
npm run test:storage # localStorage key, read, write and clear tests
npm run test:data    # sources, alternatives, tips, help channels and trust fields
npm run test:share   # share URL building and invalid-answer handling
npm run test:smoke   # boots the preview server and checks every route
```

## Project structure

```
src/
  components/   Navbar, Footer, Layout, TaskCard, DocumentItem,
                RejectionTips, OfficeInfo, HelpPanel, TrustPanel,
                PrintChecklist
  pages/        Home, Questions, Checklist, About, NotFound
  data/         tasks.json, taskCatalog.js
  utils/        buildChecklist.js, checklistStorage.js, shareLink.js
  index.css     Tailwind entry, design tokens and print styles
tailwind.config.js   Brand colours and fonts
vercel.json          SPA rewrite so deep links work on refresh
public/_redirects    Netlify equivalent
docs/                Blueprint and step prompts
scripts/             Logic, storage, data, share and smoke tests
```

## Share and print

- **Share checklist** opens the phone's share menu where the browser supports
  it. Otherwise it copies the link, with a visible link as a second fallback.
- A share link contains only the task id and the selected option values — never
  names, document numbers or ticks. Opening it rebuilds the same checklist
  without a database.
- **Print / Save as PDF** uses a compact print-only view with the documents,
  office info, disclaimer, official source and last-verified date. Navigation,
  buttons and help sections are left out.
- Missing or unrecognised answers show a friendly message with a link back to
  the questions instead of an empty checklist.

## Data sources

The app currently covers five services. Every task shows its full source list
inside the checklist under “Sources checked”, with the date each page was
checked. Primary official sources are:

**Passport** — checked 11–12 Dec 2026:

- https://www.passportindia.gov.in/psp/onlineHtml/feeDocument
- https://www.passportindia.gov.in/psp/docAdvisor/attachmentAdvFreshInp
- https://www.passportindia.gov.in/psp/GettingStarted
- https://www.passportindia.gov.in/psp/apply
- https://www.passportindia.gov.in/psp/FeeCalculator
- https://services1.passportindia.gov.in/psp/FaqServicesAvailable
- https://www.passportindia.gov.in/psp/CallCenter
- https://www.passportindia.gov.in/psp/ContactUs

**Driving Licence** — checked 12 Dec 2026:

- https://parivahan.gov.in/en/content/learners-license
- https://parivahan.gov.in/en/content/permanent-license
- https://parivahan.gov.in/en/content/licensing-related-fees-charges
- https://parivahan.gov.in/en/forms-all?field_form_category_target_id=14
- https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do

**PAN Card** — checked 12 Dec 2026:

- https://tinpan.proteantech.in/services/pan/pan-introduction.html
- https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html
- https://www.incometaxindia.gov.in/tax-services/apply-for-pan
- https://www.incometaxindia.gov.in/pan

**Aadhaar Update** — checked 12 Dec 2026:

- https://uidai.gov.in/en/updating-data-on-aadhaar
- https://uidai.gov.in/en/enrolment-and-update
- https://uidai.gov.in/en/aadhaar-seva-kendra
- https://uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf
- https://uidai.gov.in/en/aadhaar-online-services

**Voter ID** — checked 12 Dec 2026:

- https://voters.eci.gov.in/
- https://voters.eci.gov.in/formspdf/Form_6_English.pdf
- https://voters.eci.gov.in/formspdf/Form_8_English.pdf
- https://voters.eci.gov.in/formspdf/Declaration_Form_English.pdf
- https://www.eci.gov.in/faq/2/12
- https://voters.eci.gov.in/HomePageFaq

Known caveats:

- Passport processing time is not published as a fixed number; the app says to
  check the official site.
- The official Passport fee page lists ₹2,500 for a 36-page adult passport, while
  an RPO advisory PDF shows ₹1,500. The app tells users to confirm on the
  official Fee Calculator.
- PAN has an Aadhaar-as-PODB conflict and older fee figures. Aadhaar has
  conflicting ₹75/₹125/₹75 and ₹50/₹100/₹50 fee pages. Voter ID has conflicting
  replacement-fee pages. Each conflict is shown in the app with the official
  links, not hidden.

## Deploy

The repo is ready for Vercel (or Netlify). `vercel.json` rewrites every path
to `index.html`, so refreshing `/task/passport/checklist` works.

## Docs

- `docs/Reject-Proof-Checker-Project-Blueprint.md` — the source of truth.
- `docs/Papers-Ready-Step-Prompts.md` — build steps and master prompt.
