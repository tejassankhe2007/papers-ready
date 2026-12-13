# Papers Ready: UI/UX redesign spec for the implementation agent

**Project:** Papers Ready (govt document checklist), built for Rack It Up 2026
**Stack (unchanged):** React + Vite, Tailwind CSS v3, React Router, lucide-react, JSON data, localStorage
**Goal of this change:** apply the final slate palette (60-30-10), split the single-page layout into a proper multi-page site, and make the app look and behave like a trustworthy, professional product.
**Scope:** UI, layout, routing and the small data/logic fixes listed in section 9. Do not rewrite `buildChecklist.js` beyond what section 9 says.

---

## 0. Rules for the agent (read first)

1. Work in the phases in section 12, one phase at a time. After each phase: run `npm run build`, `npm run lint`, `npm run test:logic`, give a test checklist, a commit message, and stop for approval.
2. Never hard-code hex values in components. Use the token names in section 2.
3. Keep existing token names where possible (`primary`, `accent`, `success`, `risk`, `surface`, `background`, `border`, `text-primary`, `text-secondary`, `focus`) and change their values. This keeps the diff small. Then fix the usages listed in section 2.5.
4. Do not invent facts, fees, times or document rules. If something is not in `tasks.json`, show "Check the official site" with the link.
5. Do not add libraries. Lucide icons only. No emoji icons.
6. Never claim you tested something you did not run.
7. Light theme only. Remove the dark-mode token column. Dark mode is out of scope.
8. Copy rules: sentence case, plain verbs, no ALL-CAPS labels, no arrows appended to button text, no absolute promises ("never", "always current", "100% accurate"). Use "Last verified: <date>" instead.

---

## 1. What changes (summary)

| Area | Now | After |
|---|---|---|
| Palette | Navy primary + blue accent, bluish Tailwind `slate` greys | Slate palette (60-30-10) with saffron as the one accent |
| Pages | Home (everything) + About + task pages | Home, Services, Task overview, Questions, Checklist, How it works, Sources, About, Privacy, 404 |
| Home | Hero, full catalog, how it works, CTA, all on one page | Short landing page: hero, 6 popular services, how it works, sample checklist, trust points, final CTA |
| Checklist | Single column, long scroll | Two-column on desktop (documents left, sticky summary right); sticky bottom bar on mobile |
| Readiness | 100% if any answers exist (wrong) | Ticked documents divided by total required documents (see section 9) |
| Navbar | Home, About | Dark slate bar: logo, Services, How it works, Sources, About, EN/हिं toggle, mobile drawer |
| Footer | Light | Dark slate, 4 columns, official-site disclaimer |
| Trust | Mentioned in copy | Dedicated Sources page, "Last verified" on every task, evidence-style badges |

---

## 2. Design tokens

### 2.1 Palette (60-30-10)

| Share | Role | Token | Hex | Contrast notes (WCAG, computed) |
|---|---|---|---|---|
| 60% | Page background | `background` | `#F3F5F5` | ink on it 17.1:1 |
| 60% | Cards, inputs, modals | `surface` | `#FFFFFF` | ink on it 18.7:1 |
| 60% | Dividers, card borders | `border` | `#CCD0CF` | decorative only (1.6:1 on white), never for inputs |
| 30% | Brand: navbar, hero, primary text colour, footer base | `primary` | `#253745` | white on it 12.3:1 |
| 30% | Deepest brand: footer, hero overlay | `primary-dark` | `#11212D` | white on it 16.4:1 |
| 30% | Subtle brand fill (badges, hover) | `primary-light` | `#E6EBEE` | primary on it 10.2:1 |
| 10% | Accent (CTA fill) | `accent` | `#F29A2E` | ink text on it 8.4:1. On white only 2.2:1, so never use as text or thin border on light backgrounds |
| 10% | Accent hover | `accent-hover` | `#E08A1E` | ink text on it 7.0:1 |
| 10% | Accent tint (selected option bg, notes) | `accent-light` | `#FDF1DF` | primary on it 11.0:1 |
| Text | Headings and body | `text-primary` | `#06141B` | |
| Text | Secondary text | `text-secondary` | `#4A5C6A` | 6.9:1 on white, 6.3:1 on `background`; do not use on `#CCD0CF` (4.45:1) |
| Control | Input/checkbox borders | `line-strong` | `#6B7C88` | 4.3:1 on white (meets the 3:1 non-text minimum) |
| Disabled | Icons, disabled borders only | `muted` | `#9BA8AB` | 2.5:1 on white: never for text |
| Status | Success | `success` | `#1E7A4C` | white on it 5.3:1 |
| Status | Success tint | `success-light` | `#E3F2EA` | success on it 4.6:1 |
| Status | Risk | `risk` | `#B3261E` | white on it 6.5:1 |
| Status | Risk tint | `risk-light` | `#FBE9E7` | risk on it 5.6:1 |
| Focus | Focus ring on light | `focus` | `#253745` | 12:1 |
| Focus | Focus ring on dark bands | `focus-on-dark` | `#F29A2E` | 5.5:1 on `primary`, 7.4:1 on `primary-dark` |

