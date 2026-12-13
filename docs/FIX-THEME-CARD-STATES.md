# Theme Correction + Remaining Redesign Plan (single source of truth)

> **Status:** this file supersedes Section 2 (Design system) and Section 5 (Remaining work) of
> `docs/HANDOFF-UIUX-REDESIGN.md`. **Fix pass 0 is implemented** (light-first tokens, shell, Home,
> Services, Task overview, Questions, About/How it works/Sources/Privacy/404). **Parts 3A and 3B
> are implemented and verified**: checklist shell, readiness ring/summary/mobile bar, document
> cards, rejection/office/help/trust cards and the one-page print sheet. **Part 4 is implemented
> and verified**: editorial pages, sources table, bilingual chrome/key labels and final QA.
> Do not commit, push or deploy.
>
> **Rules:** work in parts, stop for approval after each part, never commit/push/deploy, free
> no-copyright images only, GSD discipline, verify every edit with `npm run build` + `npm run lint`.

---

## 0. Confirmation of the problem

**Yes — the diagnosis is correct.** Our current build uses one dark tone for everything, so cards
never change appearance when hovered or selected. The reference works because it is a **light page
with white cards**, and deep cyan is a **state colour** used for hover/selected cards, the featured
proof card, the CTA band and the footer.

We collapsed a two-tone system into a single tone.

### Evidence from the supplied screenshots

| Screenshot | What it shows | What we built |
|---|---|---|
| `image.png` (hero) | Light warm-grey page, near-white nav, ink headline, dark only in the CTA pill | Dark page, dark hero, dark navbar |
| `image-2.png` (services) | Light page, **white cards**, one **dark proof card** (“4.9 / Trusted by 180+”) | All cards are translucent dark glass |
| `image-3.png` (services hover) | One card (“Forecasting & Modeling”) is **dark ink with lime icon** while siblings stay white — this is the hover/link state | Hover only lightens the glass slightly; no inversion |
| `image-4.png` (our build) | Everything is `#0D272C`-ish; headings/cards blend; no state change | Confirms the flat, one-colour result |

### Root cause

1. `DESIGN.md` was measured from a dark rendering of the reference, but the live look the user wants
   is the **light composition** in the screenshots.
2. Part 1 mapped `background`, `surface`, `card` and even the navbar to dark tokens.
3. Because `.card` is `bg-white/10` on `bg-ink`, a “white card → dark card” state has nothing to
   invert to; hover/focus only nudges opacity.
4. Result: no card affordance, no contrast rhythm, and the lime accent loses its job because
   everything is already dark.

**Fix in one sentence:** make the page light and cards white by default, then invert a card to deep
cyan (with white text, lime icon and lime arrow) on hover, focus, press and selection.

---

## 1. Corrected colour system (light-first)

Exact hexes sampled from the reference family; adjust only if a pixel check disagrees.

### 1.1 Surfaces and text

| Role | Token | Value | Notes |
|---|---|---|---|
| Page background | `page` | `#E7EAE7` | warm grey-green, the reference base |
| Card / input surface | `surface` | `#FFFFFF` | default card background |
| Recessed surface | `surface-muted` | `#F1F3F1` | icon chips, disabled cards, table headers |
| Dark state / brand surface | `ink` | `#0D272C` | hovered/selected cards, proof card, CTA band |
| Darkest surface | `ink-deep` | `#001C21` | footer, pressed state, focus offset on dark |
| Accent | `lime` | `#CEF79E` | fills and icons on **dark** surfaces only |
| Accent hover | `lime-dim` | `#BCE88B` | rare; dark surfaces only |
| Paper text on dark | `on-ink` | `#F7F7F5` | headings on ink |
| Secondary on dark | `on-ink-muted` | `#C9D2D0` | body on ink |
| Primary text on light | `ink` (`text-ink`) | `#0D272C` | headings and body on page/surface |
| Secondary text on light | `secondary` (`text-secondary`) | `#5A6868` | body/secondary on light |
| Disabled / meta on light | `muted` (`text-muted`) | `#8A9694` | metadata only, never body |
| Hairline border | `hairline` | `#D7DBD8` | card borders, dividers |
| Strong border | `hairline-strong` | `#B9C1BC` | hover border, input border |

### 1.2 Functional status (derived; not part of the accent budget)

