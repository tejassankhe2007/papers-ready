# Papers Ready — Project Handoff

**Last updated:** 12 December 2026
**Repository:** https://github.com/tejassankhe2007/papers-ready
**Branch:** `main`
**Live site:** not deployed (no URL exists yet)
**Submission:** not submitted

This handoff replaces the previous one. It describes what is in the code now,
verified by running the commands listed at the bottom — not what was planned.

---

## 1. What the app is

Papers Ready is a free, mobile-first guidance tool for Indian government
services. A user picks a service, answers 3–5 questions, and gets a personalised
document checklist with official sources, rejection risks, office info, a
readiness score, a share link and a one-page print view.

Frontend only: React + Vite, Tailwind v3, React Router, JSON data,
`localStorage`/`sessionStorage`. No backend, no database, no login, no API keys,
no analytics.

## 2. Current state

| Area | State |
|---|---|
| Services with full data | **8** — five original tasks plus Maharashtra Income Certificate, Ration Card, and Age/Nationality/Domicile Certificate |
| Services marked Coming soon | **3** — Bank Account, Caste Certificate, Scholarship |
| Catalogue size | **11** — the Maharashtra domicile service was added without removing an existing entry |
| Routes | `/`, `/task/:id`, `/task/:id/checklist`, `/about`, `*` (404), plus the Coming soon state on `/task/:id` |
| Languages | English + हिंदी, saved in `localStorage`, `html lang` updated live |
| Share / print | Working (answers only in the URL; one-page A4 print view) |
| Deployment | Not deployed; `vercel.json` SPA rewrite in place |

## 3. What was completed in this pass

### Phase 1.1 — Question-flow persistence

- New `src/utils/questionDraft.js`: per-task `sessionStorage` draft with
  sanitising (only real option values), position restore, corrupt-JSON handling
  and blocked-storage handling.
- `src/pages/Questions.jsx` split into a route wrapper and `QuestionFlow`, keyed
  by task id, so switching services loads that service's own draft and each
  service's answers can never mix.
- Back and refresh now restore both the answers and the question position.
- `Checklist.jsx` "Start over" clears the draft as well as the ticks.
- **Decision:** the draft is kept after the checklist is generated, because
  deleting it there would re-create the "Back loses my answers" bug. It is
  cleared on Start over and dies with the tab (`sessionStorage`).

### Phase 1.2 — Coming Soon handling

- New `src/pages/ComingSoon.jsx`: explains the wait, links home, and lists the
  services that are ready.
- `/task/bank-account` now shows Coming soon instead of "we couldn't find that
  service"; a truly unknown id still shows the not-found state.
- Task-card design unchanged.

### Phase 1.3 — Task availability validation

- New `src/data/taskAvailability.js`: `validateTask()` requires a slug id, an
  English and Hindi name, 3–5 questions with unique ids and valid options, at
  least one document with `why` and a `showIf` object whose keys are real
  questions and whose values are real options, an https official link, a valid
  `lastVerified` date, sources and rejection tips.
- `taskCatalog.js` now derives `available` from `isTaskComplete(getTaskData(id))`
  instead of `questions.length`.
- New `scripts/test-task-availability.mjs` (20 checks).

### Phase 1 bug fix — wrong empty state on a partial link

`Checklist.jsx` treated a *partially* answered link as "answers we can't use"
with an empty question list. It now shows "Answer a few questions first" when
answers are missing and the invalid-answer state only when an option is
unrecognised.

### Phase 2 — Hindi

The language layer already existed; it was completed rather than rebuilt:

- All About-page copy, Coming Soon copy and the exact privacy statement are now
  translated (`src/i18n/translations.js`), and the "added in Step 10" placeholder
  text is gone from both languages.
- Service descriptions are translated: `descriptionHi` added for all 11 catalogue
  entries; `TaskCard.jsx` localises the description and only marks it `lang="en"`
  when a Hindi description is missing.
- `docs/Hindi-Proofreading-List.md` regenerated with `npm run docs:hindi`.
- Long official text (document "why", tips, fee notes, unverified notes) stays in
  English and is marked as English, with a short Hindi note explaining it.

### Phase 3 — About page

`src/pages/About.jsx` rebuilt as a finished page: purpose, problem (5 points),
solution (7 cards), how it works (3 steps), data sources and verification,
privacy (exact required sentence), disclaimer (exact required sentence), and a
call to action. Existing palette, cards, Lucide icons, responsive layout.

### Phase 4 — Branding and SEO

