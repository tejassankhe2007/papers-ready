# Papers Ready — UI/UX Redesign Handoff (Parts 1–4 done)

> Updated after Part 4.
> Parts 1–4 are implemented and verified on the light-first system in
> `docs/FIX-THEME-CARD-STATES.md`: shell/pages, services/task/questions, checklist shell,
> readiness summary, document cards, rejection/office/help/trust cards, one-page print,
> editorial pages, sources table, bilingual chrome and key labels.
> No further build part is planned; the open items are optional polish. Do not commit, push or deploy.

---

## 1. Project and source of truth

- **Project:** `D:\Rackit_Up_hackathon\papers-ready`
- **Stack:** React 19 + Vite 8, Tailwind CSS v3, React Router 7, lucide-react, JSON data, localStorage
- **Run:** `npm install` then `npm run dev` → http://localhost:5173
- **Verify:** `npm run build`, `npm run lint`, `npm run test:smoke`, `npm run test:logic`, `npm run test:storage`, `npm run test:data`, `npm run test:share`

**Input documents (do not edit them):**
1. `C:\Users\harsh\Downloads\DESIGN.md` — the **authoritative palette, type, shape, spacing and motion**. Use this, not the redesign spec's palette.
2. `docs\PAPERS-READY-UIUX-REDESIGN-SPEC.md` — use its **structure, routes, page sections, components, accessibility and data rules only**. **Ignore its slate/saffron palette and its "light theme only" rule.**
3. `C:\Users\harsh\Downloads\markdown-1797083080427.md` — reference page content only (no palette, no motion data).

**User rules (must keep following):**
- Work in **parts**; stop after each part and ask for approval before continuing.
- **Never commit, push or deploy.**
- Use **free, no-copyright images** only (download into `public/`); do not hotlink random sources. Prefer Unsplash/Pexels free licences and record the source in the report.
- Follow the user's **GSD ("Get Shit Done")** discipline: phase planning first, state the approach, small atomic changes, verify every edit (`build` + `lint`), no stray scripts/temp files.
- Do not invent fees, timelines, document rules or statistics. If data is missing, say "Check the official site".
- Motion must respect `prefers-reduced-motion` and stay ≤ 0.6 s for transitions (ambient ≤ 1.2 s).
- Copy: sentence case, no ALL-CAPS eyebrows, no absolute promises ("never", "100% accurate").

---

## 2. Design system currently implemented

### Colours (`tailwind.config.js`) — light-first
| Token | Hex / value | Use |
|---|---|---|
| `page` | `#E7EAE7` | page background |
| `surface` / `surface-muted` | `#FFFFFF` / `#F1F3F1` | default cards / recessed chips, disabled cards |
| `ink` | `#0D272C` | hovered/selected card, dark band, primary button |
| `ink-deep` | `#001C21` | footer, pressed state |
| `ink-high` | `#263E42` | raised surface on ink |
| `lime` / `lime-dim` | `#CEF79E` / `#BCE88B` | **fills and icons on ink only** |
| `on-ink` / `on-ink-muted` | `#F7F7F5` / `#C9D2D0` | text on ink |
| `secondary` | `#5A6868` | secondary body text on light |
| `muted` | `#8A9694` | metadata only, never body text |
| `hairline` / `hairline-strong` | `#D7DBD8` / `#B9C1BC` | borders / hover border |
| `success` / `success-tint` | `#1E7A4C` / `#E3F2EA` | verified, 100% ready |
| `risk` / `risk-tint` | `#B3261E` / `#FBE9E7` | rejection risks, missing documents |
| `warn` / `warn-tint` | `#8A5A12` / `#FDF1DF` | “Needs a check” |

### Type
- Display: `Rethink Sans`, tracking `-0.07em` → `-0.04em`; utilities `text-display-xl` (clamp 46→121px), `display-lg`, `display-md`, `display-sm`, `title-lg`.
- Body: `DM Sans` 15–18px; Hindi: `font-devanagari` (Noto Sans Devanagari).
- Headings are `text-ink`; body `text-secondary`; metadata `text-muted`.