| Role | Token | Value | Use |
|---|---|---|---|
| Success text on light | `success` | `#1E7A4C` | “Verified”, 100% ready label |
| Success tint | `success-tint` | `#E3F2EA` | success badges, checked card wash (optional) |
| Risk text on light | `risk` | `#B3261E` | rejection / missing-document text |
| Risk tint | `risk-tint` | `#FBE9E7` | risk badges, callout fills |
| Warning text | `warn` | `#8A5A12` | “needs a check” |
| Warning tint | `warn-tint` | `#FDF1DF` | warning fills |

**Lime is never text on white** (≈1.4:1). It is:
- a fill behind `ink` text (dark buttons/cards),
- an icon on `ink`,
- a 2px underline/indicator on `ink`,
- a ring on `ink` surfaces.

On light surfaces, the equivalent accent role is played by **ink** (dark button/underline/icon).

### 1.3 Contrast pairs that are allowed

| Foreground | Background | Approx. ratio | Use |
|---|---|---|---|
| `ink` `#0D272C` | `surface` `#FFFFFF` | ~14:1 | body, headings |
| `text-secondary` `#5A6868` | `surface` | ~6.4:1 | secondary body |
| `on-ink` `#F7F7F5` | `ink` | ~14:1 | headings on dark cards |
| `on-ink-muted` `#C9D2D0` | `ink` | ~9:1 | body on dark cards |
| `lime` | `ink` | ~13:1 | icon, arrow, small label |
| `ink` | `lime` | ~13:1 | text inside lime buttons |
| `success` | `success-tint` | ~4.6:1 | verified badge |
| `risk` | `risk-tint` | ~5.6:1 | risk badge |

Forbidden: `lime` text on white, `text-muted` as paragraph text, `text-secondary` on `border`.

---

## 2. Card state system (the core fix)

Applies to **clickable/selectable** cards only: service cards, category chips, question options,
result rows. Informational cards (benefits, office info, summary) stay white and do **not** invert.

| State | Background | Heading | Body | Icon chip | Icon / arrow | Border | Extra |
|---|---|---|---|---|---|---|---|
| **Default** | `surface` | `ink` | `secondary` | `surface-muted` | `ink` | 1px `hairline` | `shadow-sm` |
| **Hover** | `ink` | `on-ink` | `on-ink-muted` | `lime` | `ink` | `ink` | `shadow-lift`, arrow nudges 2–4px |
| **Focus-visible** | `ink` (same as hover) | `on-ink` | `on-ink-muted` | `lime` | `ink` | `ink` | 3px `lime` ring + 2px `page` offset |
| **Selected / active** (persisted) | `ink` | `on-ink` | `on-ink-muted` | `lime` | `ink` | `ink` | Lime check badge + text label so state is not colour-only |
| **Pressed** | `ink-deep` | `on-ink` | `on-ink-muted` | `lime` | `ink` | `ink-deep` | no layout shift |
| **Disabled / coming soon** | `surface-muted` | `text-secondary` | `text-secondary` | `surface` | `text-muted` | dashed `border` | no inversion, `cursor-not-allowed`, `aria-disabled` |
| **Featured / proof** (always dark) | `ink` | `on-ink` | `on-ink-muted` | `lime` | `ink` | `ink` | dark by intent, not by hover |

**Transition:** background, border, colour and shadow all `300ms` with
`cubic-bezier(0.12,0.23,0,0.99)`. No long transitions. Disable all motion under
`prefers-reduced-motion`.

**Two-tone rhythm rule:** on any screen, dark areas should be **states, bands and the featured card**
— not the default. Keep dark coverage well under one third of the viewport.

### 2.1 Anatomy that must swap together

When a card inverts, all of these must change in the same frame:
1. background white → ink,
2. heading ink → on-ink,
3. body secondary → on-ink-muted,
4. icon chip muted → lime, icon ink,
5. arrow / chevron ink → lime (and nudges),
6. border hairline → ink,
7. badges: verified keeps success tint; coming-soon is not used on interactive cards.

If only the background changes, the card will look broken — this was the Part 1 failure.

---

## 3. Component-by-component mapping

### 3.1 Global shell

