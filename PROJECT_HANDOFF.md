# Papers Ready — Project Handoff

**Last updated:** 12 Dec 2026<br>
**Repository:** https://github.com/tejassankhe2007/papers-ready<br>
**Branch:** `main`<br>
**Latest feature commit:** `5334aae` — `feat: add share links and printable checklist`<br>
**Remote status:** `main` is clean and pushed. Step 8 is complete; the newest feature commit adds share links, invalid-answer handling and the one-page print view. This handoff update is a separate docs commit.<br>
**Handoff commit:** run `git log -1 -- PROJECT_HANDOFF.md` to see the exact commit.

This file is the handoff for a new OpenCode chat. Read it together with:

1. `docs/Reject-Proof-Checker-Project-Blueprint.md` — the source of truth.
2. `docs/Papers-Ready-Step-Prompts.md` — the step-by-step build prompts.
3. The current source files in `src/`.

Do not rebuild the completed features listed in section 5. Continue from the pending work in section 12.

---

## 1. Original project objectives

Papers Ready was built for **Rack It Up 2026**. The product is a free, mobile-first guidance tool for Indian government services.

The core promise:

> **DigiLocker stores your papers. We tell you if they will actually get accepted.**

A user picks a service, answers 3–5 simple questions, and receives a personalised list of documents to carry. The app also shows why each document is needed, officially accepted alternatives, rejection risks, office/fee/processing information, and how recently the information was verified.

The long-term goal in the blueprint is 8–10 services, starting with Passport. The current app covers **five services**: Passport, Driving Licence, PAN Card, Aadhaar Update and Voter ID.

### Hackathon constraints

- Build window: Friday 11 Dec 2026, 6 PM IST → Sunday 13 Dec 2026, 6 PM IST.
- Submit on Unstop by **Sunday 2 PM IST**.
- Keep the live link active until **Demo Day, 20 Dec 2026**.
- Public GitHub repository.
- First commit must be after Friday 6 PM IST.
- No backend, no login, no heavy libraries.

---

## 2. Original requirements from the MD files

### Stack and architecture

- React + Vite, JavaScript/JSX.
- Tailwind CSS v3.
- React Router.
- `lucide-react`.
- JSON data in `src/data/tasks.json`.
- `localStorage` for saved ticks.
- No backend, no login, no database, no API keys.

### UX and accessibility

- Mobile-first.
- Minimum 44px touch targets.
- High contrast.
- Keyboard friendly.
- Visible focus states.
- Simple, calm, trustworthy design.
- Deep blue primary, saffron accent, green success, red risk, light grey background.
- Inter/Poppins for English and Noto Sans Devanagari for Hindi.

### Data rules

- Use official government websites only.
- Never guess documents, fees, processing times or rules.
- If something cannot be verified, say “Check the official site” and link to it.
- Every checklist needs a “Last verified” date and source link.
- Show the disclaimer exactly:
  > “This is a guidance tool. Always confirm with the official website before visiting.”
- Add a privacy note:
  > “We do not collect or store your personal documents or data. Everything stays in your browser.”

### Required pages

- `/` — Home.
- `/task/:id` — Question flow.
- `/task/:id/checklist` — Checklist.
- `/about` — About.
- `*` — 404 with a link home.

### Required core features

- Search and task selection.
- 3–5 questions per task.
- Personalised checklist driven by answers.
- Tick-off tracker.
- Readiness score and “Ready to go” at 100%.
- Top 3 rejection risks with fixes.
- Office info: where to apply, fee, processing time, official link.
- “Last verified” date and source.

### Standout features

- English/Hindi toggle.
- Share link that rebuilds the same checklist.
- Print / Save as PDF.
- Ticks survive refresh.
- “What if I don’t have it?” tip under each document.

### Submission requirements

- Live link tested on phone and laptop.
- Public repository and first commit after Friday 6 PM.
- README with what it does, who it is for, tech used, how to run, data sources and a screenshot.
- 3-minute demo video.
- 10-slide PPT/PDF on the official template.
- Unstop submission before the deadline.
- Live link kept active until 20 Dec.

### Working rules used in this conversation

- Build one step at a time, then stop and ask permission.
- After each step report: files changed, how to run, test checklist with expected results, suggested commit message, open risks.
- Never claim something was tested if it was not run.
- Push completed work to the GitHub repository.

---

## 3. Technology stack and architecture

### Stack

| Layer | Technology |
|---|---|
| UI | React 19 |
| Build | Vite 8 |
| Styling | Tailwind CSS 3.4 |
| Routing | React Router 7 |
| Icons | lucide-react |
| Data | Static JSON |
| Persistence | Browser `localStorage` |
| Tests | Node.js scripts + smoke test |
| Lint | oxlint |

### Architecture

```text
tasks.json
   │
   ├── taskCatalog.js ── marks each service available/unavailable
   │
Home.jsx ── search + task cards
   │
Questions.jsx ── one question at a time, local React state
   │
   └── URL query string: ?applicationType=fresh&age=adult...
          │
Checklist.jsx
   ├── buildChecklist(task, answers)      filters documents by showIf
   ├── buildChecklistStorageKey(...)      stable key per task + answers
   ├── calculateReadiness(ticks, docs)    rounded %, guards
   ├── DocumentItem.jsx                   checkbox + why + alternatives + ifMissing
   ├── RejectionTips.jsx                  top 3 risks + fixes + sources
   ├── OfficeInfo.jsx                     where/fee/time/official link
   ├── HelpPanel.jsx                       official help channels + common questions
   └── TrustPanel.jsx                      last verified + sources + unverified + disclaimer
```

### Routes