- `public/favicon.svg` replaced with an original mark (deep blue, white document,
  saffron tick).
- `index.html`: new title and description, theme colour, viewport, favicon.
- Social tags are generated at build time by a plugin in `vite.config.js`
  (`og:type`, `og:title`, `og:description`, `og:image`, dimensions, alt,
  `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`).
  `og:title`/`og:description` are read from the page itself, so there is one
  place to edit them.
- `public/og-image.svg` (source) and `public/og-image.png` (1200×630, rendered
  with headless Chrome) — "Get Your Documents Ready." / "Know what to carry
  before you apply."
- `.env.example` documents `VITE_SITE_URL`. When it is set, `og:image` and
  `og:url` become absolute; when it is not, the image stays relative. No domain
  is invented anywhere.

### Phases 6–8 — Responsive, accessibility, testing

- `scripts/visual-check.mjs` now defines a 160-case route × width × language
  matrix at 360, 375, 390, 430, 768, 1024, 1280 and 1440px. It checks `html
  lang`, horizontal overflow, 44px controls and console errors, plus a question-
  flow walk (answer → reload → Back → Start over). This expanded run was blocked
  by Chrome's GPU crash before CDP connected; the prior 27-case result was for
  the five-service build. Guide: `docs/Visual-Check.md`.
- Fixed: the language toggle could clip its label on narrow screens
  (`shrink-0` + `whitespace-nowrap`); the search placeholder was shortened in
  both languages so it no longer clips at 360px.
- `scripts/smoke-test.mjs` now checks 10 routes (including the new services and a Coming soon deep
  link and a checklist with answers) and 7 metadata checks.
- `package.json` gained `test:availability`, `test:draft`, `test:visual`.

### Phase 5 — Services

- Added source-linked Income Certificate (Maharashtra), Ration Card
  (Maharashtra: new card, address change and adding a child under 16), and the
  combined Age, Nationality and Domicile Certificate (Maharashtra).
- Each task has 3 questions, conditional documents, alternatives/if-missing
  notes, rejection tips, help channels, sources, and explicit unverified notes.
- Official Aaple Sarkar/Food Department sources were opened and recorded in
  `docs/Service-Verification-Backlog.md`; the state scope and source-age caveats
  are also shown in the task data.
- Bank Account, Caste Certificate and Scholarship remain Coming soon. The
  Maharashtra Caste guide is too broad and has no visible revision date to map
  accurately to applicant situations.
- Catalogue size is now 11, with 8 available tasks.

### Phases 10–12 — Documentation

- `README.md` rewritten (overview, problem, solution, features, stack, install,
  commands, structure, services, sources, privacy, limitations, deployment,
  screenshots).
- `docs/Presentation-10-Slides.md`, `docs/Demo-Video-Script.md`,
  `docs/Final-Audit-18-Sections.md`, `docs/Service-Verification-Backlog.md`,
  `docs/Visual-Check.md`.
- Screenshots for the README in `docs/screenshots/`.

## 4. Test results (actually run, 12 Dec 2026)

| Command | Result |
|---|---|
| `npm run test:logic` | Pass — 46 answer paths, invalid/missing-input guards and readiness cases |
| `npm run test:storage` | Pass — 13 storage cases |
| `npm run test:data` | Pass — all 8 tasks pass trust/source checks |
| `npm run test:share` | Pass — 13 share-link cases |
| `npm run test:i18n` | Pass — 12 language cases, including task Hindi coverage |
| `npm run test:availability` | Pass — 20 availability and validator cases; 11 catalogue entries covered |
| `npm run test:draft` | Pass — 18 question-draft cases |
| `npm run lint` | Pass — exits 0 |
| `npm run build` | Pass — 2,245 modules; `dist/index.html` 2.22 kB, CSS 21.12 kB, JS 468.23 kB (130.69 kB gzip) |
| `npm run test:smoke` | Pass — 10 routes + 7 metadata checks |
| `npm run test:visual` | Not completed — the 160-case matrix could not connect to Chrome DevTools; Chrome's GPU process exited and the CDP request returned `ECONNREFUSED`. Prior 27-case result was for the five-service build. |

Not run: a physical phone test, and any test against a deployed URL. The current
emulated browser run is also pending because Chrome could not keep its DevTools
endpoint open in this environment.

## 5. Files created in the prior completion pass

