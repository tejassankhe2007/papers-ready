# Papers Ready

**DigiLocker stores your papers. We tell you if they will actually get accepted.**

A free, mobile-first guidance tool for Indian government services. Pick a
service, answer 3–5 simple questions, and get the exact list of documents to
carry — with official sources, the top reasons applications get sent back, a
readiness score, a shareable link and a printable one-page checklist.

> This is a guidance tool. Always confirm details on the official website before
> visiting an office.

## Table of contents

1. [Overview](#overview)
2. [Problem](#problem)
3. [Solution](#solution)
4. [Main features](#main-features)
5. [Technologies](#technologies)
6. [Installation](#installation)
7. [Commands](#commands)
8. [Folder structure](#folder-structure)
9. [Services available](#services-available)
10. [Official data sources](#official-data-sources)
11. [Privacy](#privacy)
12. [Known limitations](#known-limitations)
13. [Deployment](#deployment)
14. [Screenshots](#screenshots)
15. [Live website](#live-website)

## Overview

Papers Ready is built for **Rack It Up 2026**. It turns confusing government form
requirements into a short, personalised checklist that a person can read before
leaving home.

The core promise: **know what to carry before you apply.**

## Problem

- Required documents are buried in dense official PDFs and spread across several
  pages.
- Supporting documents — an affidavit, an NOC, a translated certificate — are
  easy to miss.
- Requirements are written in official language and vary by state, bank or scheme.
- One missing paper means another half-day at the office.
- Different websites describe the same requirement differently.

## Solution

- A 3–5 question flow that filters the document list to the user's situation.
- Every document explains **why** it is needed, what else is officially accepted,
  and what to do if it is not available.
- A readiness score with a "Ready to go" badge at 100%.
- Rejection risks with a fix for each, office info (where, fee, processing time),
  official help channels, and the date the data was last checked.
- English ⇄ हिंदी, share links and a one-page print/PDF view.
- No backend, no login, no uploads. Everything stays in the browser.

## Main features

| Feature | Where |
|---|---|
| Search and service cards, with Coming soon states | `/` |
| One question at a time, progress bar, answers saved across Back and refresh | `/task/:id` |
| Personalised checklist filtered by answers | `/task/:id/checklist` |
| Readiness score, "Ready to go" badge, saved ticks | Checklist |
| Rejection Risk, Office info, Help, Sources, last-verified date | Checklist |
| "What if I don't have it?" and officially accepted alternatives | Each document |
| Share link that rebuilds the same checklist (answers only, no documents) | Checklist |
| Print / Save as PDF, one A4 page | Checklist |
| EN ⇄ हिंदी toggle, remembered in the browser | Every page |
| Coming soon page for services without verified data | `/task/:id` |
| About page with data-source policy, privacy statement and disclaimer | `/about` |

## Technologies

- **React 19** + **Vite 8**, JavaScript/JSX
- **Tailwind CSS 3.4** with brand tokens (deep blue, saffron, success green)
- **React Router 7**
- **lucide-react** icons, Inter / Poppins / Noto Sans Devanagari
- Static JSON data, `localStorage` for ticks and language, `sessionStorage` for
  the question draft
- Node test scripts (no test framework dependency) and a Chrome DevTools
  responsive/Hindi check

No backend, no database, no authentication, no API keys, no analytics.

## Installation

```bash
npm install
npm run dev
```

Open the printed URL (default `http://localhost:5173`). On this machine Vite
binds to `localhost`; if `127.0.0.1` does not respond, use `localhost`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | oxlint |
| `npm run test:logic` | Checklist filtering and readiness (51 checks) |
| `npm run test:storage` | Saved ticks: keys, read/write/clear, broken storage (13) |
| `npm run test:data` | Official sources, alternatives, tips, help channels (5 tasks) |
| `npm run test:share` | Share URLs, answer validation, privacy filtering (13) |
| `npm run test:i18n` | Language switching, persistence, fallback, Hindi coverage (12) |
| `npm run test:availability` | Task completeness rules (20) |
| `npm run test:draft` | Question-flow persistence (18) |
| `npm run test:smoke` | Serves every route and checks the page metadata |
| `npm run test:visual` | Real Chrome: responsive, Hindi and question-flow checks (see `docs/Visual-Check.md`) |
| `npm run docs:hindi` | Regenerate `docs/Hindi-Proofreading-List.md` |

## Folder structure

```text
papers-ready/
├── index.html                 title, description, theme colour, favicon
├── vite.config.js             React plugin + social-meta injection
├── vercel.json                SPA rewrite for deep links
├── public/
│   ├── favicon.svg            Papers Ready brand mark
│   ├── og-image.svg/.png      1200×630 social preview
│   └── _redirects             Netlify equivalent
├── docs/                      blueprint, prompts, proofreading list,
│                              verification backlog, presentation, video
│                              script, final audit, visual-check guide
├── scripts/                   logic, storage, data, share, i18n,
│                              availability, draft, smoke, visual checks
└── src/
    ├── components/            Navbar, Footer, Layout, TaskCard, DocumentItem,
    │                          RejectionTips, OfficeInfo, HelpPanel, TrustPanel,
    │                          PrintChecklist
    ├── pages/                 Home, Questions, Checklist, About, ComingSoon,
    │                          NotFound
    ├── data/                  tasks.json, taskCatalog.js, taskAvailability.js
    ├── i18n/                  LanguageProvider, translations, languageStorage
    ├── utils/                 buildChecklist, checklistStorage, shareLink,
    │                          questionDraft
    └── index.css              Tailwind entry, brand styles, print styles
```

## Services available

**Eight services have source-linked data:**

| Service | Questions | Documents | Tips | Sources | Last verified |
|---|---|---|---|---|---|
| Passport | 4 | 9 | 3 | 9 | 2026-12-11 |
| Driving Licence | 4 | 8 | 5 | 10 | 2026-12-12 |
| PAN Card | 3 | 9 | 5 | 11 | 2026-12-12 |
| Aadhaar Update | 3 | 6 | 5 | 11 | 2026-12-12 |
| Voter ID | 3 | 10 | 6 | 15 | 2026-12-12 |
| Income Certificate (Maharashtra) | 3 | 5 | 3 | 3 | 2026-12-12 |
| Ration Card (Maharashtra) | 3 | 6 | 3 | 4 | 2026-12-12 |
| Age, Nationality and Domicile Certificate (Maharashtra) | 3 | 7 | 3 | 3 | 2026-12-12 |

**Coming soon:** Bank Account, Caste Certificate and Scholarship. These need
additional bank-, category- or scheme-specific verification. The three
Maharashtra checklists are deliberately scoped to those state services and carry
notes about older government guides; confirm the live official portal before
applying. See `docs/Service-Verification-Backlog.md` for the source review and
remaining questions.

## Official data sources

Every requirement links to the government page it came from, and the checklist
shows the full source list with the date each page was checked. Primary sources:

**Passport** — checked 11–12 Dec 2026

- https://www.passportindia.gov.in/psp/onlineHtml/feeDocument
- https://www.passportindia.gov.in/psp/docAdvisor/attachmentAdvFreshInp
- https://www.passportindia.gov.in/psp/GettingStarted
- https://www.passportindia.gov.in/psp/apply
- https://www.passportindia.gov.in/psp/FeeCalculator
- https://services1.passportindia.gov.in/psp/FaqServicesAvailable
- https://www.passportindia.gov.in/psp/CallCenter
- https://www.passportindia.gov.in/psp/ContactUs

**Driving Licence** — checked 12 Dec 2026

- https://parivahan.gov.in/en/content/learners-license
- https://parivahan.gov.in/en/content/permanent-license
- https://parivahan.gov.in/en/content/licensing-related-fees-charges
- https://parivahan.gov.in/en/forms-all?field_form_category_target_id=14
- https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do

**PAN Card** — checked 12 Dec 2026

- https://tinpan.proteantech.in/services/pan/pan-introduction.html
- https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html
- https://www.incometaxindia.gov.in/tax-services/apply-for-pan
- https://www.incometaxindia.gov.in/pan

**Aadhaar Update** — checked 12 Dec 2026

- https://uidai.gov.in/en/updating-data-on-aadhaar
- https://uidai.gov.in/en/enrolment-and-update
- https://uidai.gov.in/en/aadhaar-seva-kendra
- https://uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf
- https://uidai.gov.in/en/aadhaar-online-services

**Voter ID** — checked 12 Dec 2026

- https://voters.eci.gov.in/
- https://voters.eci.gov.in/formspdf/Form_6_English.pdf
- https://voters.eci.gov.in/formspdf/Form_8_English.pdf
- https://voters.eci.gov.in/formspdf/Declaration_Form_English.pdf
- https://www.eci.gov.in/faq/2/12
- https://voters.eci.gov.in/HomePageFaq

**Maharashtra income and domicile certificates** — checked 12 Dec 2026

- https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Income%20Certificate.pdf
- https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Domicile%20Certificate.pdf
- https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS
- https://aaplesarkar.mahaonline.gov.in/pdf/FAQ-English-22-11-2021.pdf

**Maharashtra ration card** — checked 12 Dec 2026

- https://mahafood.gov.in/website/PDF_files/Food%20Civil%20Supply%20and%20Consumer%20Protection%20Department%20-%20Services.pdf
- https://mahafood.gov.in/en/services/
- https://rcms.mahafood.gov.in/
- https://mahafood.gov.in/en/grievance-redressal/

Known source conflicts are shown in the app rather than hidden:

- Passport processing time is not published as a fixed number; the app says to
  check the official site.
- The official Passport fee page lists ₹2,500 for a 36-page adult passport while
  an RPO advisory PDF shows ₹1,500. Both are flagged.
- PAN has an Aadhaar-as-PODB conflict and older fee figures. Aadhaar has
  conflicting ₹75/₹125/₹75 and ₹50/₹100/₹50 fee pages. Voter ID has conflicting
  replacement-fee pages. Each conflict is visible with the official links.

## Privacy

> We do not collect or store your personal documents or data. Everything stays in
> your browser.

- No accounts, no uploads, no analytics, no tracking, no third-party scripts.
- The app never asks for Aadhaar numbers, PAN numbers, phone numbers or
  application IDs.
- Ticks and the language choice are saved in `localStorage`; the question draft is
  saved in `sessionStorage` and disappears when the tab closes. Both store option
  values only (for example `applicationType=renewal`).
- A share link contains the service id and the chosen option values — never names,
  document numbers or ticks.

## Known limitations

- **Eight of eleven catalogue services are available.** Bank Account, Caste
  Certificate and Scholarship remain Coming soon pending more specific official
  verification; see `docs/Service-Verification-Backlog.md`.
- **Maharashtra service PDFs may be older than the live portals.** The income,
  ration and domicile cards show their official source notes and tell users to
  confirm current documents, fees and timelines before applying.
- **No physical phone test has been run.** The expanded 160-case responsive
  matrix now includes 360, 375, 390, 430, 768, 1024, 1280 and 1440px, but this
  run was blocked because Chrome's GPU process exited before DevTools could
  connect. The earlier 27-case run covered the five-service build.
- **Hindi covers the interface, not the long official text.** Document "why"
  lines, rejection tips, fee notes and unverified notes stay in English and are
  marked as English; a short Hindi note explains this.
- **Fees and timelines can change.** Every task shows a last-verified date and
  tells the user to confirm on the official site.
- **No backend, by design.** There is no sync between devices; the share link is
  the only way to move a checklist.
- **`og:image` stays relative until `VITE_SITE_URL` is set** at build time.

## Deployment

The repository is ready for Vercel. Build command `npm run build`, output
directory `dist`, and `vercel.json` rewrites every path to `index.html` so deep
links survive a refresh.

1. Push the repository to GitHub (public).
2. In Vercel: **Add New Project** → import the repository.
3. Framework preset **Vite**; build command `npm run build`; output directory
   `dist`.
4. Add an environment variable `VITE_SITE_URL` with the deployment URL (for
   example `https://your-project.vercel.app`) and redeploy. This makes
   `og:image` and `og:url` absolute so WhatsApp and other previews work.
5. Check `/`, `/about`, `/task/passport`, a checklist URL, an unknown service and
   a 404 — including a hard refresh on each.

Netlify works the same way; `public/_redirects` already contains the SPA rewrite.

## Screenshots

| Home (Hindi, 360px) | About (360px) |
|---|---|
| ![Home page in Hindi at 360px](docs/screenshots/home-hindi-360.png) | ![About page at 360px](docs/screenshots/about-360.png) |

| Checklist (Hindi, 360px) |
|---|
| ![Passport checklist in Hindi at 360px](docs/screenshots/checklist-hindi-360.png) |

These baseline screenshots were captured during the earlier five-service build.
The expanded browser matrix for the current build could not run because Chrome's
GPU process exited before DevTools connected.

## Live website

**Not deployed yet.** No live URL exists, so none is claimed here. After
deployment, add the URL here and in `PROJECT_HANDOFF.md`.

## Docs

- `docs/Reject-Proof-Checker-Project-Blueprint.md` — the source of truth.
- `docs/Papers-Ready-Step-Prompts.md` — build steps.
- `docs/Hindi-Proofreading-List.md` — every Hindi string, for proofreading.
- `docs/Service-Verification-Backlog.md` — what the remaining services need.
- `docs/Visual-Check.md` — how to run the browser checks.
- `docs/Presentation-10-Slides.md` — slide content.
- `docs/Demo-Video-Script.md` — 3-minute demo script.
- `docs/Final-Audit-18-Sections.md` — blueprint audit with evidence.