| Route | Component | State |
|---|---|---|
| `/` | `Home` | Working for all 10 cards; 5 are clickable |
| `/task/:id` | `Questions` | Working for 5 services; unknown task state exists |
| `/task/:id/checklist` | `Checklist` | Working for 5 services; guards for no answers/no matches |
| `/about` | `About` | Placeholder only; Step 10 |
| `*` | `NotFound` | Working |

### SPA deployment configuration

- `vercel.json` rewrites all paths to `/index.html`.
- `public/_redirects` is the Netlify equivalent.
- The app is not deployed yet, so these have only been tested locally via the preview server.

---

## 4. Current features implemented

### 4.1 Setup, routing and layout

- Vite React app.
- Tailwind v3 configured with brand colours and fonts.
- React Router routes for Home, Questions, Checklist, About and 404.
- Shared `Layout`, `Navbar` and `Footer`.
- SPA rewrite files for Vercel and Netlify.
- Google Fonts: Inter, Poppins, Noto Sans Devanagari.

### 4.2 Home page

- Hero headline and one-line pitch.
- Search input with clear button.
- 10 service cards with icons and descriptions.
- “Coming soon” state on the 5 services without data.
- Friendly empty search state.
- 3-step “How it works” strip.
- Tested at 360px, 768px and 1280px in Chromium.
- Keyboard focus and 44px targets checked.

### 4.3 Task data

Current `tasks.json` has five tasks: **Passport, Driving Licence, PAN Card, Aadhaar Update and Voter ID**.

#### Passport

- 4 questions:
  1. New/first passport or renewal.
  2. Adult or minor.
  3. Normal or Tatkaal.
  4. Government/PSU/statutory body employee or not.
- 9 documents:
  - `dob` — Proof of Date of Birth (always).
  - `identity` — Proof of Identity with photograph (always).
  - `residence` — Proof of Residence (always).
  - `nationality` — Proof of Nationality (always).
  - `oldPassport` — existing passport (renewal only).
  - `parentsPassport` — parents’ passport copies (minor only).
  - `parentAddress` — parent’s address proof (minor only).
  - `governmentNoc` — Annexure A/G/H (government employee only).
  - `tatkaalDocuments` — Tatkaal supporting documents (Tatkaal only).
- Each document has `why`, `alternatives`, `ifMissing`, `showIf` and an official `source`.
- 3 rejection tips with fixes and sources.
- Fee data with a 4-row table and official fee source.
- Processing-time caveat: no fixed published number.
- 9 official sources (6 original + 3 help sources added on 12 Dec 2026).
- 3 explicit unverified notes.
- `lastVerified`: `2026-12-11`.

#### Driving Licence (`16e4bd2`)

- 4 questions: learner or permanent; private or transport; 16–17, adult or 40+; driving school or other training.
- 8 documents, including Form 1, Form 1A, Form 5, learner’s licence, photo and parent consent where needed.
- 5 rejection tips, 3 help channels, 10 sources and 4 unverified notes.
- 8 answer paths tested.
- Transport vehicles require age 20+; a 16–17 applicant is restricted to a learner’s licence for a private vehicle.
- Browser-checked: permanent/transport/40+/school showed 6 documents; learner/private/minor/self-practice showed 4 including parent consent.

#### PAN Card (`a46306e`)

- 3 questions: new or correction; adult or minor; India or abroad.
- 9 documents, including POI, POA, PODB, photographs, signature, existing PAN and guardian or NRI address proof.
- 5 rejection tips, 5 help channels, 11 sources and 4 unverified notes.
- 6 answer paths tested.
- Fee table covers physical PAN ₹107 / paperless ₹101, e-PAN ₹72 / ₹66, foreign dispatch ₹1,017 / ₹1,011 and e-Sign ₹5.90.
- Paperless e-KYC/e-Sign is the main low-friction route. Physical mode requires documents to reach Protean within 15 days.
- Aadhaar-as-PODB conflict and the older ₹105 figure are flagged, not hidden.

#### Aadhaar Update (`5892e0b`)

- 3 questions: address, name, date of birth, mobile/email or biometric; online or centre; adult or minor.
- 6 documents, including Aadhaar copy, POA, name proof, DOB proof, registered mobile and guardian consent.
- 5 rejection tips, 5 help channels, 11 sources and 4 unverified notes.
- 8 answer paths tested.
- Fee conflict is visible: current Aadhaar Seva Kendra poster/FAQ figures are ₹75 demographic, ₹125 biometric and ₹75 document update, while older regulations and FAQ pages show ₹50/₹100/₹50.
- Document update on myAadhaar is free until 14.06.2027; email update in the Aadhaar App is free until 31.12.2026.
- Browser-checked address/online/adult, address/centre/minor, name/centre/minor and fee/help/unverified sections.

#### Voter ID (`9aebba9`)

- 3 questions: new registration, correction or replacement; 18+ or 17 turning 18 on a qualifying date; online or ERO/AERO/BLO office.
- 10 documents, including Form 6 + 2026 Declaration, Form 8, photo, age proof, residence proof, EPIC/e-EPIC, correction proof, lost/damaged EPIC proof and mode-specific upload/photocopy guidance.
- 6 rejection tips, 6 help channels, 15 sources and 5 unverified notes.
- 12 answer paths tested.
- Fee conflict is visible: ECI’s Resident Electors FAQ says ₹25 for a lost replacement EPIC and for an address-change EPIC, while the Citizen Service Portal FAQ describes Form 8 + FIR without a fee. New Form 6 and corrections have no listed fee.
- ECI does not publish one fixed processing time; BLO verification and SIR 2026 can change local timelines.
- The 2026 SIR Declaration Form and its parent-document requirements are included, with a caveat that the form version can change.
- Browser-checked: new/18+/online = 5 documents; correction/office = 4; replacement/online = 4; fee table, sources, help and unverified notes; one tick gave 20%, persisted after reload; 360px embedded viewport had no horizontal overflow and 44px+ targets.