```text
src/data/taskAvailability.js
src/pages/ComingSoon.jsx
src/utils/questionDraft.js
scripts/test-task-availability.mjs
scripts/test-question-draft.mjs
scripts/visual-check.mjs
public/og-image.svg
public/og-image.png
.env.example
docs/Service-Verification-Backlog.md
docs/Visual-Check.md
docs/Presentation-10-Slides.md
docs/Demo-Video-Script.md
docs/Final-Audit-18-Sections.md
docs/screenshots/{home-hindi-360,about-360,checklist-hindi-360}.png
```

## 6. Files modified

```text
index.html                      new title/description, social-meta marker
vite.config.js                  social-meta plugin, loadEnv
package.json                    test:availability, test:draft, test:visual
.gitignore                      .env, .env.* (keeping .env.example)
src/App.jsx                     unchanged
src/data/taskCatalog.js         completeness-based availability, descriptionHi,
                                getCatalogTask()
src/data/tasks.json             three source-linked Maharashtra services
src/pages/Questions.jsx         draft persistence, Coming soon branch, wrapper
src/pages/Checklist.jsx         Coming soon branch, missing-vs-invalid fix,
                                Start over clears the draft
src/pages/About.jsx             full page
src/components/Navbar.jsx       shrink-0 + whitespace-nowrap on the toggle
src/components/TaskCard.jsx     localised description
src/i18n/translations.js        about.*, comingSoon.*, shorter search placeholder
scripts/smoke-test.mjs          more routes + metadata checks
scripts/test-build-checklist.mjs added answer-path checks for the new services
scripts/test-task-availability.mjs catalogue check updated to 11 entries
scripts/visual-check.mjs        expanded to 160 cases; run blocked by Chrome GPU crash
README.md                       rewritten
PROJECT_HANDOFF.md              rewritten (this file)
docs/Service-Verification-Backlog.md source review and remaining blockers
docs/Final-Audit-18-Sections.md refreshed evidence and current results
docs/Presentation-10-Slides.md  service count updated
docs/Demo-Video-Script.md       service count and unsupported claim corrected
docs/Visual-Check.md            expanded viewport matrix
docs/Hindi-Proofreading-List.md regenerated
```

## 7. Known issues

1. **Three services are still Coming soon.** Bank Account, Caste Certificate
   and Scholarship remain blocked on bank-, category- or scheme-specific
   verification. See `docs/Service-Verification-Backlog.md`.
2. **No live deployment.** Deep links have only been tested against the local
   preview server.
3. **No current responsive browser pass or physical phone test.** The expanded
   Chrome matrix could not connect to DevTools after GPU startup errors. The
   earlier 27-case run covered the older five-service build.
4. **Hindi covers the interface only.** Long official text stays in English,
   marked as English.
5. **`og:image` is relative until `VITE_SITE_URL` is set** at build time.
6. **Git is not on the default `PATH`**, but the installed executable was used
   directly. Local history shows the first commit at 2026-12-11 23:03 IST, after
   the stated 18:00 IST start. Public repository visibility was not verified.
7. **Vite preview binds to `localhost`, not `127.0.0.1`,** on this machine.
8. `QuestionStep.jsx` / `ProgressBar.jsx` from the blueprint are still inline in
   `Questions.jsx` / `Checklist.jsx`. Functionality is fine; structure differs.
9. Option buttons use `aria-pressed` rather than a radio group.

## 8. Deployment status

Not deployed. Prepared and ready:

- Build command `npm run build`, output `dist`.
- `vercel.json` rewrites every path to `/index.html`.
- `public/_redirects` for Netlify.
- `VITE_SITE_URL` documented in `.env.example`.

Steps are in the README. After deploying, set `VITE_SITE_URL` to the deployment
URL, redeploy, then check `/`, `/about`, a task, a checklist, an unknown service
and a 404 — each with a hard refresh — on desktop and on a phone.

## 9. Submission status

| Item | Status |
|---|---|
| Public repository | Exists (not verified in this environment) |
| Live link | Missing |
| README | Done (no live link yet) |
| Demo video | Script only (`docs/Demo-Video-Script.md`) |
| 10-slide deck | Content only (`docs/Presentation-10-Slides.md`); official template not in the repo |
| 18-section audit | Done (`docs/Final-Audit-18-Sections.md`) |
| Unstop submission | Not submitted |

## 10. How to run

```powershell
cd papers-ready
npm install
npm run dev
```

Production check:

```powershell
npm run build
npm run preview -- --port 4173 --strictPort
```

Browser checks need a Chrome with remote debugging — see `docs/Visual-Check.md`.