| Component | Correction |
|---|---|
| `body` | `bg-page`, `text-ink`; headings ink, not white |
| Navbar | **Light**, translucent `paper`/`surface` with blur, ink logo + links, active = ink text + 2px lime underline (or ink pill). No dark navbar |
| Navbar CTA (if any) | ink pill, white label, lime circular arrow — not a lime fill on light |
| Mobile drawer | Light panel (`surface`), ink links, active row = `ink` pill or 4px lime bar; overlay `ink/40` |
| Footer | Stays `ink-deep`: white headings, `on-ink-muted` links, muted legal row |
| Skip link | Lime fill + ink text (allowed: lime is a fill on light only for this transient control) |

### 3.2 Buttons

| Variant | Fill | Label | Hover | Use |
|---|---|---|---|---|
| Primary on light | `ink` | white + lime arrow circle | `ink-deep` | the one next-step action |
| Primary on dark | `lime` | `ink` | white fill | CTAs inside dark bands/cards |
| Secondary on light | `surface` | `ink`, 1px `border-strong` | `surface-muted` | Back, Print, Change answers |
| Ghost | transparent | `ink` | `surface-muted` | low emphasis |
| On dark | transparent, 1px `on-ink/30` | `on-ink` | `ink-high` | secondary CTA in dark band |

No lime-filled primary on a white page. No ink-filled primary inside a dark card unless it sits on lime.

### 3.3 Home

| Section | Correction |
|---|---|
| Hero | Light page. Ink display headline, secondary body, white search field with `border-strong`, chips = white pills with ink border, primary = ink pill. Remove the dark hero band |
| Sample checklist | Make it the **dark** element: `ink` panel, `on-ink` text, lime ring/checks, risk callout on darkened risk tint. This is the reference's “dark proof card” role |
| Popular services | White cards that invert to ink on hover/focus |
| How it works | White steps cards on page; number circle = ink fill with white numeral (or lime fill with ink numeral on dark) |
| What you get | White informational cards, no inversion |
| Final CTA | `ink` band with lime primary button (dark surface = lime allowed) |

### 3.4 Services

- Page/header light; search field white; category chips white → **ink when active**; available toggle ink when on.
- `TaskCard` uses the full inversion table above.
- Coming-soon cards: `surface-muted`, dashed border, no hover inversion.
- EmptyState: white card, ink icon tile.

### 3.5 Task overview

- Header band `surface` (white) with breadcrumb; verified badge success tint.
- Main cards white; sticky key-facts card white with ink primary CTA.
- Mobile bottom bar: `surface` + blur, ink CTA.
- No dark inversion here (not selectable).

### 3.6 Questions

- Page light; progress bar track `border`, fill `ink` (success only at 100%).
- Question card white.
- Options: white default → **ink on hover/focus**, and **ink when selected** with lime check circle (icon ink). This is the strongest place to show the state system.
- Sticky action bar: `surface` + blur; Back white secondary, Next ink primary.
- Keep `aria-checked`, arrow-key navigation, Enter/Space.

### 3.7 Checklist

- Page light; header band white.
- Documents: white cards. **Checked state is not an inversion** — keep white, add 4px `success` left border, lime check tile with ink tick, and no fading/strike-through.
- Document hover: border darkens to `border-strong`; details accordion stays white.
- Sidebar summary: white card, readiness ring on white (track `border`, stroke `ink`, 100% stroke `success`), ink Share button, white Print, ghost Start over.
- Rejection cards: white + 4px `risk` left border; “How to fix” block on `risk-tint` or `surface-muted`.
- Office/help/trust: white cards.
- Mobile summary bar: `surface` + blur.
- Do **not** invert document cards on hover; state must remain readable and stable while ticking.

### 3.8 The rest

- How it works: light timeline, ink numbers, white FAQ.
- Sources: white table, `surface-muted` header, zebra `page`; stacked white cards on mobile.
- About/Privacy/404: light page, white cards, ink CTA.

---

## 4. Files that must be revisited for the theme fix