All five tasks have `why`, `alternatives`, `ifMissing`, `showIf`, `source`, fee, processing time, where-to-apply, help channels, `lastVerified`, unverified notes and Hindi question/document labels.

### 4.4 Checklist logic

`src/utils/buildChecklist.js`

- `buildChecklist(task, answers)`:
  - Keeps a document only when every key in `showIf` matches the answers.
  - Empty or missing `showIf` means always show.
  - Supports an array of accepted values.
  - Returns `[]` for an unknown task or missing documents.
- `calculateReadiness(checkedIds, documents)`:
  - `Math.round((checked / total) * 100)`.
  - Empty checklist = `0%`, never `NaN` or `Infinity`.
  - Stale ids and duplicate ids are ignored.
  - `isReady` is only true when there is at least one document and all are ticked.

Tested answer paths:

| Path | Documents |
|---|---|
| Fresh · Adult · Normal · Other | 4 |
| Renewal · Adult · Normal · Other | 5 |
| Fresh · Minor · Normal · Other | 6 |
| Renewal · Adult · Tatkaal · Government | 7 |
| Fresh · Minor · Tatkaal · Government | 8 |

Also tested: Driving Licence (8 paths), PAN (6), Aadhaar Update (8) and Voter ID (12). See `scripts/test-build-checklist.mjs`.

Guard rails: unknown task, missing answers, missing conditional documents, empty checklist, 0 ticks, half ticks, all ticks, duplicate/stale ids and bad input.

### 4.5 Question flow

`src/pages/Questions.jsx`

- One question at a time.
- Large option buttons.
- “Question 2 of 4” progress and progress bar.
- Back button that keeps earlier answers in React state.
- Focus moves to the new question heading.
- After the last answer, `buildChecklistPath` navigates to
  `/task/:id/checklist?<answers>` in question order.
- Unknown task shows a friendly message.
- Works for all tested answer paths across the five services.

Limitation: browser Back from the checklist or a refresh of the question page loses the earlier answers. This is still open; it is separate from the share link.

### 4.6 Checklist page

`src/pages/Checklist.jsx`

- Reads task id and answers from the URL.
- Shows friendly states for:
  - Unknown task.
  - Missing answers (“Answer a few questions first”).
  - Missing or unrecognised answers (“This link has answers we can’t use”).
  - No matching documents.
- Readiness card:
  - “X% ready”.
  - “X of Y documents ticked”.
  - Animated progress bar.
  - Green bar and “Ready to go” badge at 100%.
- Document cards:
  - Large checkbox.
  - Document name.
  - “Why needed” line.
  - “Alternatives” accordion.
  - “What if I don’t have it?” amber help box.
  - Official source link.
- Ticks saved in `localStorage`.
- “Start over” clears the current answer set’s ticks and returns to Question 1.
- Blocked or corrupt storage shows a warning but the checklist still works in memory.
- `ChecklistView` is keyed by the storage key so a new answer set remounts with its own ticks.

### 4.7 Trust sections

- **Alternatives** under every document.
- **What if I don’t have it?** under every document.
- **Rejection Risk** with 3 tips, fixes and source links.
- **Office info** card:
  - Where to apply.
  - Fee summary and fee table.
  - Processing time.
  - Official website button.
- **Last verified** date.
- **Sources checked** accordion with 9 links and checked dates.
- **Check this on the official site** box with 3 unverified notes.
- Exact disclaimer.
- Official website link.

### 4.8 Help sections (new in `e6e15d1`)

`src/components/HelpPanel.jsx`

- “Need help?” section on the checklist page.
- Official Passport Seva help channels:
  - National Call Centre: `1800-258-1800` (toll-free).
  - Citizen Service Executive support: 8 AM–10 PM.
  - Automated IVRS: 24 hours.
  - J&K/North East paid-number caveat.
  - Official contact page.
  - Call centre FAQs.
- `tel:` call button with a 44px target.
- “Common questions” accordion:
  1. How do I use this checklist?
  2. What if I don’t have a document?
  3. Is my progress saved?
  4. Can Papers Ready apply for me?
  5. How current is this list?
- Fallback for tasks without a `help` object: an official website link.
- Help channel URLs are validated against `task.sources` by `npm run test:data`.

### 4.9 Share link and print (new in `5334aae`)

`src/utils/shareLink.js`, `src/pages/Checklist.jsx`, `src/components/PrintChecklist.jsx`

**Share link**

- `buildChecklistPath(task, answers)` encodes only the task id and real answer values.
- Answers are emitted in question order. Unknown query parameters are dropped.
- `buildShareUrl(task, answers, origin)` creates the absolute URL used by the Share button.
- `validateAnswers(task, answers)` returns `missing` and `invalid` question ids.
- Missing answer links show “Answer a few questions first”. Invalid option links show a friendly error listing the affected questions, plus a button back to the questions.
- No names, document numbers or ticks are included. The URL contains only option values.
- Share button calls `navigator.share` where available. If sharing is unavailable, rejected or blocked, it copies the link. If copying also fails, a visible read-only link is shown.
- Browser ticks are not transferred with the link; the new device rebuilds the checklist from the same answers.

**Print / Save as PDF**

- Print button calls the browser print dialog.
- Screen content, navigation, help, buttons and the full source accordions are hidden in print.
- Print-only view contains:
  - Task name and selected answer labels.
  - Readiness percentage and tick count.
  - Every applicable document with its “why” line and a print checkbox.
  - Where to apply, fee and processing time.
  - Disclaimer, last-verified date and official source URL.
- `@page { size: A4; margin: 12mm; }` and compact type keep the longest checklist on one page.
- Verified longest path: Passport renewal, minor, Tatkaal, government employee = 9 documents. Generated PDF was 1 page and contained no navigation or buttons.

### 4.10 Storage