### Shape / depth / motion
- Radius: `rounded-pill` 99px (buttons), `rounded-card` 22px, `rounded-field` 14px, `rounded-panel` 30px, `rounded-box` 24px.
- Shadows: `shadow-lift`, `shadow-panel`, `shadow-lime-ring`.
- Easing: `ease-gsd` = `cubic-bezier(0.12,0.23,0,0.99)`; durations `fast 300ms`, `normal 400ms`, `slow 500ms`.
- Animations: `animate-fade-up`, `animate-fade-in`, `animate-drawer-in`, `animate-marquee`; helper `.reveal`, `.reveal-delay-1/2/3`.

### Reusable classes (`src/index.css`)
`.container-page` (max-w-6xl), `.container-narrow` (max-w-3xl), `.section` (py-16/24), `.btn`, `.btn-primary` (ink pill), `.btn-secondary` (white pill), `.btn-outline`, `.btn-ghost`, `.btn-lime` (only on ink), `.btn-on-dark`, `.card`, `.input`, `.badge-success`, `.badge-risk`, `.badge-warn`, `.badge-neutral`, `.badge-ink`, `.link`, `.link-quiet`, `.on-dark` (lime focus ring inside dark surfaces).

**Rules of the accent:** one primary action per screen/section. On light surfaces the accent is **ink**; lime is only a fill/icon on ink. Never use lime as text on white. Never use `muted` for body text. Status is never colour-only — always add an icon/text label.

---

## 3. What Part 1 delivered (complete)

### New files
- `src/components/LanguageToggle.jsx` — real EN/हिं toggle (`<html lang>` + `localStorage` key `papers-ready-lang`). **Copy is not translated yet**; only the shell.
- `src/components/MobileDrawer.jsx` — focus trap, Escape close, focus restore, `id="mobile-menu"`, slide-in 300 ms.
- `src/components/PageHeader.jsx` — inner-page header band + breadcrumbs + optional actions.
- `src/components/Breadcrumbs.jsx` — accessible breadcrumb trail.
- `src/components/SectionHeader.jsx` — heading + description + optional right-side link.
- `src/components/SampleChecklist.jsx` — paper card, real Passport docs, 2/3 ticked, 67% SVG ring, risk callout, labelled "Sample".
- `src/pages/Services.jsx` — first-pass search + full task grid (needs Part 2 filters).
- `src/pages/TaskOverview.jsx` — breadcrumbs, "Before you start", rejection preview, key facts (`.summary` handling), verified badge, start CTA.
- `src/pages/HowItWorks.jsx`, `src/pages/Sources.jsx`, `src/pages/Privacy.jsx` — first-pass, on-theme.
- `docs/HANDOFF-UIUX-REDESIGN.md` — this file.

### Rewritten
- `tailwind.config.js`, `index.html`, `src/index.css`
- `src/App.jsx` — full route map:
  - `/` Home
  - `/services` Services
  - `/task/:id` Task overview
  - `/task/:id/questions` Questions (**moved** from `/task/:id`)
  - `/task/:id/checklist` Checklist (unchanged URL)
  - `/how-it-works`, `/sources`, `/about`, `/privacy`, `*` → 404
- `src/components/Layout.jsx` — skip link, sticky navbar, scroll-to-top + `main` focus on route change
- `src/components/Navbar.jsx` — 4 links + language toggle + mobile menu, active lime underline, no navbar CTA
- `src/components/Footer.jsx` — 4 columns, services list, GitHub, "Built for Rack It Up 2026", latest `lastVerified`
- `src/components/TaskCard.jsx` — glass card, lime icon chip, Hindi name, Verified/Coming-soon, last-verified, arrow nudge
- `src/pages/Home.jsx` — hero + search + quick chips + trust row + sample card; popular services; how it works (01–03); what you get; final CTA
- `src/pages/About.jsx`, `src/pages/NotFound.jsx` — on-theme first pass
- `src/data/taskCatalog.js` — now exposes `lastVerified`, `category`, `summary`, `popular`, and exports `popularTasks` (falls back to first 6 available)