**Removed tokens:** `warning`, `warning-light` and all dark-mode values. Use the neutral "If applicable" badge and the `accent-light` note callout instead of amber warnings (amber would clash with the saffron accent).

**Status colours (green/red) are functional, not part of the 10%.** Use them only on tick icons, small badges, the 100% ring, and rejection-risk left borders. Never fill a whole card with them.

**Saffron discipline (the 10%):**
- One saffron button per screen: the next step the user should take.
- Selected-answer check badge on the Questions page.
- The logo mark dot.
- Focus ring and the active-link underline on dark bands.
- Nothing else. Not links, not icons, not borders on light backgrounds, not progress bars.

### 2.2 Tailwind config (replace `theme.extend.colors`)

```js
// tailwind.config.js
colors: {
  background: '#F3F5F5',
  surface: '#FFFFFF',
  border: '#CCD0CF',
  'line-strong': '#6B7C88',
  muted: '#9BA8AB',

  primary: { DEFAULT: '#253745', dark: '#11212D', light: '#E6EBEE' },
  'primary-hover': '#11212D',

  accent: { DEFAULT: '#F29A2E', hover: '#E08A1E', light: '#FDF1DF' },
  'accent-hover': '#E08A1E',
  'accent-light': '#FDF1DF',

  success: { DEFAULT: '#1E7A4C', light: '#E3F2EA' },
  'success-light': '#E3F2EA',
  risk: { DEFAULT: '#B3261E', light: '#FBE9E7' },
  'risk-light': '#FBE9E7',

  'text-primary': '#06141B',
  'text-secondary': '#4A5C6A',
  'text-muted': '#4A5C6A',      // alias: old muted text must meet 4.5:1
  focus: '#253745',
  'focus-on-dark': '#F29A2E',
  'primary-light': '#E6EBEE',
  'primary-dark': '#11212D',
}
```

Also **override Tailwind's default `slate`** so stray `slate-*` classes cannot reintroduce bluish greys: either remove all `slate-*` usages (preferred, see 2.5) or map `slate-50/100/200/300` to `#F3F5F5 / #E6EBEE / #CCD0CF / #9BA8AB`.

### 2.3 Typography (keep fonts, adjust colours and rules)

Keep Poppins (display), Inter (body), Noto Sans Devanagari (Hindi). Rules:
- Headings `text-text-primary`. Body `text-text-primary`. Secondary `text-text-secondary`.
- Hindi text: `line-height: 1.7`, no `line-clamp`, no letter-spacing, same size as the English text next to it.
- Line length under 75 characters for paragraphs (`max-w-prose` or `max-w-2xl`).
- Do not accent a single word in a heading with a different colour. Headings stay one colour.
- No tracked-out ALL-CAPS eyebrows above headings. A small sentence-case badge is allowed only when it carries information (for example "Last verified 12 Dec 2026").

### 2.4 Radius, shadow, motion (mostly keep)

- Cards: `rounded-xl`, `border border-border`, `shadow-sm`. Hover on clickable cards: `border-line-strong shadow-md`.
- Buttons and inputs: `rounded-lg`. Badges: `rounded-full`.
- Do not add a hover transform to every card; only the arrow icon on service cards nudges 4px.
- Page-load motion: none except the readiness ring fill (600ms) and the progress bar fill (200ms). Respect `prefers-reduced-motion`.
- Keep 44px minimum touch targets via `min-h-touch`.

### 2.5 Find-and-fix list (do this right after changing the config)

Search the codebase and fix every hit. These are the usages that break when `accent` becomes saffron or when the greys change.

| Search for | Problem | Replace with |
|---|---|---|
| `text-accent` | Saffron text on white is 2.2:1 | `text-primary` + `underline underline-offset-2` for links |
| `border-accent`, `focus:border-accent`, `ring-accent` | Saffron on white fails 3:1 | `focus:border-primary focus:ring-primary/30` |
| `bg-accent text-white` | White on saffron is 2.0:1 | `bg-accent text-text-primary` |
| `text-text-muted` (old `#94A3B8`) | 2.6:1 | `text-text-secondary` |
| `slate-50`, `slate-100`, `slate-200` | Bluish greys | `bg-primary-light`, `bg-background`, `bg-border` |
| `opacity-60` on disabled cards | Lowers text contrast | no opacity; use `bg-primary-light` + "Coming soon" badge + `text-text-secondary` |
| `warning`, `badge-warning`, `warning-light` | Removed | `badge-neutral` ("If applicable") or the note callout |
| `shadow-focus` (`#0369A1`) | Old blue | `0 0 0 3px #253745` (light) / `0 0 0 3px #F29A2E` (dark band) |
| hard-coded hex values | Breaks palette | token class |