`src/utils/checklistStorage.js`

Key format:

```text
papers-ready:checked:v1:<taskId>:<questionId>=<value>&...
```

Example:

```text
papers-ready:checked:v1:passport:applicationType=fresh&age=adult&serviceType=normal&employment=other
```

Important behaviour:

- Question order comes from `tasks.json`, so query-parameter order does not change the key.
- Extra query parameters are ignored for the key.
- Different tasks or different answer sets never share ticks.
- Stored value is a JSON array of document ids.
- `sanitizeCheckedIds` drops duplicates, junk and stale ids.
- Read/write/clear failures are caught and reported as `false`.
- `getBrowserStorage` catches blocked `localStorage`.

### 4.11 Automated tests

| Command | What it checks | Current result |
|---|---|---|
| `npm run test:logic` | Checklist filtering + readiness | 51 checks pass |
| `npm run test:storage` | Key stability, read/write/clear, broken storage | 13 checks pass |
| `npm run test:data` | Sources, alternatives, tips, help channels, trust fields | 5 tasks pass |
| `npm run test:share` | Share URL building, answer validation, privacy filtering | 13 checks pass |
| `npm run build` | Production build | Passes |
| `npm run lint` | oxlint | 0 warnings |
| `npm run test:smoke` | 5 routes served by preview | Passes |

`test:logic` is 39 task answer-path checks plus 12 safety/readiness checks.

`test:data` currently reports:

```text
PASS  Passport
      questions: 4 · documents: 9 · tips: 3 · help: 3 · sources: 9 · unverified: 3
PASS  Driving Licence
      questions: 4 · documents: 8 · tips: 5 · help: 3 · sources: 10 · unverified: 4
PASS  PAN Card
      questions: 3 · documents: 9 · tips: 5 · help: 5 · sources: 11 · unverified: 4
PASS  Aadhaar Update
      questions: 3 · documents: 6 · tips: 5 · help: 5 · sources: 11 · unverified: 4
PASS  Voter ID
      questions: 3 · documents: 10 · tips: 6 · help: 6 · sources: 15 · unverified: 5
```

### 4.12 Browser checks actually run

Chromium checks were run through the OpenCode browser at `http://127.0.0.1:5173`:

- Home page search, empty state, keyboard and responsive widths.
- Passport question flow and URL handoff.
- Checklist 0%, 25%, 50% and 100% states.
- Tick persistence after reload.
- Separate answer sets do not mix.
- Return to an answer set restores its ticks.
- Start over clears the key and returns to Question 1.
- Blocked `localStorage.setItem` shows a warning and still works in memory.
- Invalid saved JSON shows a warning and does not crash.
- Unknown task and missing-answers states.
- Keyboard Space toggles checkboxes.
- `<details>` summaries open with Enter.
- Alternatives, rejection tips, fee table, sources, unverified notes and disclaimer.
- Help section: 3–6 channels, 5 FAQs, `tel:` link, 44px targets.
- Driving Licence: permanent/transport/40+/school, learner/private/minor/self-practice and the parent-consent path.
- PAN: new/correction, adult/minor, India/abroad; fee conflict, help and unverified notes.
- Aadhaar Update: address/online, address/centre, name/centre, minor consent; fee conflict and help.
- Voter ID: new/correction/replacement; online/office; 17-turning-18 path; fee table, sources, help and unverified notes.
- Voter ID tick persisted at 20% after reload.
- Voter ID at a 360px embedded viewport: no horizontal overflow, heading fits, document labels and Start over were 44px+ tall.
- Share link: native `navigator.share` branch captured the correct title, text and URL.
- Share fallback: with `navigator.share` unavailable, the clipboard branch copied the correct URL and showed a confirmation.
- Manual fallback: with share and clipboard blocked, the read-only link field appeared and was 44px+ tall.
- Junk query parameters (`name`, `phone`) were dropped from the generated share URL.
- A valid link opened in a fresh Chrome profile with no saved storage and rebuilt the same Voter ID checklist (5 documents, 0 ticks).
- Invalid option (`age=robot`) showed “This link has answers we can’t use” with the affected question.
- Missing answers and unknown task showed their friendly states.
- Print button called `window.print` once.
- Longest checklist (`Passport` renewal, minor, Tatkaal, government) generated a one-page A4 PDF with 9 documents, office info, disclaimer, source and last-verified date, and no navigation/buttons.
- 360px embedded viewport: Share / Print / Start over were 48–50px tall, full width and had no horizontal overflow.
- Responsive 360 / 768 / 1280px with no horizontal overflow.
- 0 console errors in the checks run.

No physical phone test has been run. Responsive checks used Chromium viewports/iframes.

### 4.13 Git and GitHub

Completed commits:

```text
88c6a4f chore: scaffold Papers Ready with Vite, Tailwind and routed pages
6d2b866 feat: add Passport task data and checklist builder with tests
a1bcbec feat: build home page with searchable task cards and how-it-works
9e81847 refactor: align data schema and folder names with blueprint
5298487 feat: add one-question-at-a-time flow with back and answer URL
7a663b9 feat: add checklist readiness with saved ticks and start over
0b7ce97 feat: add trust details, sources and office info to checklist
e6e15d1 feat: add official help channels and common questions
1cc194f docs: add project handoff for new chat
16e4bd2 feat: add driving licence document checklist
a46306e feat: add PAN card document checklist
5892e0b feat: add Aadhaar update document checklist
9aebba9 feat: add voter id document checklist
027d638 docs: update handoff and readme for step 7A
5334aae feat: add share links and printable checklist
```

The repository is public and was verified. All commits are directly on `main`; no branches or pull requests were used.

---

## 5. Completed work vs pending work

### Fully complete