| File | Change |
|---|---|
| `tailwind.config.js` | Replace the all-dark palette with `page/surface/surface-muted/ink/ink-deep/ink-high/lime/secondary/muted/hairline/hairline-strong/on-ink/on-ink-muted` + status tokens. Keep radius/shadow/motion tokens |
| `src/index.css` | Light base; `.card` white; add `.card-state` (hover/focus/selected inversion), `.btn-*` light variants, `.input` white with ink text, light focus ring, `.on-dark` scope for lime focus |
| `Navbar.jsx` | Light translucent bar |
| `MobileDrawer.jsx` | Light panel |
| `Footer.jsx` | Keep dark; adjust link colours to `on-ink-muted` |
| `Home.jsx` | Remove dark hero; white cards; dark sample card; ink CTA; dark final band |
| `SampleChecklist.jsx` | Invert to ink panel with lime accents |
| `TaskCard.jsx` | Full state inversion |
| `Services.jsx` | Light toolbar, white cards, ink active chips |
| `TaskOverview.jsx` | Light header/cards; ink CTA |
| `About.jsx`, `HowItWorks.jsx`, `Sources.jsx`, `Privacy.jsx`, `NotFound.jsx` | Light page + white cards |
| `Checklist.jsx` + child components | Light redesign (Part 3) |
| `Questions.jsx` | Light redesign (Part 2) |
| `index.html` | `theme-color` → `#E7EAE7`; keep fonts |
| `public/favicon.svg` | Ink/lime mark |

Part 1 classes to search and replace: `bg-ink` as a page base, `text-white` on headings over light,
`bg-white/10`, `border-white/10`, `text-silver`, `text-muted` as body. Use the token migration list
above; do not leave `white/10` glass cards anywhere.

---

## 5. Remaining work — Part 2

### 5.1 Services (`src/pages/Services.jsx`)

- Read filters from the URL: `?q=&category=&available=1` with `useSearchParams`.
- `CategoryChips.jsx`: Identity, Travel and transport, Money and banking, Certificates, Education.
  Show only categories that exist in data. Default chip = white with `border-strong`; active = `ink`
  fill, `on-ink` label, lime check/dot; hover = `ink` fill.
- “Available now” toggle: 44px target, ink track when on.
- Result count in `text-secondary`; cards 1/2/3 columns.
- `EmptyState.jsx`: white card, ink icon tile, “No service matches ‘…’”, Clear filters (secondary).
- Add `category` values to `tasks.json` only where verifiable.

### 5.2 Task overview (`src/pages/TaskOverview.jsx`)

- Finish per spec §6.3: “Before you start”, “What is not covered”, first 2 rejection titles.
- Key facts: where to apply, fee, processing time, official link. `fee` and `processingTime` are
  **objects** — render `.summary` (existing `factText()` helper).
- Desktop sticky right card; mobile key facts first + fixed bottom bar with ink primary.
- Unavailable task → notice + link to `/services`.
- Add `pb-24` on mobile when the bar is present.

### 5.3 Questions (`src/pages/Questions.jsx`)

- Breadcrumb Home > Services > {task} > Questions.
- Header: “Question N of M” + task badge; progress bar track `border`, fill `ink` (200 ms).
- Question card white; H1 focus target; Hindi question; optional `question.why`.
- Options as radiogroup: 64px min height, 2px `border`, hover = ink fill, selected = ink fill + lime
  check circle; arrow-key navigation, Enter/Space, `aria-checked`.
- Sticky bottom bar: Back (white secondary), Next / “Get my checklist” (ink primary).
- Keep answers on Back; last answer → `buildChecklistPath`.
- Focus heading on change.

### 5.4 Shared components

- `CategoryChips.jsx`, `EmptyState.jsx`, `Callout.jsx` (info/official/success/risk), `Accordion.jsx`.

**Done when:** filters survive refresh, empty state works, options keyboard-operable, every answer
path reaches the right checklist, share links still open.

---

## 6. Remaining work — Part 3 (Checklist)

### 6.1 Layout

- Header band white: H1 “Your checklist for {task}”, Hindi name, answer chips + Change answers,
  checked-date badge (“Needs a check” whenever `unverified` is non-empty).
- Sub-nav: Documents | Rejection risks | Office and fees | Sources (sticky under navbar on mobile).
- Desktop grid 2/3 + 1/3, sidebar `sticky top-24`; mobile single column + `pb-24`.

### 6.2 New components

- `ReadinessRing.jsx`: SVG 120px (96 in bar), track `border`, stroke `ink`, 100% stroke `success`,
  `stroke-dashoffset` 600 ms; centre “<n>%” + “<ticked> of <total> ready”; reduced motion = instant.