---

## 3. Colour-to-component map

This is the table to follow when styling any component.

### 3.1 Global and navigation

| Component | Background | Text / icon | Border | Notes |
|---|---|---|---|---|
| Page body | `background` | `text-primary` | | |
| Navbar | `primary` | white; inactive links `#CCD0CF` | bottom `primary-dark` | Sticky, 64px |
| Navbar active link | transparent | white | 2px bottom `accent` | accent underline is non-text, on dark |
| Navbar hover | `primary-dark` | white | | |
| Logo mark | | white file icon, 6px `accent` dot | | |
| Language toggle (EN / हिं) | transparent | `#CCD0CF` | 1px `muted` | Active segment: white bg, `text-primary` |
| Mobile drawer | `primary-dark` | white | dividers `primary` | Full-height panel, close button top right |
| Footer | `primary-dark` | headings white, links `#CCD0CF` (10.6:1) | top `primary` | Link hover: white + underline |
| Footer bottom bar | `primary-dark` | `#9BA8AB` (6.7:1 on this bg) | top `primary` | |
| Skip link | `accent` | `text-primary` | | Visible on focus only |
| Breadcrumbs | transparent | `text-secondary`, current page `text-primary` | | Chevron icons `muted` |
| Page header band (inner pages) | `surface` | `text-primary` | bottom `border` | |

### 3.2 Buttons

| Variant | Background | Text | Border | Hover | Use |
|---|---|---|---|---|---|
| `btn-primary` | `accent` | `text-primary` | none | `accent-hover` | The single next-step action per screen |
| `btn-brand` | `primary` | white | none | `primary-dark` | Important but not the main step (for example "Check another service") |
| `btn-secondary` | `surface` | `primary` | 2px `line-strong` | `primary-light` | Back, Change answers, Print |
| `btn-ghost` | transparent | `primary` | none | `primary-light` | Low-emphasis actions |
| `btn-on-dark` | transparent | white | 2px `#CCD0CF` | `primary` | Secondary button on dark bands |
| Disabled (all) | `primary-light` | `text-secondary` | 1px `border` | none | No opacity trick, `cursor-not-allowed` |
| Focus (light bg) | | | 3px ring `primary` + 2px white offset | | |
| Focus (dark band) | | | 3px ring `accent` + 2px `primary-dark` offset | | |

### 3.3 Forms and controls

| Component | Default | Hover | Focus | Error | Selected / checked |
|---|---|---|---|---|---|
| Text / search input | bg `surface`, border 1px `line-strong`, text `text-primary`, placeholder `text-secondary` | border `primary` | border `primary`, 3px ring `primary/30` | border `risk`, helper in `risk` with icon | |
| Search input inside the dark hero | same as above (white field on dark band) | | ring `accent` | | |
| Answer option (Questions page) | bg `surface`, border 2px `border` | border `line-strong`, bg `background` | 3px ring `primary` | | border 2px `primary`, bg `accent-light`, right-side badge: 24px circle `accent` with `text-primary` check icon |
| Document checkbox | 28px box, border 2px `line-strong`, bg `surface`, inside a 44px hit area | border `primary` | ring `primary` | | bg `success`, white tick |
| Category chip (Services) | bg `surface`, border 1px `line-strong`, text `text-primary` | bg `primary-light` | ring `primary` | | bg `primary`, white text |
| Toggle ("Available now") | track `line-strong` | | ring `primary` | | track `primary`, white thumb |

### 3.4 Data display

| Component | Background | Text | Border / accent | Notes |
|---|---|---|---|---|
| Card (default) | `surface` | `text-primary` | 1px `border`, `shadow-sm` | |
| Service card icon box | `primary-light` | icon `primary` | | 48px, `rounded-xl` |
| Badge: Required | `primary-light` | `primary` | | |
| Badge: If applicable | `surface` | `text-secondary` | 1px `line-strong` | Replaces amber warning |
| Badge: Verified | `success-light` | `success` + check icon | | |
| Badge: Coming soon | `primary-light` | `text-secondary` + clock icon | | |
| Badge: Risk | `risk-light` | `risk` + alert icon | | |
| Progress bar | track `border` | fill `primary` | | Fill becomes `success` only at 100% |
| Readiness ring (SVG) | track `border` | stroke `primary`; at 100% stroke `success` | | Centre text `text-primary`, label `text-secondary` |
| Ticked document card | `surface` | `text-primary` (no strike-through, no fading) | 4px left border `success` | Tick state must not reduce contrast |
| Rejection risk card | `surface` | `text-primary` | 4px left border `risk` | "How to fix" block inside the card: bg `background`, bold "How to fix" label, check icon `success` |
| Callout: info | `primary-light` | `primary` | 4px left `line-strong` | Info icon |
| Callout: official-site note | `accent-light` | `primary` | 4px left `accent` | Used for "Check the official site" and the disclaimer |
| Callout: success ("Ready to go") | `success-light` | `success` | 4px left `success` | Shown at 100% |
| Source link | transparent | `primary`, underlined | | External-link icon `text-secondary` |
| Table (Sources page) | header `primary-light`, rows `surface`, zebra `background` | `text-primary` | row dividers `border` | On mobile becomes stacked cards |
| Accordion (FAQ, document details) | `surface` | `text-primary` | 1px `border`; open: border `line-strong` | Chevron `text-secondary` |