- Step 2 — Passport data and checklist logic.
- Step 3 — Home page.
- Step 4 — Question flow for all 5 available services.
- Step 5 — Checklist and readiness.
- Step 6 — Trust and help sections for all 5 available services.
- Step 7A — Driving Licence, PAN Card, Aadhaar Update and Voter ID.
- Step 8 — share links, copy fallback, invalid-link handling and one-page print/PDF.
- 404 page.
- SPA rewrite configuration.
- Logic, storage, data and share tests.
- GitHub repository and pushes.

### Partially complete

- **Step 1 — setup and deployment.** Code setup is complete. Live Vercel/Netlify deployment and phone test are missing. This is the biggest blocker.
- **Step 4 — question flow.** Complete for 5 services, but browser Back/refresh loses answers.
- **Step 7 — task coverage.** 5 of 10 services have data. Bank Account, Ration Card, Income Certificate, Caste Certificate and Scholarship still show “Coming soon.”
- **Step 9 — Hindi.** Hindi data fields exist in `tasks.json` (`nameHi`, `labelHi`), but there is no language toggle or translated static UI.
- **Step 10 — final pages/quality.** 404 exists, title/description exist, some accessibility work is done. About content, privacy note, Open Graph, branded favicon, final SEO/a11y/phone audit are missing.
- **Step 12 — submission.** README and repo exist. Screenshot, live link, PPT, video, 18-section audit and Unstop submission are missing.

### Not started

- Step 7B — Bank Account, Ration Card, Income Certificate, Caste Certificate and Scholarship.
- Step 9 — Hindi toggle.
- Step 10 — remaining pages and quality.
- Step 11 — optional bonus.
- Step 12 — submission assets.

---

## 6. Complete project folder structure

Generated folders (`.git/`, `node_modules/`, `dist/`) are not source files.

```text
papers-ready/
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
├── vite.config.js
├── README.md
├── PROJECT_HANDOFF.md
│
├── public/
│   ├── _redirects
│   └── favicon.svg
│
├── docs/
│   ├── Reject-Proof-Checker-Project-Blueprint.md
│   └── Papers-Ready-Step-Prompts.md
│
├── scripts/
│   ├── smoke-test.mjs
│   ├── test-build-checklist.mjs
│   ├── test-checklist-storage.mjs
│   ├── test-share-link.mjs
│   └── test-task-sources.mjs
│
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    │
    ├── components/
    │   ├── DocumentItem.jsx
    │   ├── Footer.jsx
    │   ├── HelpPanel.jsx
    │   ├── Layout.jsx
    │   ├── Navbar.jsx
    │   ├── OfficeInfo.jsx
    │   ├── PrintChecklist.jsx
    │   ├── RejectionTips.jsx
    │   ├── TaskCard.jsx
    │   └── TrustPanel.jsx
    │
    ├── data/
    │   ├── taskCatalog.js
    │   └── tasks.json
    │
    ├── pages/
    │   ├── About.jsx
    │   ├── Checklist.jsx
    │   ├── Home.jsx
    │   ├── NotFound.jsx
    │   └── Questions.jsx
    │
    └── utils/
        ├── buildChecklist.js
        ├── checklistStorage.js
        └── shareLink.js
```

Notable blueprint folder differences:

- `QuestionStep.jsx` and `ProgressBar.jsx` are not separate files; the question UI and progress bars are inline in `Questions.jsx` and `Checklist.jsx`.
- `HelpPanel.jsx`, `TrustPanel.jsx` and `PrintChecklist.jsx` were added by this implementation; the blueprint did not name them.
- `shareLink.js` now exists and is tested by `npm run test:share`.

---

## 7. Important implementation details

### 7.1 Task data schema

Each task in `src/data/tasks.json` currently has this shape:

```json
{
  "id": "passport",
  "name": "Passport",
  "nameHi": "पासपोर्ट",
  "icon": "BookUser",
  "officialLink": "https://...",
  "whereToApply": "...",
  "fee": {
    "summary": "...",
    "rows": [{ "category": "...", "amount": "..." }],
    "note": "...",
    "source": "https://..."
  },
  "processingTime": {
    "summary": "...",
    "note": "...",
    "source": "https://..."
  },
  "help": {
    "intro": "...",
    "channels": [
      {
        "label": "...",
        "value": "...",
        "detail": "...",
        "url": "https://...",
        "phone": "18002581800"
      }
    ],
    "note": "..."
  },
  "lastVerified": "2026-12-11",
  "questions": [
    {
      "id": "applicationType",
      "label": "...",
      "labelHi": "...",
      "options": [
        { "value": "fresh", "label": "...", "labelHi": "..." }
      ]
    }
  ],
  "documents": [
    {
      "id": "dob",
      "name": "...",
      "nameHi": "...",
      "why": "...",
      "alternatives": ["..."],
      "ifMissing": "...",
      "showIf": {},
      "source": "https://..."
    }
  ],
  "rejectionTips": [
    { "title": "...", "fix": "...", "source": "https://..." }
  ],
  "sources": [
    { "label": "...", "url": "https://...", "checked": "2026-12-11" }
  ],
  "unverified": ["..."]
}
```

Rules:

- `showIf` is an object; every key must match.
- An empty `showIf` means always show.
- A `showIf` value can be a string or an array of strings.
- Every `document.source`, `tip.source`, `fee.source`, `processingTime.source` and `help.channels[].url` must appear in `task.sources`.
- `lastVerified` and every `source.checked` must be a valid `YYYY-MM-DD` date.
- Do not put guessed data in the JSON. Add an `unverified` note instead.

### 7.2 Answer values

```text
Passport
  applicationType: fresh | renewal
  age: adult | minor
  serviceType: normal | tatkaal
  employment: government | other

Driving Licence
  applicationType: learner | permanent
  vehicleType: private | transport
  age: minor | adult | fortyPlus
  training: school | other

PAN Card
  applicationType: new | correction
  age: adult | minor
  residence: india | abroad

Aadhaar Update
  updateType: address | name | dateOfBirth | mobileOrEmail | biometric
  mode: online | centre
  age: adult | minor

Voter ID
  applicationType: new | correction | replacement
  age: adult | young
  mode: online | office
```