### Small edits
- `src/pages/Checklist.jsx` — 4 links changed from `/task/:id` to `/task/:id/questions`. **Nothing else changed.**

### Verified in Part 1
- `npm run build` ✅, `npm run lint` ✅
- No console errors on `/`, `/services`, `/task/passport`, `/task/passport/questions`, `/task/passport/checklist`, `/sources`, `/about`
- Drawer, language toggle, route focus/scroll checked in the in-app browser
- Fixed a real crash: `task.fee` / `task.processingTime` are **objects** `{ summary, rows?, note, source }`, not strings. Use `.summary` (see `factText()` in `TaskOverview.jsx`).

---

## 3b. What Part 2 delivered (complete)

### New files
- `src/utils/format.js` — shared `formatDate()` and `factText()` (safe for object-shaped `fee` / `processingTime`).
- `src/components/CategoryChips.jsx` — 44px filter pills, `aria-pressed`, horizontal scroll on mobile, wraps on `sm+`.
- `src/components/EmptyState.jsx` — icon box, `<h2>`, description, optional action.
- `src/components/Callout.jsx` — variants `info` / `official` / `success` / `risk` with a 4px left border.
- `src/components/Accordion.jsx` — `aria-expanded` + `aria-controls`, animated `grid-template-rows`, `inert` when closed, reduced-motion safe. Used by document alternatives, office fee table and help FAQs.

### Rewritten
- `src/pages/Services.jsx`
  - State lives in the URL: `?q=&category=&available=1` (typing uses `replace`).
  - Search across name, Hindi name, description, summary and category label.
  - Category chips + "Available now" toggle + live result count + empty state.
  - Unknown `category` values in the URL are ignored safely.
  - "Clear filters" sits inline with the result count and also inside the empty state.
- `src/pages/TaskOverview.jsx`
  - Key facts card first on mobile (`order`), sticky `top-24` on desktop.
  - Fixed bottom "Start document check" bar on mobile; card CTA hidden below `lg`; page uses `pb-24`.
  - "What is not covered" renders `task.unverified` (never invented).
  - First two rejection titles, verified badge + date, source link, `factText()` for fee/time.
  - Unknown or question-less task shows a notice with "Go to services".
- `src/pages/Questions.jsx`
  - New palette, breadcrumbs, "Question N of M" + task badge, lime progress bar (200 ms).
  - Options are `role="radio"` in a `role="radiogroup"`, 64px min height, roving tabindex, arrow/Home/End keys move selection + focus, Enter/Space select natively.
  - Explicit Back / Next action bar (static `sm+`, fixed mobile) — Next is disabled until an answer exists.
  - Answers are kept when going Back; the last question navigates with `buildChecklistPath`.
  - Focus still moves to the question heading on every change (first render skipped).
- `src/components/TaskCard.jsx` — unchanged; already on-theme and already marks coming-soon cards `aria-disabled` with no opacity.

### Data
- `src/data/taskCatalog.js` now owns the browsing taxonomy (`serviceCategories`: Identity, Travel and transport, Money and banking, Certificates, Education) and exposes `category` / `categoryLabel`.
- `task.category` from `tasks.json` still wins if it is added later; `tasks.json` was **not** edited.
- `popularTasks` unchanged.

### Verified in Part 2
- `npm run build` ✅, `npm run lint` ✅, all five test scripts ✅
- Screenshots reviewed at 360 / 768 / 1280 for `/services`, filtered `/services?category=money&available=1`, empty `/services?q=zzz`, `/task/passport`, `/task/passport/questions`
- URL filters survive a reload; empty state resets to `/services`
- Keyboard run: option click → Next → Q2 → Tab → ArrowDown selects and focuses the second radio → Back keeps answers → full path lands on `/task/passport/checklist?applicationType=fresh&age=minor&serviceType=normal&employment=government`
- No console errors in the in-app browser

---

## 4. Known issues / gotchas (read before Part 3B) — light-first theme