### 3.5 Bands (the 30%)

| Band | Background | Text |
|---|---|---|
| Home hero | `primary` | headings white, body `#CCD0CF` |
| Final CTA band | `primary` | white, one `btn-primary`, one `btn-on-dark` |
| Footer | `primary-dark` | see 3.1 |
| Everything else | `background` / `surface` alternating | |

Keep dark bands to navbar, hero, final CTA and footer. If a screen looks more than about a third dark, shorten the hero.

---

## 4. Site map and routes

```jsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="services" element={<Services />} />
    <Route path="task/:id" element={<TaskOverview />} />
    <Route path="task/:id/questions" element={<Questions />} />
    <Route path="task/:id/checklist" element={<Checklist />} />
    <Route path="how-it-works" element={<HowItWorks />} />
    <Route path="sources" element={<Sources />} />
    <Route path="about" element={<About />} />
    <Route path="privacy" element={<Privacy />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>
```

- **Breaking change to handle:** `/task/:id` used to be the questions page. It is now the task overview, and questions moved to `/task/:id/questions`. Update `TaskCard`, `Home`, `Questions` (Back and redirects), tests in `scripts/` and the smoke test.
- `/task/:id/checklist?...` is **unchanged**, so share links keep working.
- `vercel.json` rewrites already cover deep links; verify each new route after deploy.
- Unknown task id on any `/task/:id*` route: friendly "service not found" state with a link to `/services`.

### New files

```
src/pages/Services.jsx
src/pages/TaskOverview.jsx
src/pages/HowItWorks.jsx
src/pages/Sources.jsx
src/pages/Privacy.jsx
src/components/PageHeader.jsx
src/components/Breadcrumbs.jsx
src/components/SectionHeader.jsx
src/components/CategoryChips.jsx
src/components/ReadinessRing.jsx
src/components/SummaryPanel.jsx          # desktop sticky sidebar
src/components/MobileSummaryBar.jsx      # mobile sticky bottom bar
src/components/Callout.jsx
src/components/Accordion.jsx
src/components/LanguageToggle.jsx
src/components/MobileDrawer.jsx
src/components/SampleChecklist.jsx       # static preview on Home
src/components/EmptyState.jsx
```

---

## 5. Global layout

### 5.1 `Layout.jsx`

```
Skip link
Navbar (sticky)
<main id="main-content" tabIndex={-1}>  <Outlet/>  </main>
Footer
```
Scroll to top on route change. Move focus to the page `h1` on route change (reuse the existing `headingRef` pattern).

### 5.2 Navbar (desktop ≥ 1024px)