The checklist URL is built with `URLSearchParams`, for example:

```text
/task/passport/checklist?applicationType=fresh&age=adult&serviceType=normal&employment=other
/task/voter-id/checklist?applicationType=new&age=adult&mode=online
```

### 7.3 Storage key and tick data

- Prefix: `papers-ready:checked:v1`.
- One key per task + answer set.
- Value: JSON array such as `["dob","identity"]`.
- Extra query parameters do not change the key.
- Different query-parameter order does not change the key.
- Stale ids are removed on read.
- If storage is blocked or corrupt, the UI shows a warning and keeps working in memory.

### 7.4 Readiness

- `percent = Math.round((checkedCount / totalCount) * 100)` when `totalCount > 0`.
- `percent = 0` when `totalCount === 0`.
- `isReady` requires `totalCount > 0`.
- Only ids that exist in the current filtered document list count.

### 7.5 Component responsibilities

| Component | Responsibility |
|---|---|
| `Navbar` | Brand, Home and About links |
| `Footer` | Guidance disclaimer |
| `Layout` | Page shell |
| `TaskCard` | One service card, available or “Coming soon” |
| `DocumentItem` | Checkbox, why line, alternatives, ifMissing, source |
| `RejectionTips` | Top 3 risks with fixes and sources |
| `OfficeInfo` | Where, fee table, processing time, official link |
| `HelpPanel` | Official help channels + common questions |
| `TrustPanel` | Last verified, sources, unverified notes, disclaimer |

### 7.6 Styling

`tailwind.config.js` defines:

- `primary` deep blue.
- `accent` saffron.
- `success` green.
- `risk` red.
- `background` light grey.
- `min-h-touch` / `min-w-touch` as 44px.
- Font families for Inter, Poppins and Noto Sans Devanagari.

`src/index.css` defines `.btn`, `.btn-primary`, `.btn-accent`, `.card`, `.container-page` and a global `:focus-visible` outline.

### 7.7 Known data caveats to preserve

- Passport: the official fee page shows **₹2,500** for a 36-page adult normal passport. An RPO advisory PDF reportedly showed **₹1,500**. The app flags both and tells users to confirm on the official Fee Calculator.
- Passport processing time is **not** a fixed published number. The app says to check the official site.
- PAN: Protean’s current fee page shows ₹107 physical / ₹101 paperless, while the Income Tax Department page shows ₹91 + GST and an older ₹105 figure.
- PAN: Protean’s FAQ accepts Aadhaar as PODB, but Form 93’s document table says Aadhaar is not accepted for date of birth. Both are flagged.
- Aadhaar: current Aadhaar Seva Kendra figures are ₹75 demographic, ₹125 biometric and ₹75 document update. Older regulations and FAQ pages show ₹50/₹100/₹50. The myAadhaar FAQ says online address update is ₹50. The conflict is visible, with a note to confirm.
- Aadhaar: the 2026 poster says biometric updates for ages 7–15 are free until 30.9.2027; an older copy says 30.9.2026. Keep the caveat.
- Voter ID: ECI’s Resident Electors FAQ says ₹25 for a lost replacement EPIC and for an address-change EPIC. The Citizen Service Portal FAQ describes Form 8 + FIR without mentioning a fee. The conflict is visible.
- Voter ID: ECI does not publish one fixed processing time. BLO verification and SIR 2026 can change local timelines.
- Voter ID: the 2026 SIR Declaration Form asks for parents’ birth or identity documents based on the applicant’s birth date. The form version can change; users are told to follow the current PDF and ask the ERO/BLO.
- Do not replace any of these caveats with a guessed number.

---

## 8. Database and API configurations

There are none.

- No database.
- No backend server.
- No REST API.
- No GraphQL API.
- No authentication.
- No API keys.
- No `.env` file.
- No server-side storage.

All task data is static JSON. All user progress is local to the browser.

### External dependencies

- Google Fonts (Inter, Poppins, Noto Sans Devanagari).
- Official government websites opened in new tabs.
- No analytics, no tracking, no uploads.

### Deployment configuration

`vercel.json`:

- Rewrites all paths to `/index.html` so React Router deep links work.

`public/_redirects`:

- Netlify equivalent of the same SPA rewrite.

### localStorage

- Key prefix: `papers-ready:checked:v1`.
- Data is only document ids, never personal documents or answers beyond the key.
- The help note tells users not to share file numbers or personal documents with anyone claiming to represent Papers Ready.
- The About/privacy note is still pending in Step 10.

---

## 9. Bugs and unresolved issues

### Critical

1. **No live deployment.**
   - The app only runs locally.
   - The Step 1 “blank live site opens on a phone” requirement is unmet.
   - No Vercel/Netlify URL, no production phone test.

### High

2. **Only 5 of 10 services have data.**
   - Passport, Driving Licence, PAN Card, Aadhaar Update and Voter ID are clickable.
   - Bank Account, Ration Card, Income Certificate, Caste Certificate and Scholarship show “Coming soon.”

3. **Browser Back from the checklist loses question answers.**
   - `Questions.jsx` stores answers only in React state.
   - Going back or refreshing starts from Question 1 with no previous answers.
   - Fix before submission; share links already preserve the answer set.

4. **Hindi toggle is missing.**
   - Hindi data fields exist for all 5 tasks but are unused.
   - No EN | हिंदी control, no static UI translation, no `lang` update, no language persistence.

### Medium

5. **Direct links to coming-soon tasks show “We couldn’t find that service.”**
   - `/task/bank-account` should ideally say “Coming soon” rather than “not found.”