1. **Tailwind config changes need a dev-server restart.** A stale process throws `The 'bg-ink' class does not exist` and a blank page. Kill the process on port 5173 and re-run `npm run dev`.
2. **No old palette classes remain in `src/**/*.jsx`.** Search:
   `rg "(text|bg|border|divide|ring)-(primary|slate|amber|warning)" src` returns nothing. Only
   `text-white` on the `success` tick fill is intentional.
3. **Badges must match the data.** Every task has a non-empty `unverified[]`, so the checklist
   header and task overview say “Needs a check”, not “Verified”. Only show “Verified” when gaps
   are empty. Sources already behaved this way.
4. **The summary sidebar is height-gated.** `.checklist-aside` is sticky only at ≥1024px wide and
   ≥920px tall; below that it scrolls with the page so Share / Start over stay reachable.
5. **Checklist anchors:** `:target` is `6rem` on desktop and `8rem` below 640px, where the section
   sub-nav is sticky under the 64px navbar.
6. **Print is one A4 page** for all five tasks. `PrintChecklist` renders only in print; the shell,
   navbar, footer, sidebar, sub-nav and mobile bar are hidden. Re-check the PDF page count after
   adding print content.
7. **`tasks.json` does not have** `category`, `summary`, `popular`, or `question.why`. Do not guess them. The browsing categories live in `src/data/taskCatalog.js` (data-file `category` still overrides), and `taskCatalog` keeps safe fallbacks for the rest.
8. **Tests:** `scripts/smoke-test.mjs` now covers the full route map (`/services`, `/task/:id/questions`, `/how-it-works`, `/sources`, `/privacy`). All five scripts pass. `buildChecklistPath` still targets `/task/:id/checklist` — correct, keep it.
9. **Readiness logic** must be checked against redesign spec §9.1 (`ticked ÷ total visible documents`, no divide-by-zero). Read `src/utils/buildChecklist.js` first; do not rewrite it beyond that fix.
10. **Print must stay light.** `index.css` print block forces white/ink and keeps the `.print-*` styles. Never let dark surfaces or buttons reach print.
11. `MobileDrawer` receives an unused `id` prop from Navbar (the panel hardcodes `id="mobile-menu"`). Harmless; clean up if touching it.
12. `favicon.svg` is already updated to the ink/lime mark.
13. `Home` now has one ink primary in the hero and one lime primary inside the dark CTA band — two different sections, intentional. Do not add a third.
14. `text-muted` is metadata-only. Dates and labels are acceptable, paragraphs are not.
15. **Bilingual copy goes through `t()`** from `src/language.js`. Dictionary keys are the exact
    English source strings, so editing English copy means editing the key too. Never hardcode
    Hindi in a component; a missing key falls back to English by design.
16. **The language state is one provider** (`LanguageProvider` in `main.jsx`). Do not add local
    language state to a toggle or drawer — both instances must stay in sync.

---

## 5. Build log (all parts complete)

### PART 2 — Services, Task overview, Questions — ✅ COMPLETE (light-first)

All of 2.1–2.4 are implemented **on the corrected light-first theme** from
`docs/FIX-THEME-CARD-STATES.md` (white cards on `page`, ink primary actions, lime only on ink).
`Callout.jsx`, `Accordion.jsx`, `ReadinessRing.jsx`, `SummaryPanel.jsx` and
`MobileSummaryBar.jsx` exist and are reusable; `formatDate` / `factText` live in
`src/utils/format.js`. The bullet lists below describe the original Part 2 intent; where
they mention lime progress bars or lime/10 fills, the theme fix supersedes them.

**2.1 Services (`src/pages/Services.jsx`)**
- Read state from the URL: `?q=&category=&available=1` via `useSearchParams`.
- Add `CategoryChips.jsx`: Identity, Travel and transport, Money and banking, Certificates, Education. Show only categories present in data.
- Add an "Available now" toggle (button/switch) — 44px target.
- Result count in `text-silver`; EmptyState card with search icon, "No service matches '<q>'", Clear filters.
- Cards: 1 / 2 / 3 columns; unavailable cards readable with no opacity, `aria-disabled`, "Coming soon".
- Add `category` values to `tasks.json` only where certain.