- `SummaryPanel.jsx`: ring + office facts + Share (ink primary), Print (white secondary), Start over
  (ghost), verified date.
- `MobileSummaryBar.jsx`: mini ring, “3 of 7 ready”, Share.
- `Callout.jsx` + `Accordion.jsx` if not already built.

### 6.3 DocumentItem

- 44px hit area; 28px box, checked = `success` fill + white tick (or lime fill + ink tick on tint).
- Name (display 600) + Hindi + why line + Required / If applicable badge.
- Checked: white card + 4px `success` left border; **no fade, no strike-through**.
- Accordion: Accepted alternatives (success checks), “If you don’t have it” callout, source link;
  fallback “Check the official site”.
- Hover: `border-strong` only. No inversion.
- Keep storage logic untouched.

### 6.4 Other cards — ✅ DONE in 3B

- `RejectionTips`: white + 4px `risk` border, alert icon, numbered title, “How to fix” block on
  `risk-tint`, source link.
- `OfficeInfo`: four white cards (`Where to apply`, `Fee`, `Processing time`, `Official website`),
  ink icons, `factText` for object fields, fee table accordion, official link.
- `HelpPanel`: light section, channel cards with `Call` / `Official page`, `Accordion` FAQ list.
- `TrustPanel`: one white evidence card — verified date, sources accordion, `unverified` gaps,
  guidance/official-site callout, official link.
- Summary sidebar: compact `Fee` / `Processing time` facts (3-line clamp, full text in `title` and
  in Office info), “Details →” anchor, and honest checked-date wording when gaps exist.
- Header/Task overview badges now read **“Needs a check”** when `unverified` is non-empty; they
  only read “Verified” when there are no gaps.
- Disclaimer callout: “This is a guidance tool. Always confirm with the official website.”

### 6.5 Logic

- Verify readiness = ticked ÷ visible total; 0 total → 0 + message; 100% → success callout.
- Update `scripts/test-logic` / `test-checklist-storage` only if behaviour is genuinely wrong.

### 6.6 Print — ✅ DONE in 3B

- Hide nav/footer/sidebar/buttons/sub-nav/mobile bar; white background, black text, printed
  checkbox with a white tick when ticked and an empty box when not.
- Include task, answers, documents + why, top three rejection risks + fix, office facts, official
  link, verified date, disclaimer. Also says when some details still need an official check.
- Verified one A4 page: passport sheet 725px tall, voter-id 776px (A4 content area ≈1032px).
  `.print-checklist` is `hidden print:block`; print CSS is paper-white with ink/grey text only
  (no dark surfaces).

**Done when:** ticks persist, ring correct, sidebar sticky when it fits, mobile bar visible,
keyboard + print pass. ✅ All checked.

---

## 7. Part 4 — ✅ Complete

- **How it works:** six-step numbered timeline, “What this tool does not do” callout, five FAQs in
  an `Accordion`, latest-check badge, one ink CTA.
- **Sources:** desktop table + stacked cards below `lg`; status is “Needs a check” whenever
  `unverified` is non-empty; per-task gap list and GitHub correction link.
- **About:** mission, at-a-glance facts, four value cards, Rack It Up 2026 block, stack chips,
  GitHub link, CTA.
- **Privacy:** summary callout + what we store / share links / disclaimer, with plain local-storage
  wording.
- **404:** translated heading/body, primary and secondary actions, visible focus.
- **Hindi:** `src/language.js` dictionary + `LanguageProvider`; chrome, actions, badges, static
  page headings and editorial copy switch at runtime. Long-form data copy falls back to English.
  Verified at 360 and 1280 with no horizontal overflow; toggle persists and both instances share
  state.
- **Imagery:** intentionally not added. Text-led editorial pages keep the repo dependency-free;
  if added later, use `public/images/` with `alt`, dimensions, lazy loading and attribution.
- **Favicon:** ink/lime mark already in place.
- **Tests:** all five scripts pass unchanged; smoke covers every static route.
- **Final QA:** build, lint (clean) and tests pass; 360/1280 screenshots reviewed; no console
  errors; no old palette classes; no hard-coded hex outside print CSS.

---

## 8. Data, routes and logic rules

- Routes: `/`, `/services`, `/task/:id`, `/task/:id/questions`, `/task/:id/checklist`,
  `/how-it-works`, `/sources`, `/about`, `/privacy`, 404.