6. **Availability is derived only from `questions.length`.**
   - `taskCatalog.js` marks a task available if it has questions.
   - A task with questions but no documents would appear clickable. `test:data` helps catch this once data exists, but the runtime check should also verify documents.

7. **About page is a placeholder.**
   - It currently says the full mission, sources and disclaimer come in Step 10.

8. **Privacy note is missing.**
    - The exact required privacy text is not displayed anywhere yet.

9. **Open Graph tags and preview image are missing.**
    - WhatsApp/social previews will not be rich.

10. **No physical phone test.**
    - Chromium viewport/iframe checks were run, not a real phone.

11. **Fee and processing-time caveats must remain visible.**
    - Passport, PAN, Aadhaar and Voter ID all carry source conflicts or timeline caveats.
    - Do not remove the unverified notes.

### Low

12. **`public/favicon.svg` is still the default Vite artwork.**
    - Purple lightning icon, not a Papers Ready brand mark.

13. **`QuestionStep.jsx` and `ProgressBar.jsx` are not separate files.**
    - The blueprint folder layout is only partially followed.
    - Functionality is fine; this is a structure mismatch.

14. **Option buttons use `aria-pressed`, not a radio group.**
    - Accessible in practice, but not the strongest semantic pattern.

15. **No automated browser/UI test suite.**
    - Logic, storage, data, share and smoke tests exist.
    - UI and print checks were manual browser/headless-Chrome checks.

16. **All work is committed directly to `main`.**
    - No branches or pull requests.
    - The Step 1 instruction asked for branches/PRs and 3 collaborators; collaborator setup was not verified.

17. **README has no screenshot and no live link.**
    - Step 12 requirement.

---

## 10. Exact current development status

### Step status

| Step | Status | Notes |
|---|---|---|
| 1. Setup | **Partial** | App, routes, Tailwind, GitHub repo and SPA config done. Live deployment and phone test missing. |
| 2. Data and logic | **Complete for 5 services** | 5 tasks + `buildChecklist` + tests. |
| 3. Home page | **Complete** | Search, cards, coming soon, how-it-works, responsive. |
| 4. Question flow | **Complete for 5 services** | One question at a time, Back, URL handoff. Back/refresh answer loss remains. |
| 5. Checklist and readiness | **Complete** | Ticks, localStorage, readiness, badge, Start over, storage handling. |
| 6. Trust and help | **Complete for 5 services** | Alternatives, ifMissing, rejection risk, office info, last verified, sources, disclaimer, help channels, common questions. |
| 7. More tasks | **Partial** | Step 7A done (5 of 10 services). Step 7B pending. |
| 8. Share and print | **Complete** | Share/copy/manual-link fallback, invalid-answer states, one-page A4 print view. |
| 9. Hindi toggle | **Not started** | Hindi data fields only. |
| 10. Remaining pages/quality | **Partial** | 404/title/description/focus done. About, privacy, OG, favicon and final QA missing. |
| 11. Bonus | **Not started** | Optional. |
| 12. Submission | **Not started** | README/repo only; no screenshot, live link, video, PPT, audit or Unstop submission. |

### Overall progress

Roughly **65–70% of the full blueprint**. Five service journeys plus share/print are complete; deployment, Hindi and submission assets are the main gaps.

### Submission readiness

| Requirement | Status |
|---|---|
| Live link | Missing |
| Public repo | Done |
| First commit after Friday 6 PM | Done |
| README with what/who/tech/run/sources | Mostly done; no screenshot/live link |
| 3-minute demo video | Missing |
| 10-slide PPT/PDF | Missing |
| Unstop submission | Missing |
| Link live until 20 Dec | Cannot start until deployment |

### Current environment

- Working directory: `C:\Users\DELL\OneDrive\Desktop\code 1\papers-ready`
- Platform: Windows, PowerShell.
- Git executable: `C:\Program Files\Git\cmd\git.exe` (`git` is not on PATH).
- Dev server URL used: `http://127.0.0.1:5173/` (use `127.0.0.1`, not `localhost`, if IPv6 resolution fails).
- The dev server may not be running in a new chat. Start it with `npm run dev`.

### Last verified test state

```text
npm run test:logic   51 checks pass
npm run test:storage 13 checks pass
npm run test:data    5 tasks pass
npm run test:share   13 checks pass
npm run build        passes
npm run lint         0 warnings
npm run test:smoke   5 routes pass
```

No test result in this document should be read as a physical phone test or a live deployment test.

---

## 11. Do not rebuild

These are completed. Only touch them for the specific fixes listed in section 12.

- Vite, Tailwind, routing, SPA rewrites.
- Navbar, Footer, Layout.
- Home page, search, task cards, “How it works,” empty state.
- Passport, Driving Licence, PAN Card, Aadhaar Update and Voter ID data and all existing source links.
- `buildChecklist`, `calculateReadiness`.
- Question flow and URL handoff.
- Checklist readiness, ticks, storage, Start over.
- Document cards, alternatives, ifMissing.
- Rejection Risk, Office info, Last verified, Sources, Unverified notes, Disclaimer.
- Help channels and Common questions.
- Share link, copy/manual fallback, invalid-link states and the print/PDF view.
- Existing tests: `test:logic`, `test:storage`, `test:data`, `test:share`, `test:smoke`.
- 404 page.

Do not replace verified data with guessed values. Do not remove the unverified notes.

---

## 12. Next steps in the correct order

### P0 — Submission blockers

Deployment is deliberately **last**, per the user’s 12 Dec 2026 decision. Finish Hindi, quality and optional breadth first, then deploy once and run the final live checks.

#### 1. Step 8 — completed (`5334aae`)