**2.2 Task overview (`src/pages/TaskOverview.jsx`)**
- Finish per spec §6.3: "What is not covered", first 2 rejection titles, key facts card, `Last verified` + source, verified badge.
- Desktop: sticky right card. Mobile: key facts first + fixed bottom bar with "Start document check" (`pb-24` on the page).
- If the task is unavailable → redirect/notice to `/services`.
- Reuse `factText()` for object-shaped `fee`/`processingTime`.

**2.3 Questions (`src/pages/Questions.jsx`)**
- Breadcrumb: Home > Services > {task} > Questions.
- Header row: "Question N of M" left, task badge right; lime progress bar (200 ms fill).
- Question card (max-w-3xl): H1 focus target, Hindi question if present, optional `question.why`.
- Options as a **radiogroup**: 64px min height, 2px border, hover, selected = 2px lime border + lime/10 fill + 24px lime check circle with `text-ink-deep` icon; `role="radio"`, `aria-checked`, arrow-key navigation, Enter/Space select.
- Sticky bottom action bar on mobile: `btn-secondary` Back, `btn-primary` Next / "Get my checklist".
- Keep answers when going Back. Last answer navigates to `/task/:id/checklist?...` via `buildChecklistPath`.
- Focus the question heading on every change (keep the existing ref pattern).

**2.4 New shared components**
- `src/components/CategoryChips.jsx`
- `src/components/EmptyState.jsx`
- `src/components/Callout.jsx` (variants: info / official / success / risk)
- `src/components/Accordion.jsx` (`<button aria-expanded aria-controls>`, animated height, reduced-motion safe)

**Done when:** filters survive refresh, empty state works, options are keyboard-operable, every answer path reaches the right checklist, share links still open.

---

### PART 3 — Checklist (split into 3A and 3B)

> User instruction: work in sub-parts and stop for approval. Both 3A and 3B are complete;
> 3B refinements are listed below.

#### PART 3A — Checklist shell, summary, document cards — ✅ COMPLETE

**Files**
- `src/pages/Checklist.jsx` — new header band, answer chips, section sub-nav, 2/3 + 1/3 grid, mobile padding; all checklist/share/storage logic preserved.
- `src/components/ReadinessRing.jsx` — 120px SVG, track `border`/`text-hairline`, stroke `ink`, `success` at 100%, 600 ms `stroke-dashoffset` via inline transition; global reduced-motion rule disables it. `compact` mode for the mobile bar.
- `src/components/SummaryPanel.jsx` — ring + counts + 100% success callout + Share (ink primary) / Print (secondary) / Start over (ghost) + share status/manual URL fallback + last verified + source + guidance line.
- `src/components/MobileSummaryBar.jsx` — mini ring, "x of y ready", % complete, Print icon button, Share primary; shows share status text; hidden at `lg` and in print.
- `src/components/DocumentItem.jsx` — rebuilt: 44px hit area, 28px box (`success` fill + white tick), name + Hindi + why, `Required` / `If applicable` derived from `showIf`, checked = 4px `success` left border with no fade/strike, `Accordion` for alternatives + "What if I don't have it?" risk callout + source link.
- `src/index.css` — added `:target` scroll margin so anchor jumps clear the sticky navbar (refined in 3B to 6rem desktop / 8rem mobile).

**Layout delivered**
- White header band: breadcrumbs, H1 "Your checklist for {task}", Hindi name, verified badge, "Your answers" chips + "Change answers".
- Sub-nav: Documents | Rejection risks | Office and fees | Sources; sticky under the navbar on mobile, static from `sm`.
- Desktop: content `minmax(0,1fr)` + `21rem` sidebar; sticky only when the whole card fits (see 3B).
- Mobile: single column, `pb-28`, fixed summary bar.
- Readiness = ticked ÷ visible documents (unchanged helper). 0 total is handled upstream by `NoMatches`.