```
[logo: Papers Ready]   Services   How it works   Sources   About            [EN | हिं]
```
- Background `primary`, 64px high, container `max-w-6xl`.
- No CTA button in the navbar (the page's one saffron button lives in the content).
- Links: `px-3 py-2 rounded-lg`, text `#CCD0CF`, hover bg `primary-dark` + white text, active = white text + 2px `accent` underline.

### 5.3 Navbar (mobile < 1024px)

```
[logo]                                   [EN|हिं]   [menu button]
```
- Menu button 44px, opens `MobileDrawer` (full height, slides from right, 200ms; no animation if reduced motion).
- Drawer: links stacked, 56px rows, active row has a 4px `accent` left bar, close button, focus trapped, Escape closes, focus returns to the menu button.

### 5.4 Footer

4 columns on desktop, stacked on mobile:
1. Brand + one-sentence description + "Guidance tool, not an official service."
2. Services: top 5 available tasks
3. Learn: How it works, Sources, About
4. Legal: Privacy and disclaimer, GitHub link

Bottom bar: copyright, "Built for Rack It Up 2026", last data check date (the newest `lastVerified` in `tasks.json`).

### 5.5 Containers and spacing

- `container-page`: `max-w-6xl` (was `max-w-5xl`) for Home, Services, Checklist.
- `container-narrow`: `max-w-3xl` for Questions, How it works, About, Privacy.
- Section rhythm: `py-12 sm:py-16`; inner pages: header band `py-8 sm:py-10`, content `py-8 sm:py-12`.

---

## 6. Page specs

### 6.1 Home `/` (short, not a catalog)

```
┌──────────────────────────────────────────────────────────────┐
│ HERO (bg primary)                                            │
│  left: H1 + subtitle + search + quick chips + trust row      │
│  right (lg+): SampleChecklist card (the memorable element)   │
├──────────────────────────────────────────────────────────────┤
│ Popular services (bg background): 6 TaskCards + "All services"│
├──────────────────────────────────────────────────────────────┤
│ How it works (bg surface): 3 steps                           │
├──────────────────────────────────────────────────────────────┤
│ What you get (bg background): 4 evidence points              │
├──────────────────────────────────────────────────────────────┤
│ Final CTA band (bg primary)                                  │
└──────────────────────────────────────────────────────────────┘
```

**Hero**
- H1 (white, one colour for the whole line): "Know which documents to carry before you go to the office."
- Subtitle (`#CCD0CF`): "Answer a few questions and get your checklist, with official sources and the date we last checked them."
- Search: label "Find a service", white input, search icon, clear button. On submit go to `/services?q=<text>`.
- Quick chips below search (Passport, Driving licence, PAN, Aadhaar update): `btn-on-dark`-style pills, link to `/task/:id`.
- One `btn-primary`: "Check my documents" → `/services`.
- Trust row (3 items, white text, `#CCD0CF` icons): "Official sources only", "Last verified date on every checklist", "Nothing stored on a server".
- **Right side (lg and up): `SampleChecklist`.** A white card showing a static, clearly labelled **"Sample"** Passport checklist with: readiness ring at 60%, 3 document rows (2 ticked with `success` ticks), one rejection-risk row. This is the visual proof of the product. On mobile hide it and show a smaller version below the CTA, or skip it.
- Do not put real fee or time numbers in the sample unless they come from `tasks.json`.

**Popular services**: `SectionHeader` ("Popular services", right-aligned link "View all services" in `primary`, underlined). 6 cards from tasks with `popular: true` (fallback: first 6 available). Grid `1 / 2 / 3` columns.

**How it works** (3 steps, numbered because it is a real sequence): 1 Choose a service, 2 Answer a few questions, 3 Get your checklist. Number badge: 32px circle `primary` with white number. Icon box `primary-light`. Link "Read the full method" to `/how-it-works`.

**What you get** (4 cards, no numbers): Source link on every item, Last verified date, What to do if a document is missing, Printable and shareable checklist. Icon colour `primary`, icon box `primary-light`.

**Final CTA band**: heading "Ready to check your documents?", `btn-primary` "Choose a service", `btn-on-dark` "How we verify".

### 6.2 Services `/services`

```
PageHeader (breadcrumb: Home > Services; H1 "Services"; subtitle)
Toolbar: search input | category chips (scroll horizontally on mobile) | "Available now" toggle
Result count (text-secondary)
Grid of TaskCards (1 / 2 / 3 cols)   or  EmptyState
```
- Categories (add `category` to each task): Identity, Travel and transport, Money and banking, Certificates, Education. Show only categories that have tasks.
- Search state lives in the URL (`?q=&category=&available=1`) so it is shareable.
- Empty state: `EmptyState` card with search icon, "No service matches '<q>'", "Clear filters" `btn-secondary`.
- Cards for unavailable tasks stay readable: no opacity, "Coming soon" badge, no link, `aria-disabled`.

**`TaskCard` (updated)**
```
[icon box]                          [Verified badge | Coming soon badge]
Task name (Poppins, text-primary)
Hindi name (text-secondary, font-devanagari)
Short description (2 lines max, English only gets line-clamp)
─────────────
Fee: <summary> · Time: <summary>           (text-secondary, from tasks.json; hide if missing)
Last verified: <date>                      (text-secondary)
```
Entire card is the link. Hover: border `line-strong`, `shadow-md`, arrow icon moves 4px.

### 6.3 Task overview `/task/:id` (new)

```
PageHeader (breadcrumb: Home > Services > Passport; H1 name; Hindi name; summary; Verified badge)
Two columns (lg): 
  left: "Before you start" (what this check covers, who it is for, about 2 minutes, N questions)
        "Common reasons for rejection" preview (first 2 risk titles only)
        "What is not covered" (state/scheme limits from data, or "Check the official site")
  right (sticky card): Key facts: Where to apply, Fee, Processing time, Official website (external link)
                       btn-primary "Start document check" → /task/:id/questions
                       Last verified: <date> + source link
```
Mobile: key-facts card first, then the sections, with a fixed bottom bar holding `btn-primary` "Start document check".
If the task is unavailable, redirect to `/services` with a notice.

### 6.4 Questions `/task/:id/questions`

```
Breadcrumb: Services > Passport > Questions
Progress: "Question 2 of 4" (left) | task name badge (right)
Progress bar (track border, fill primary, animated)
Card (max-w-3xl)
  H1 question (focus target)
  Hindi question (if present)
  Optional line: "Why we ask" (text-secondary, from question.why if present)
  Options (radiogroup): large buttons, 64px min height
Bottom action bar (sticky on mobile, static on desktop):
  [Back: btn-secondary]                    [Next or Get my checklist: btn-primary]
```
- Selected option: border 2px `primary`, bg `accent-light`, saffron check circle on the right (see 3.3). Do not rely on colour alone: the check icon and `aria-checked` carry the state.
- Back keeps earlier answers. After the last answer navigate to `/task/:id/checklist?<answers>`.
- Keyboard: arrow keys move between options (radiogroup), Enter/Space select, Next is reachable by Tab.
- Right column on `lg` (optional, only if time remains): "Your answers so far" list with an edit link per answer.

### 6.5 Checklist `/task/:id/checklist` (most important page)

```
Breadcrumb: Services > Passport > Checklist
Header band (surface): H1 "Your checklist for <task>", Hindi name,
   answer chips (e.g. "New application", "Adult") + "Change answers" link,
   Verified badge with date
Sub-navigation (sticky below navbar on mobile, inline tabs on desktop): Documents | Rejection risks | Office and fees | Sources

Desktop (lg): grid 2 columns (main 2/3, sidebar 1/3)
  MAIN                                       SIDEBAR (sticky top-24)
  ├ Documents (cards)                        ├ ReadinessRing + "3 of 7 ready"
  ├ Rejection risks (3 cards)                ├ Office info (where, fee, time, official link)
  ├ Office and fees (details)                ├ btn-primary "Share checklist"
  ├ Sources                                  ├ btn-secondary "Print / save as PDF"
  └ Disclaimer callout                       └ btn-ghost "Start over"

Mobile: single column; MobileSummaryBar fixed at bottom:
  [mini ring | "3 of 7 ready" | Share button]
```

**Document card** (`DocumentItem`)
```
[checkbox 44px hit area]  Name (Poppins 600)                    [Required | If applicable badge]
                          Hindi name
                          Why it's needed (1 line, text-secondary)
                          [Details v]  (Accordion: Accepted alternatives | If you don't have it | Source link)
```
- Ticked: 4px left border `success`; text colour unchanged.
- "If you don't have it" content uses the `Callout` info style. Accepted alternatives: list with check icons `success`.
- Every document with no source shows "Check the official site" + the task's official link.

**Readiness and states**
- `ReadinessRing`: SVG 120px (96px in the mobile bar). Fill animates 600ms unless reduced motion. Text: "<n>%" large, "<ticked> of <total> ready" below.
- At 100%: ring stroke `success`, `Callout` success "Ready to go. Carry originals and one set of photocopies if the official site says so." (only say photocopies if the data says so; otherwise keep the first sentence only.)
- 0 ticked: neutral message "Tick each document as you gather it."

**Rejection risk card** (`RejectionTips`): alert icon `risk`, title, "How to fix" block, source link; 4px left border `risk`.

**Sources section:** list of source links with "Verified <date>" in `text-secondary`; link to `/sources`.

**Disclaimer** (`Callout` official-site style): "This is a guidance tool. Always confirm with the official website before visiting."

**Bottom actions** (end of main column): `btn-brand` "Check another service" → `/services`, `btn-secondary` "Change answers" → questions page.

### 6.6 How it works `/how-it-works` (moved from About)

- `PageHeader` + narrow container.
- Vertical timeline (this is a real sequence, so numbered): the 6 "How we build checklists" steps from the old About page. Number circle `primary`, connector line `border`.
- "What this tool does not do" `Callout` info: does not replace the official site, does not check your actual documents, does not store anything.
- FAQ `Accordion` (5 items): Is my data stored? Is this an official service? How are the checklists verified? What if the rules change? Does it cover every state?
  Answers must match the data and privacy statement; use "Check the official site" where unsure.
- End CTA: `btn-primary` "Choose a service".

### 6.7 Sources `/sources` (new, the evidence page)

```
PageHeader: "Sources and verification"
Intro (2 sentences): how sources are chosen (official government sites only) and what "last verified" means.
Table (desktop) / stacked cards (mobile), one row per available task:
  Task | Official source (link) | Last verified (<time dateTime>) | Not yet verified (list or "None") | Status badge
Footer note: "Spotted a mistake?" link (feedback form or GitHub issues).
```
- Data comes from `tasks.json` (`officialLink`, `lastVerified`, `unverified[]`). Status badge: Verified (`success-light`) if `unverified` is empty, otherwise "Needs a check" (`accent-light` bg, `primary` text, info icon).
- Never mark a task Verified if `unverified` is non-empty.

### 6.8 About `/about` (trimmed)

Mission paragraph, the 4 values (cards, no numbers), "Built for Rack It Up 2026", team (names only if the team wants them shown), open-source link, tech stack as a compact list. Remove the "How we build checklists" and "Features list" sections (they moved). End CTA `btn-primary` "Choose a service".

### 6.9 Privacy `/privacy`

Narrow container, three headings: "What we store" (nothing on a server; ticks and language choice stay in your browser), "Share links" (answers in the URL, no personal data), "Disclaimer" (guidance, not legal advice, confirm with the official site). Use `Callout` for the one-line summary at the top.

### 6.10 404

Centered card, `FileQuestion` icon in `primary-light` box, "We couldn't find that page", `btn-primary` "Go to services", `btn-secondary` "Go home".

---

## 7. Component CSS (replace the button, input, badge, card, progress sections in `index.css`)

```css
.btn { @apply inline-flex min-h-touch items-center justify-center gap-2 rounded-lg px-4 py-2.5
        text-base font-semibold transition-colors duration-fast
        focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2
        disabled:cursor-not-allowed disabled:border disabled:border-border
        disabled:bg-primary-light disabled:text-text-secondary; }

.btn-primary   { @apply btn bg-accent text-text-primary hover:bg-accent-hover focus-visible:ring-primary; }
.btn-brand     { @apply btn bg-primary text-white hover:bg-primary-dark focus-visible:ring-primary; }
.btn-secondary { @apply btn border-2 border-line-strong bg-surface text-primary hover:bg-primary-light focus-visible:ring-primary; }
.btn-ghost     { @apply btn bg-transparent text-primary hover:bg-primary-light focus-visible:ring-primary; }
.btn-on-dark   { @apply btn border-2 border-[#CCD0CF] bg-transparent text-white hover:bg-primary-dark
                         focus-visible:ring-focus-on-dark focus-visible:ring-offset-primary; }
/* Primary button on a dark band keeps the saffron fill; use the dark offset */
.on-dark .btn-primary { @apply focus-visible:ring-focus-on-dark focus-visible:ring-offset-primary-dark; }

.card          { @apply rounded-xl border border-border bg-surface p-5 shadow-sm; }
.card-link     { @apply card transition-shadow duration-fast hover:border-line-strong hover:shadow-md; }

.input         { @apply min-h-touch w-full rounded-lg border border-line-strong bg-surface px-4 py-2.5
                         text-base text-text-primary placeholder:text-text-secondary
                         focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/30
                         disabled:bg-primary-light disabled:text-text-secondary; }
.input-error   { @apply input border-risk focus:border-risk focus:ring-risk/30; }

.badge           { @apply inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold; }
.badge-primary   { @apply badge bg-primary-light text-primary; }
.badge-success   { @apply badge bg-success-light text-success; }
.badge-risk      { @apply badge bg-risk-light text-risk; }
.badge-neutral   { @apply badge border border-line-strong bg-surface text-text-secondary; }
.badge-soon      { @apply badge bg-primary-light text-text-secondary; }
.badge-note      { @apply badge bg-accent-light text-primary; }

.progress-bar  { @apply h-2 overflow-hidden rounded-full bg-border; }
.progress-fill { @apply h-full rounded-full bg-primary transition-all duration-normal; }
.progress-fill-complete { @apply bg-success; }

.link { @apply text-primary underline underline-offset-2 hover:text-text-primary; }
.on-dark .link { @apply text-white hover:text-accent; }

*:focus-visible { outline: none; box-shadow: 0 0 0 3px #253745; }       /* light surfaces */
.on-dark *:focus-visible { box-shadow: 0 0 0 3px #F29A2E; }              /* dark bands */
```
Wrap dark bands (navbar, hero, final CTA, footer, drawer) in an element with class `on-dark`.

---

## 8. Responsive behaviour

| Width | Behaviour |
|---|---|
| < 640 | Single column. Drawer navigation. Sticky bottom bars on Task overview, Questions and Checklist. Category chips scroll horizontally. Sources table becomes stacked cards. Hero sample card hidden. |
| 640 to 1023 | 2-column service grid. Navbar still uses drawer. Checklist single column with the bottom bar. |
| ≥ 1024 | Full navbar. 3-column service grid. Checklist two columns with sticky sidebar. Hero shows sample card. |

Reserve bottom padding on pages with a fixed bottom bar (`pb-24`) so content is not hidden. Test at 360px, 768px and 1280px.

---

## 9. Data and logic changes required

1. **Readiness bug (must fix).** The current doc says readiness is 100% if answers exist. Change to: `readiness = round(ticked / total * 100)` where `total` = number of visible documents (after `showIf` filtering) and `ticked` = ticked ids from `checklistStorage` for this task and answer set. If `total` is 0, show 0 and a "No documents for these answers" message (no divide-by-zero). Update `npm run test:logic` and `test-checklist-storage` accordingly.
2. **Persist ticks** per task and per answer set (already specified in the blueprint); handle blocked storage.
3. **Add fields in `tasks.json` and `taskCatalog.js`** (only where missing; do not guess values):
   - `category` (one of the five categories in 6.2)
   - `summary` (one plain sentence about the task)
   - `popular` (boolean, for Home)
   - `unverified` (array of strings; empty array if everything is verified)
   - optional `why` on questions (one line explaining why it is asked)
4. **Routes** as in section 4; update all internal links and tests.
5. **Search/filter state in the URL** on `/services`.
6. **Remove invented claims:** replace "Always current", "Never get sent back" and any statistic without a source with "Last verified <date>" wording.

---

## 10. Accessibility rules (target WCAG AA, AAA for body text where this palette allows)

- Contrast: use only the pairs in section 2.1. Do not put `text-secondary` on `border` colour, `muted` on anything as text, or saffron as text/border on light backgrounds.
- State is never colour-only: ticks, check icons, alert icons and text labels accompany every status colour.
- Focus: visible on every interactive element; dark-band variant uses saffron. Do not remove outlines.
- Touch targets: 44px minimum, including the checkbox hit area and drawer links.
- Landmarks: one `<header>`, `<nav aria-label>` for main and footer navs, one `<main id="main-content">`, `<footer>`.
- Move focus to the page `h1` on route change and to the question heading on each question.
- Accordions use `<button aria-expanded aria-controls>`; drawer traps focus and restores it on close.
- Reduced motion: no ring or drawer animation.
- Hindi: `lang="hi"` on Hindi spans (or set `<html lang>` when the toggle is Hindi).
- Images: none required; any decorative SVG is `aria-hidden`.

---

## 11. Print stylesheet (checklist page)

- Hide navbar, footer, summary panel, buttons, sub-navigation, mobile bar.
- White background, black text, no shadows. Show state with symbols (`[x]` / `[ ]` boxes), not colour.
- Include: task name, answer chips, document list with "why", top 3 rejection risks with fixes, official link as visible text, last verified date, disclaimer.
- Longest checklist must fit one A4 page (reduce font to 11pt and spacing; allow a second page only if it cannot fit).

---

## 12. Implementation order and acceptance criteria

If time is short, do phases in this order and stop when time runs out. Phases 0 to 3 and 5 are the minimum.

| Phase | Work | Done when |
|---|---|---|
| 0 | Tokens, Tailwind config, `index.css` components, find-and-fix list (2.5) | App builds; no old blue anywhere; contrast pairs follow section 2 |
| 1 | Layout, Navbar (desktop + drawer), Footer, Breadcrumbs, PageHeader, language toggle shell | All routes render inside the new layout; keyboard can open and close the drawer |
| 2 | Checklist page redesign + readiness fix (sections 6.5, 9.1) | Ticks persist; ring shows correct percentage; sidebar sticky on desktop; mobile bar visible |
| 3 | Questions page + Task overview + route change (6.3, 6.4, section 4) | Every answer path reaches the right checklist; share links still open |
| 4 | Services page with search, chips, toggle, URL state (6.2) | Filters work, empty state shows, unavailable tasks readable |
| 5 | Home page (6.1) with SampleChecklist | Home is short; one saffron button; works at 360px |
| 6 | Sources page and `unverified` data (6.7, 9.3) | Table shows real dates; no task marked Verified with open items |
| 7 | How it works, About, Privacy, 404 (6.6 to 6.10) | Old About content has been moved, no duplicates |
| 8 | Print stylesheet, final accessibility pass, Hindi strings for new UI | Section 13 checklist passes |

After each phase, give: files changed, how to run, test checklist with expected results, commit message, open risks.

---

## 13. Final QA checklist

- [ ] No hex values in components; no `slate-*`, `warning*`, `text-accent`, `opacity-60` left
- [ ] Only one saffron button per screen
- [ ] Dark bands are only navbar, hero, final CTA, footer
- [ ] Readiness equals ticked ÷ total; 100% shows "Ready to go"
- [ ] Share link opens the same checklist in a private window
- [ ] Every claim has a source link or says "Check the official site"
- [ ] Sources page shows real `lastVerified` dates
- [ ] Keyboard-only run-through of Home to Checklist works; focus always visible
- [ ] 360px, 768px, 1280px screenshots reviewed
- [ ] Hindi toggle works on every page without clipped text
- [ ] Print preview fits one A4 page for the longest checklist
- [ ] `npm run build`, `lint`, `test:logic`, `test:smoke` pass
- [ ] Live deploy opens every route directly (no 404 on refresh)
- [ ] No console errors

---

## 14. Do not

- Do not add dark mode, new libraries, emoji icons or decorative gradients.
- Do not use saffron for links, text or thin borders on light backgrounds.
- Do not fade or strike through ticked documents.
- Do not add motion beyond what section 2.4 allows.
- Do not add features outside this spec (photo checker, OCR, calendar) without approval; those are a separate phase after the data is verified.
- Do not claim accuracy beyond what the Sources page shows.