- `shareLink.js` encodes only task id + real answers; junk parameters are dropped.
- Missing and invalid answers show friendly states.
- Share uses `navigator.share`, then clipboard, then a visible link.
- Print / Save as PDF produces a compact one-page A4 view.
- Longest path (9 documents) was verified as one PDF page.

#### 2. Step 9 — Hindi toggle (next)

- Add EN | हिंदी.
- Translate key headings, task names, questions, options, buttons, progress and badges.
- Persist the choice in `localStorage`.
- Set `document.documentElement.lang`.
- Use Noto Sans Devanagari.
- Fall back to English when a translation is missing.
- Produce a Hindi proofreading list.
- **Done when:** switching works on every page without layout breakage.

#### 3. Step 10 — final pages and quality

- About page: mission, data sources, “last verified” policy, disclaimer.
- Privacy note with the exact required text.
- Open Graph tags and a WhatsApp preview image.
- Branded favicon.
- Alt text, visible focus, contrast, keyboard navigation.
- Friendly error and empty states.
- Show “Coming soon” for direct links to tasks without data.
- Make availability require both questions and documents.
- Restore answers on browser Back/refresh in the question flow.
- Final pre-deployment accessibility/SEO/error-state check.
- **Done when:** local checks pass and the remaining UX issues are resolved or explicitly documented.

#### 4. Deploy — last technical step

- Connect the GitHub repo to Vercel or Netlify.
- Build command: `npm run build`.
- Output directory: `dist`.
- Verify `/`, `/task/passport`, `/task/driving-licence`, `/task/pan`, `/task/aadhaar-update`, `/task/voter-id`, deep-link refresh, 404, phone and laptop.
- Add the live URL to `README.md` and this handoff.
- Run a real phone test on the live URL.
- **Done when:** a live URL works on a phone and desktop with no console errors.

#### 5. Step 12 — submission

- README screenshot and final live link.
- 10-slide PPT on the official template.
- 3-minute demo video.
- Audit all 18 blueprint sections with Pass / Fail / Not verified, evidence, and fixes.
- Verify live link, public repo, first-commit time, video, PPT and Unstop submission.
- Submit by **Sunday 2 PM IST**.
- Keep the link live until **20 Dec**.

### P1 — Breadth if time remains

#### 6. Step 7B — add the remaining 5 tasks (optional breadth)

- Bank Account.
- Ration Card.
- Income Certificate.
- Caste Certificate.
- Scholarship.

Only after Hindi and final pages are stable, and only if there is time before deployment. Verify all state/bank/scheme variations officially. Never guess.

### P2 — Optional

#### 7. Step 11 — bonus feature

Ask the user which one to build, one at a time:

- Photo-size helper with officially verified sizes.
- Calendar `.ics` reminder.
- Dark mode.
- “Was this list correct?” feedback button.

Skip this if the submission is not already safe.

### Cross-cutting fixes to fold into the steps above

- Restore answers on browser Back/refresh — Step 10.
- Change direct coming-soon URLs to “Coming soon” — Step 10.
- Require both questions and documents before marking a task available — Step 7/test.
- Replace the Vite favicon and add OG tags — Step 10.
- Add README screenshot/live link — Step 12.
- Deploy once, after Hindi and quality, per the user’s decision.
- Run a real phone test after deployment — Step 12.
- Update this handoff after every completed step.

---

## 13. Instructions for continuing in a NEW chat

### First message to paste

```text
Read PROJECT_HANDOFF.md, docs/Reject-Proof-Checker-Project-Blueprint.md and
docs/Papers-Ready-Step-Prompts.md first. Then inspect the current src files.

Do not rebuild completed features. Continue from the pending work in the
handoff. Build one step at a time, test it, report files changed + how to run +
test results + risks, commit and push, then stop and ask permission.

Never guess government documents, fees, times or rules. Use official sources
only. If unverified, say "Check the official site" and link it.

The repo is https://github.com/tejassankhe2007/papers-ready.
```

### Environment notes

- Use `C:\Program Files\Git\cmd\git.exe` for Git; `git` is not on PATH.
- Run `npm install` if `node_modules` is missing.
- Start the dev server with `npm run dev`.
- Use `http://127.0.0.1:5173/` if `localhost` resolves to IPv6.
- Run the full verification before every commit:

```bash
npm run test:data
npm run test:logic
npm run test:storage
npm run test:share
npm run build
npm run lint
npm run test:smoke
```

### Rules for the next AI

1. Read the blueprint and current code before changing anything.
2. Do not recreate completed work.
3. Do not guess official data.
4. Add every new source to `task.sources` and validate it with `test:data`.
5. Keep 44px touch targets, keyboard access and high contrast.
6. Test on Chromium at 360, 768 and 1280px.
7. Do not claim a physical phone test or live deployment unless it was actually done.
8. Commit and push after each completed step.
9. Stop and ask permission before the next step.
10. Update `PROJECT_HANDOFF.md` with the new status, commit hash, tests and remaining work.

### Recommended next action

**Start Step 9 (Hindi toggle).** Step 8 is complete. Deployment is deliberately deferred to the end, after Hindi, quality and optional breadth, per the user’s 12 Dec 2026 decision. Do not lose the live-deployment requirement: it must still happen before Step 12 submission.

---

## 14. Deadline reality

The full remaining scope is large for the time left. If time gets tight, cut in this order:

1. Cut Step 11 bonus.
2. Cut Step 7B; keep 5 verified tasks.
3. Keep: Step 9 Hindi, Step 10 About/privacy/OG/QA, live deployment, Step 12 video/PPT/submission.
4. Never ship guessed fees, documents, processing times or rules.

Current bottom line: **five services — Passport, Driving Licence, PAN, Aadhaar and Voter ID — are complete for browse → questions → checklist → ticks → trust/help, with share links and a one-page print view. Hindi, final pages, deployment, optional breadth and submission assets remain.**