- `/task/:id` is now **overview**; questions moved to `/task/:id/questions`. Update tests.
- `buildChecklistPath()` keeps `/task/:id/checklist` — share links must keep working.
- `tasks.json` lacks `category`, `summary`, `popular`, `question.why`; add only verified values.
- `fee` and `processingTime` are objects `{ summary, rows?, note, source }`.
- Available tasks: passport, driving-licence, pan, aadhaar-update, voter-id.
- `lastVerified`: passport `2026-12-11`; others `2026-12-12`.
- Never invent fees, timelines, rules or statistics. Missing → “Check the official site”.

---

## 9. Acceptance criteria for the fix

- [ ] Page background is light (`page`), not ink.
- [ ] Default cards are white with ink text.
- [ ] Clickable cards invert to ink on hover, focus-visible and selected.
- [ ] Heading, body, icon chip, icon, arrow and border all swap together.
- [ ] Selected state also shows an icon/label (not colour alone).
- [ ] Coming-soon cards are muted and never invert.
- [ ] Document cards do **not** invert when ticked; checked = success left border.
- [ ] Navbar is light; footer and final CTA band are dark.
- [ ] Dark areas are states/bands/featured card only — under one third of a screen.
- [ ] Lime is never text on white; ink is the light-surface accent.
- [ ] All allowed contrast pairs from §1.3 are used; no `text-muted` paragraphs.
- [ ] Transitions are 300 ms with `ease-gsd`; reduced motion disables them.
- [ ] No `white/10` glass cards or `bg-ink` page base remain.
- [ ] `npm run build` and `npm run lint` pass; no console errors.

---

## 10. Execution order (stop for approval after each part)

1. **Fix pass 0 — theme correction — ✅ DONE**
   Tokens + `index.css` + navbar/footer + Home + TaskCard + SampleChecklist + light-first pages.
   Verified Home, Services, overview, questions and the remaining light pages at 360 / 768 / 1280.
2. **Part 2** — Services filters, Task overview, Questions, shared components — ✅ DONE (re-themed).
3. **Part 3A** — Checklist shell, ring, summary panel, document cards — ✅ DONE.
4. **Part 3B** — RejectionTips, OfficeInfo, HelpPanel, TrustPanel, print + final checklist QA — ✅ DONE.
5. **Part 4** — How it works, Sources, About, Privacy, 404, bilingual UI, tests, final QA — ✅ DONE.

After each part: list files changed, run build + lint, show a test checklist, state open risks,
and wait for approval. Do not commit, push or deploy. If the session drops below ~15% tokens,
stop mid-part and update `docs/HANDOFF-UIUX-REDESIGN.md` with done / remaining / next steps.

---

## 11. Gotchas

1. Tailwind config changes require a **dev-server restart**; otherwise `bg-*` classes 500 and the
   page blanks.
2. No old palette classes remain in `src/**/*.jsx`: `rg "(text|bg|border|divide|ring)-(primary|slate|amber|warning)" src` returns nothing.
   Only `text-white` on the `success` tick fill is intentional.
3. **Badges must match the data.** Every task has a non-empty `unverified[]`, so the checklist
   header and task overview must say “Needs a check”, not “Verified”. Sources already did this.
4. **Sticky summary is height-gated.** `.checklist-aside` sticks only at ≥1024px wide and ≥920px
   tall (`top: 6rem`). On shorter screens it scrolls with the page, because a sticky card taller
   than the viewport would hide Share / Start over.
5. **Checklist anchors:** `:target` uses `6rem` desktop and `8rem` below 640px, where the section
   sub-nav is sticky under the 64px navbar.
6. **Print is one A4 page** for the available tasks. `PrintChecklist` only renders in print; the
   page shell is `print:hidden` and the footer/mobile bar are hidden too. Re-check the PDF page
   count after adding print content.
7. `text-muted` is not body text — use `text-secondary`.
8. `Home` intentionally has a dark final CTA band; do not add a third lime button.
9. Print must remain paper-white; never let the dark state reach print.
10. The `MobileDrawer` `id` prop is unused (hardcoded `id="mobile-menu"`); harmless.
11. Two decorative lime rings/glows on light must be reduced — they only worked on dark.