**Verified in 3A**
- `npm run build` ✅, `npm run lint` ✅, all five test scripts ✅
- 1280 and 360 screenshots reviewed; ticking 2 of 7 updates the ring/text to `2 of 7 documents ready`
- No horizontal overflow at 360; no console errors
- Accordion keyboard button, `aria-expanded`/`aria-controls`, `inert` when closed

#### PART 3B — Remaining checklist cards + print — ✅ COMPLETE

**Files**
- `src/components/RejectionTips.jsx` — numbered white cards, 4px `risk` left border, alert icon,
  “How to fix” block on `risk-tint`, source link with external-arrow icon.
- `src/components/OfficeInfo.jsx` — four white cards: Where to apply, Fee (fee-table accordion,
  note + source), Processing time (note + source), Official website (secondary button). Object
  fields go through `factText()`.
- `src/components/HelpPanel.jsx` — light section, channel cards with `Call` / `Official page`,
  `help.intro` / `help.note` callouts, FAQ `Accordion` list.
- `src/components/TrustPanel.jsx` — one white evidence card: verified `<time>`, sources accordion,
  `unverified` gaps callout, “Guidance, not an official service” callout, official link.
- `src/components/SummaryPanel.jsx` — added compact Fee / Processing time facts (3-line clamp,
  full text in `title` and Office info), “Details →” anchor, honest checked-date wording when
  gaps exist.
- `src/components/PrintChecklist.jsx` + `src/index.css` print block — top three rejection risks
  with fixes, “still need an official check” line, one A4 page; the old `print-office`/risk CSS
  was completed.
- `src/pages/Checklist.jsx` — header badge is now `badge-warn` “Needs a check · {date}” whenever
  `unverified` is non-empty; sidebar uses `.checklist-aside`.
- `src/pages/TaskOverview.jsx` — same accurate badge rule.
- `src/components/Layout.jsx`, `src/components/Footer.jsx` — footer bottom row gets extra padding
  on checklist/task-overview routes so the fixed mobile bar never covers the legal row.
- `src/index.css` — `.checklist-aside` height-gated sticky rule; `:target` is 6rem desktop /
  8rem below 640px.

**Verified in 3B**
- `npm run build` ✅, `npm run lint` ✅, all five test scripts ✅
- Tick persistence after reload (1 of 7), share fallback + manual URL, ring text, mobile bar
- Keyboard: visible `focus-within` ring on the document label; FAQ and document accordions toggle
  with Enter/Space, `aria-expanded` updates
- Anchor jumps land 11–14px below the sticky mobile sub-nav; desktop scroll margin is 6rem
- Sticky aside at 1280×1000; static (not clipped) at 1280×900 with the taller voter-id card
- 360 / 768 / 1280 screenshots reviewed for all four sections; no horizontal overflow at 360
- Footer legal row has 41px clearance above the fixed bar
- Print PDFs: passport 1 page, PAN 1 page, voter-id 1 page; no stray nav/sidebar/bar in print
- No console errors; no old palette classes left in `src/**/*.jsx`

---

### PART 4 — Remaining pages, bilingual UI, QA — ✅ COMPLETE

**Files**
- `src/pages/HowItWorks.jsx` — 6-step numbered timeline with real sequence, “What this tool does
  not do” callout, five-question `Accordion` FAQ, latest-check badge and one ink CTA.
- `src/pages/Sources.jsx` — desktop table (Service | Official source | Last verified `<time>` |
  Not yet verified | Status) plus stacked cards below `lg`; “Needs a check” whenever `unverified`
  is non-empty; gap list per task; GitHub issue link.
- `src/pages/About.jsx` — mission, “At a glance” facts, four value cards with icons, Rack It Up
  2026 block, stack chips, GitHub link and `Choose a service` CTA.
- `src/pages/Privacy.jsx` — summary callout + “What we store”, “Share links”, “Disclaimer”;
  honest local-storage/share-link wording; links to Sources and How it works.
- `src/pages/NotFound.jsx` — translated heading/body, primary “Go to services”, secondary
  “Go home”, focus-visible styles from `.btn-*`.
- `src/pages/Home.jsx`, `Checklist.jsx`, `TaskOverview.jsx`, `TaskCard.jsx`, `DocumentItem.jsx`,
  `SummaryPanel.jsx`, `MobileSummaryBar.jsx`, `Navbar.jsx`, `MobileDrawer.jsx`, `Footer.jsx` —
  wired to the shared language context for key labels.
- `src/language.js` — English→Hindi dictionary (chrome, actions, badges, page headings, Home,
  How it works, Sources, About, Privacy, 404) with English fallback for missing strings.
- `src/components/LanguageProvider.jsx` — single provider in `main.jsx`; both toggle instances
  (navbar and drawer) now share one state, and `<html lang>` + `papers-ready-lang` stay in sync.
- `src/components/LanguageToggle.jsx` — consumes the context instead of local state.

**Hindi scope (documented for proofreading)**
- Swapped at runtime: nav/footer, Home sections and hero, How it works (steps, callout, FAQ),
  Sources headings/status, About (mission, values, facts, hackathon block), Privacy sections,
  404, checklist header/actions/badges, document names and requirement badges.
- Task/question/option names already come from data (`nameHi`, `labelHi`); answer chips and
  document names now switch to the Hindi data.
- Long-form data copy (`document.why`, alternatives, rejection tips, office notes, `unverified`
  gaps) and editorial paragraphs on Services/Questions stay in English and fall back safely.
  Proofread the dictionary in `src/language.js` before translating those.
- Verified at 360/1280 in Hindi: no horizontal overflow on any route, no clipped headings,
  toggle switches both ways and persists across reloads.

**Imagery decision**
- No external photos were added. The editorial pages are text-led and the design already carries
  the ink/lime identity without stock imagery; avoiding hotlinks keeps the repo dependency-free.
  If photos are added later, put them in `public/images/` with `alt`, `width`, `height`,
  `loading="lazy"` and an attribution note — never hotlink.
- Favicon is already the ink/lime mark.

**Verified in Part 4**
- `npm run build` ✅, `npm run lint` ✅ (clean, no warnings), all five test scripts ✅
- Hindi screenshots: home, checklist, task overview, how-it-works, sources, about, privacy, 404
  at 360; how-it-works/sources/about/privacy at 1280
- No horizontal overflow at 360 or 1280 on any route; `document.documentElement.scrollWidth`
  equals the viewport
- Toggle: `सेवाएँ → Services`, `<html lang>` `hi → en`, stored value persists, drawer links and
  language label switch, no console errors
- English pass unchanged: checklist H1, document name + Hindi subtitle, required badges, share
  bar and print layout still render as in 3B
- Smoke test covers `/how-it-works`, `/sources`, `/about`, `/privacy` and the 404 route

---

## 6. Copy and content notes

- Home H1: "Know which documents to carry before you go to the office."
- Subtitle: "Answer a few questions and get your checklist, with official sources and the date we last checked them."
- Avoid "Never get sent back" and any unsourced statistic. Use "Last verified <date>" only when there are no gaps; otherwise "Checked <date>. Some details still need a check."
- `lastVerified` values currently: Passport `2026-12-11`, the other four available tasks `2026-12-12`.
- Available tasks: passport, driving-licence, pan, aadhaar-update, voter-id. The other five are "Coming soon".

---

## 7. Exact next commands

```bash
cd D:\Rackit_Up_hackathon\papers-ready
# if the dev server is stale after tailwind.config.js edits:
#   kill the process on port 5173, then:
npm run dev

# verification loop
npm run build
npm run lint
```

**All planned parts are complete.** Optional follow-ups, only if asked: add attributed free
photos to About / How it works, translate the remaining long-form data copy (document reasons,
alternatives, rejection tips, office notes), add Open Graph preview images, or proofread the
Hindi dictionary in `src/language.js` with a native speaker. Re-run `npm run build`, `npm run
lint` and all five test scripts after any change. Never commit, push or deploy.
