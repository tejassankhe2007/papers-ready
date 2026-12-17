# Motion & Animation Playbook — Papers Ready

> **Status:** specification only. No animation code has been applied to the project yet.
> This document replaces any earlier animation notes. Read it together with
> `docs/FIX-THEME-CARD-STATES.md` (colour + card states) — motion must reinforce those states,
> never replace them.
>
> **Source of truth for motion:** `appsketch.ai/builds/5d1fce6f-…` (`styles.css` + the live CSS chunk,
> downloaded and read directly, not guessed). Every keyframe and easing below is copied from there.
>
> **Rules:** work in parts, stop for approval after each part, never commit/push/deploy,
> GSD discipline, verify every edit with `npm run build` + `npm run lint`.

---

## 0. The one-paragraph brief

The reference site is calm: content **rises into place once**, cards **invert colour** on hover, one
lime **ticker** drifts, one **floating badge** breathes, and the footer carries a giant scrolling
wordmark. Nothing jumps, nothing loops in the middle of reading, nothing hijacks the scroll. We copy
that behaviour — same easing family, same distances, same order — but compressed into our
accessibility budget (UI motion ≤ 600 ms) and driven by `IntersectionObserver`, not mount timers.

---

## 1. The source motion system (measured, exact)

### 1.1 The eight keyframes

Copied verbatim from the reference CSS:

| Name | Definition | Reference use |
|---|---|---|
| `pcRise` | `0% { transform: translateY(105%) } 100% { transform: none }` | Hero H1 lines, each inside an `overflow:hidden` mask |
| `pcUp` | `0% { opacity:0; transform: translateY(32px) } 100% { opacity:1; transform:none }` | Hero intro, CTA rows, section blocks |
| `pcZoom` | `0% { transform: scale(1.2) } 100% { transform: scale(1) }` | Hero background image |
| `pcBar` | `0% { width:0 } 100% { width:100% }` | Hero card progress bars, pricing bar |
| `pcDrop` | `0% { top:-50% } 100% { top:100% }` | Scroll-down indicator, infinite |
| `pcMarquee` | `100% { transform: translate(-50%) }` | Lime ticker (42s) and footer wordmark (36s) |
| `pcFloat` | `0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) }` | “Rated 4.9” badge, 4.5s infinite |
| `pcPop` | `0% { opacity:0; transform: translateY(16px) scale(.98) } 100% { opacity:1; transform:none }` | Modal sheet, small UI pop-ins |

### 1.2 The reference easing + durations

```
--pc-ease:  cubic-bezier(.12,.23,0,.99)   /* our ease-gsd */
--pc-ease2: cubic-bezier(.44,0,.11,1)     /* softer, for zoom/drop */
```

| Pattern | Reference value |
|---|---|
| Masked line rise | `pcRise 1.3s ease-gsd both`, delay via `--d` |
| Fade-up block | `pcUp 1.2s ease-gsd both`, delay via `--d` |
| Hero image zoom | `pcZoom 1.8s ease2 both` |
| Ticker | `pcMarquee 42s linear infinite` |
| Footer wordmark | `pcMarquee 36s linear infinite` |
| Float | `pcFloat 4.5s ease-in-out infinite` |
| Scroll indicator | `pcDrop 1.9s ease2 infinite` |
| Pop | `pcPop .4s ease-gsd` |
| Card inversion (service card) | `background .5s, color .5s ease-gsd` |
| Icon tilt on card hover | `transform .6s ease-gsd` → `rotate(-12deg)` |
| Image zoom on hover | `transform 1.1–1.4s ease-gsd` → `scale(1.05–1.06)` |
| Arrow nudge | `transform .4s ease-gsd` → `translate(3px,-3px)` |
| Button icon rotate | `transform .45s ease-gsd` → `rotate(45deg)` |
| Header shrink | `height .4s ease-gsd` (84px → 72px) |
| Header backdrop | `opacity .4s`, `transform .5s ease-gsd` |
| Nav active dot | `width/transform .35s ease-gsd` (0 → 6px, scale 0 → 1) |
| Nav hover | `background .3s` |
| Burger → X | `transform .4s, top .4s ease-gsd` |
| Drawer open | `opacity .4s` + links `opacity .5s / transform .6s`, 18px rise |
| FAQ disclosure | icon `background .4s / transform .5s`, panel `grid-template-rows .55s` |
| Carousel slide | `opacity .7s`, `transform .9s` (14–18px rise) |
| Scroll reveal (`[data-rv]`) | `opacity 1s`, `transform 1.2s`, once, `--d` stagger |
| Scroll reveal (scale variant) | `scale(0.94)` → 1 |
| Word highlight | `color .35s` per word, driven by scroll |

### 1.3 Reference choreography (what happens, in order)

1. **Page load:** hero image zooms down from 1.2 while the eyebrow rises, then H1 lines rise one by
   one (~110 ms apart), then paragraph, then CTAs, then the rating card. Total ≈ 1.6 s.
2. **On scroll:** each section's children fade/rise 36 px with 60–120 ms stagger; images use scale
   0.94 → 1; nothing replays on scroll back.
3. **Hover:** cards swap to ink, icon chip turns lime and tilts −12°, photos zoom ~5 %, “→” arrows
   nudge up-right, button circles rotate 45°.
4. **Ambient:** one lime ticker and one giant footer wordmark drift continuously; one badge floats.
5. **Reduced motion:** all transitions/animations collapse to ~0 ms, marquees stop, reveals are
   visible immediately.

---

## 2. Our motion system

### 2.1 Tokens (add to `tailwind.config.js`)

Keep the existing `ease-gsd`. Add the second curve and our duration scale:

```
transitionTimingFunction: {
  gsd:  'cubic-bezier(0.12, 0.23, 0, 0.99)',   // existing — default for everything
  soft: 'cubic-bezier(0.44, 0, 0.11, 1)',       // image zoom, scroll indicator only
},
transitionDuration: {
  fast:  '200ms',   // hover tint, link colour, press
  base:  '300ms',   // chips, toggles, nav, badges
  card:  '400ms',   // card inversion, icon tilt, accordion
  panel: '500ms',   // drawer, accordion height, ring
  enter: '600ms',   // reveal up / line rise
  media: '1200ms',  // hero image zoom (one-time, ambient-class)
},
```

### 2.2 Keyframes to add

| Ours | Same as | Values (ours) |
|---|---|---|
| `rise` | `pcRise` | `translateY(105%) → none` |
| `up` | `pcUp` | `opacity 0, translateY(32px) → 1, none` |
| `zoom` | `pcZoom` | `scale(1.2) → 1` |
| `bar` | `pcBar` | `width 0 → 100%` |
| `drop` | `pcDrop` | `top -50% → 100%` |
| `marquee` | `pcMarquee` | `translateX(0) → -50%` (exists) |
| `float` | `pcFloat` | `translateY(0 → -8px → 0)` |
| `pop` | `pcPop` | `opacity 0, translateY(16px) scale(.98) → 1, none` |

Also add: `check-pop` (`scale(.6) → 1.08 → 1`), `ring-glow` (one-shot outer glow at 100 % ready).

### 2.3 The motion budget (non-negotiable)

| Category | Max | Applies to |
|---|---|---|
| Micro-interaction | **200 ms** | link colour, hover tint, press, focus ring |
| State change | **300 ms** | chips, toggle, nav dot, progress fill, badges |
| Card / panel | **400 ms** | card inversion, icon tilt, accordion, image zoom |
| Entrance (once) | **600 ms** | line rise, reveal up, pop, drawer |
| Ambient loop | **exempt** | ticker, wordmark, float, scroll indicator |
| Media entrance | **1200 ms** | hero image zoom only (one time) |

**Hard rules**

- Animate **transform, opacity, colour, background, border-color, box-shadow, stroke-dashoffset,
  grid-template-rows** only. Never animate `width`, `height`, `top` except the two ambient exceptions
  (`pcBar` fill and `pcDrop` indicator) which stay inside fixed-size containers.
- Every entrance runs **once per page**, not on scroll-back.
- No scroll-jacking, no parallax on text, no autoplaying carousel without pause + reduced-motion stop.
- Total stagger for any list is capped at **420 ms** (e.g. 6 items × 60 ms; beyond 6, share a delay).
- Delays are allowed to exceed 600 ms (a delay is not a duration); the whole hero sequence must finish
  within **1.4 s** of first paint.

### 2.4 Where we deliberately differ from the reference

| Reference | Ours | Why |
|---|---|---|
| `pcRise 1.3s` | `rise 700ms` | keeps the feel, respects the 600 ms entrance budget (+100 ms tolerance for line masks) |
| `pcUp 1.2s` | `up 600ms` | same |
| reveal `opacity 1s / transform 1.2s` | `600ms / 600ms` | same read, half the wait |
| card inversion `.5s` | `400ms` | snappier on a utility app |
| hover image zoom `1.1–1.4s` | `600ms` | long zooms feel laggy when scanning 10 services |
| FAQ panel `.55s` | `450ms` | same |
| `pcZoom 1.8s` | `zoom 1200ms` | one-time hero entrance; slow enough to feel like the reference |

---

## 3. Global primitives (build once, reuse)

### P1 — Reveal on scroll

A `useReveal` hook + `data-reveal` attributes. Replaces the current mount-only `.reveal` classes
(`src/index.css` lines ~153–167).

```
[data-reveal]                  → opacity 0, translateY(24px)   (before .is-in)
[data-reveal="scale"]          → opacity 0, scale(.94)
[data-reveal].is-in            → transition 600ms ease-gsd, both reset
delay: style="--d: 120ms"      → transition-delay
```

- Trigger: `IntersectionObserver`, `threshold: 0.15`, `rootMargin: '0px 0px -10% 0px'`.
- Unobserve after first entry (once).
- Guard with `html.has-js` so content is visible without JS.
- Never put `data-reveal` on the `<h1>` of an inner page — that heading receives focus on route change
  and must be visible immediately (it gets `up` instead, see P3).

### P2 — Stagger rule

`--d = index × 60ms`, max 6 indexes (index ≥ 6 reuses 300 ms). Applies to: task cards, chips,
document items, fact rows, FAQ items, table rows (use 25 ms there).

### P3 — Masked line rise (headlines)

`SplitLines` component: splits an H1/H2 into lines, each wrapped in `overflow:hidden` + inner span
with `animation: rise …`. Reference values: `1.3s`; ours `700ms`, stagger `110ms`.

Used on: Home hero H1 only. All other headings use P1 (reveal) or a single `up`.

### P4 — Word highlight (statement band) — optional, high impact

`SplitWords` marks each word; a scroll observer adds `.is-on` as the word crosses the middle third of
the viewport. `color` transitions 350 ms. No transform. Used once on Home.

### P5 — Count-up

`useCountUp(target, 700ms)`, `ease-gsd`-like easing, respects reduced motion (jump to target).
Wrap the live number in `aria-hidden` and give the container a static `aria-label`.

Used on: readiness %, trust-row numbers.

### P6 — Header scroll state

`useScrollState(8)`: on scroll > 8 px add `.is-scrolled` to `<header>`:
height 64 → 56 px, border opacity 0 → 1, shadow `shadow-sm` → `shadow-lift`, all 300 ms.
Never animate the logo or nav on load.

### P7 — Accordion

`grid-template-rows: 0fr → 1fr` (400 ms) + inner `overflow:hidden`; chevron/plus rotates 180°
(300 ms) concurrently. Keep `aria-expanded` / `aria-controls`. Existing `Accordion.jsx` already uses
this pattern at 300 ms — bump to 400 ms and align the icon timing.

### P8 — Marquee

Duplicate the track, `aria-hidden` on the copy, `translateX(0 → -50%)` linear infinite, pause on
hover/focus-within (optional), disabled under reduced motion. Existing `marquee` keyframe (32 s) is
reusable; ticker = 42 s, footer wordmark = 36 s.

---

## 4. Page-by-page choreography

Legend: **[E]** exists, needs tuning · **[N]** new work · **[O]** optional / nice-to-have.

### 4.1 Chrome

**`src/components/Navbar.jsx`**

| Element | Trigger | Motion | Duration | Notes |
|---|---|---|---|---|
| Header | scroll > 8 px | height 64→56, border + shadow in | 300 ms | **[N]** P6; sticky already |
| Logo mark | hover | lime dot scale 0.9→1 | 200 ms | **[O]** subtle |
| Nav link hover | hover | background pill tint | 200 ms | **[N]** `bg-surface-muted` |
| Nav active | route | 6 px lime dot grows (`scale 0→1`, `width 0→6px`) | 250 ms | **[N]** replaces the static underline (keep underline as fallback if preferred) |
| Language toggle | click | selected pill background fades/slides | 250 ms | **[N]** content swaps instantly, no cross-fade |
| Menu button | open/close | two lines → X (rotate ±45°) | 400 ms | **[N]** |

**`src/components/MobileDrawer.jsx`**

| Element | Trigger | Motion | Duration |
|---|---|---|---|
| Overlay | open | opacity 0→1 | 300 ms |
| Panel | open | translateX 100%→0 | 350 ms |
| Links | open | `up` 18 px, stagger 50 ms | 400 ms |
| Active row | route | lime bar grows from left (`scaleY`) | 300 ms |
| Close on Esc / route | close | reverse, panel 250 ms | — |

**`src/components/Layout.jsx`**

| Element | Trigger | Motion | Duration |
|---|---|---|---|
| `main` on route change | navigation | opacity 0→1, translateY 8px→0 | 300 ms **[N]** |
| Skip link | focus | slide down from −100 % | 200 ms **[N]** |
| Scroll-to-top | route change | instant (no smooth scroll) | — |

**`src/components/Footer.jsx`**

| Element | Trigger | Motion | Duration |
|---|---|---|---|
| Columns | scroll into view | reveal up, stagger 60 ms | 600 ms **[N]** |
| Links | hover | colour → ink/lime | 200 ms **[E]** |
| GitHub / social circle | hover | rotate −45° (reference newsletter button) | 350 ms **[N]** |
| Giant wordmark “PAPERS READY” | always | marquee | 36 s ∞ **[O]** new `FooterMark` |
| Verification date | — | none | — |

### 4.2 Home (`src/pages/Home.jsx`)

**Hero**

| # | Element | Motion | Delay | Notes |
|---|---|---|---|---|
| 1 | Eyebrow tag | `up` | 0 | |
| 2 | H1 line 1 “Know which documents” | `rise` (masked) | 0 | **[N]** needs SplitLines |
| 3 | H1 line 2 “to carry before” | `rise` | 110 ms | |
| 4 | H1 line 3 “you go to the office.” | `rise` | 220 ms | |
| 5 | Subtitle | `up` | 160 ms | |
| 6 | Search field | `up` | 260 ms | focus ring 200 ms |
| 7 | Quick service chips | `pop`, 40 ms stagger | 320 ms | |
| 8 | “Check my documents” + “How we verify” | `up` | 420 ms | primary arrow nudge on hover |
| 9 | Trust row (counts) | fade + count-up 700 ms | 520 ms | **[N]** P5 |
| 10 | Hero photo *(if added in Part 4)* | `zoom` 1.2→1, `ease-soft` | 0 | **[O]** 1200 ms, once |
| 11 | Scroll indicator *(if hero is full-height)* | `drop` ∞ | — | **[O]** 1.9 s |

**Sample checklist card (`SampleChecklist.jsx`)**

| Element | Motion | Notes |
|---|---|---|
| Card | reveal `scale` 0.94→1, 600 ms | **[N]** it is the hero's dark proof card |
| Readiness ring | stroke-dashoffset 0→67 %, 600 ms | **[E]** `ReadinessRing` already 600 ms |
| Percentage | count-up 0→67, 600 ms | **[N]** |
| Ticked documents | `check-pop` stagger 100 ms, start 500 ms | **[N]** |
| “Verified · <date>” badge | `float` 4.5 s ∞ | **[N]** reference `pcFloat` |
| Risk callout | reveal `up`, delay 700 ms | **[N]** |
| Card hover | translateY −4 px + `shadow-lift` | informational card — **no inversion** |

**Section: Popular services**

| Element | Motion |
|---|---|
| Section header (tag, H2, link) | reveal `up`, 600 ms |
| `TaskCard` grid | reveal `up`, stagger 60 ms (cap 6) |
| Card hover/focus | inversion per FIX-THEME: background → ink 400 ms; icon chip → lime + tilt −12° 400 ms; heading/body colour 300 ms; arrow nudge `translate(0,-2px)` + `translateX(2px)` 300 ms |
| “View all services” | arrow nudge 300 ms |

**Section: How it works**

| Element | Motion |
|---|---|
| Steps 01–03 | reveal `up`, stagger 80 ms |
| Number circle | `pop` 300 ms, 100 ms after its step |
| Connector line | `scaleY` 0→1, origin top, 700 ms **[O]** |

**Section: What you get**

| Element | Motion |
|---|---|
| 4 benefit cards | reveal `up`, stagger 70 ms |
| Icon chip | scale 1→1.06 on hover, 300 ms (no inversion) |

**Final CTA band**

| Element | Motion |
|---|---|
| Band | reveal fade 600 ms |
| H2 | `up` 600 ms |
| Primary (lime on ink) | icon rotate 45° 350 ms; background → white 300 ms |
| Radial lime glow | `ring-glow` pulse once on entry **[O]**, never looping |

**New: statement band (optional)** — dark ink band between Popular services and How it works.
Words `on-ink/20` → `on-ink` as they cross the viewport centre (350 ms each). No movement.

**New: service ticker (optional)** — lime band, 42 s marquee of “Passport · PAN · Driving Licence ·
Aadhaar update · Voter ID ·”, duplicated track, `aria-hidden` on the copy, static under reduced
motion. Sits between “What you get” and the final CTA.

### 4.3 Services (`src/pages/Services.jsx`)

| Element | Trigger | Motion | Duration |
|---|---|---|---|
| Page header (crumb, H1, description) | mount | breadcrumb fade, H1 `up` | 500 ms |
| Search field | focus | border → ink + 3 px lime ring | 200 ms |
| Clear (×) | click | `pop` 200 ms | — |
| `CategoryChips` | mount | stagger `pop` 40 ms | 300 ms |
| Chip hover | hover | bg → `surface-muted` | 200 ms |
| Chip active | click | bg → ink, label → on-ink, lime dot grows | 300 ms |
| “Available now” toggle | click | knob `translateX` + track colour | 250 ms |
| Result count | filter change | fade out/in (150 ms) | — |
| Results grid | filter change | remount with `up`, stagger 30 ms | 250 ms |
| `TaskCard` | hover/focus | full inversion (see 4.2) | 400 ms |
| Coming-soon card | — | **no hover motion**; dashed border static | — |
| `EmptyState` | shown | `pop` 300 ms, icon tilt −6° | — |

### 4.4 Task overview (`src/pages/TaskOverview.jsx`)

| Element | Motion |
|---|---|
| Breadcrumb + H1 | breadcrumb fade, H1 `up` 500 ms |
| Verified badge | `pop` 300 ms, 150 ms delay |
| “Before you start” card | reveal `up` 600 ms |
| Rejection preview items | stagger 50 ms |
| Key-facts rows | stagger 40 ms per `<div>` |
| Sticky sidebar | reveal `up` only — **no** scroll animation |
| Primary “Start document check” | arrow nudge 300 ms |
| Mobile bottom bar | slide up `translateY(100%) → 0`, 300 ms **[N]** |

### 4.5 Questions (`src/pages/Questions.jsx`)

| Element | Trigger | Motion | Duration |
|---|---|---|---|
| Progress bar | step change | fill width 200→**300 ms**, colour → `success` at 100 % | 300 ms |
| “Question N of M” | step change | crossfade 150 ms | — |
| Question card | step change | keyed remount with `up` 8 px | 300 ms |
| H1 | step change | focus (no animation) | — |
| Options — hover | hover | bg → `surface-muted` | 200 ms |
| Options — selected | click/keyboard | bg → ink 300 ms; label → on-ink; lime check circle scales 0→1 250 ms; check icon draws 250 ms | — |
| Option keyboard focus | focus-visible | 2 px lime ring, no movement | — |
| Back / Next bar | mount | slide up 300 ms | — |
| Next button | hover | arrow nudge 300 ms; label change “Next” → “Get my checklist” crossfades 150 ms | — |
| “Why we ask” disclosure | open | grid rows 400 ms + chevron 300 ms | — |

No animation when going **Back** beyond the card `up` — answers must feel stable.

### 4.6 Checklist (`src/pages/Checklist.jsx` + children)

**Readiness (`ReadinessRing.jsx`, `SummaryPanel.jsx`)**

| Element | Motion |
|---|---|
| Ring stroke | `stroke-dashoffset` from full → value, 600 ms `ease-gsd` **[E]** |
| Percentage number | count-up 600 ms **[N]** |
| 0 → first tick | ring moves 600 ms, number counts, no colour flash |
| 100 % | stroke → `success` 300 ms; ring glow pulse once 600 ms; “Ready to go” callout `pop` 300 ms |
| Mobile bar percent | crossfade 150 ms; mini ring 600 ms |

**Document list (`DocumentItem.jsx`)**

| Element | Motion | Notes |
|---|---|---|
| Card entry | reveal `up`, stagger 60 ms (cap 6) | |
| Tick | checkbox scale 0.6→1.08→1 (200 ms); tick path draws 250 ms; 4 px `success` left border grows `scaleY` 250 ms | **no card inversion, no fade, no strike-through** |
| Untick | reverse border + box 150 ms | |
| Hover | border → `border-strong` 200 ms | stays white |
| Newly visible docs (answer change) | `up` stagger 60 ms | |
| Accordion details | grid rows 400 ms + chevron 300 ms | |
| Source link arrow | nudge 300 ms | |

**Other checklist cards**

| Component | Motion |
|---|---|
| `RejectionTips` | reveal stagger 70 ms; alert icon wobbles once (−6°/+6°, 400 ms) |
| `OfficeInfo` | rows stagger 40 ms; number values count-up **[O]** |
| `HelpPanel` | accordion 400 ms |
| `TrustPanel` | rows stagger 50 ms; external-link arrow nudge |
| Sub-nav (Documents / Risks / Office / Sources) | active indicator slides (transform) 250 ms; sticky shadow on scroll 300 ms |
| Answer chips in header | stagger `pop` 30 ms |
| Disclaimer callout | reveal fade 600 ms |
| Mobile summary bar | slide up 300 ms on mount |

### 4.7 How it works (`src/pages/HowItWorks.jsx`)

| Element | Motion |
|---|---|
| Vertical timeline line | `scaleY` 0→1, origin top, 700 ms **[N]** |
| Steps | reveal `up`, stagger 80 ms |
| Step number | `pop` 300 ms |
| “What this tool does not do” callout | reveal `up` + icon |
| FAQ accordion (5 items) | P7: rows 450 ms, icon rotate 180° |
| Final CTA | arrow nudge |
| *(Optional)* sticky stacking steps | reference `pc-step`; skip unless approved — high complexity |

### 4.8 Sources (`src/pages/Sources.jsx`)

| Element | Motion |
|---|---|
| Header | reveal `up` |
| Table rows | fade + 8 px up, stagger 25 ms (cap 8) |
| Row hover | bg `surface-muted` 150 ms |
| Status badge | `pop` 200 ms when its row reveals |
| Mobile stacked cards | same as rows |
| External link arrow | nudge 300 ms |

No counting, no sorting animation, no zebra shift.

### 4.9 About (`src/pages/About.jsx`)

| Element | Motion |
|---|---|
| Mission paragraph | reveal `up`; *(optional)* word highlight P4 |
| 4 value cards | reveal `up` stagger 70 ms |
| Icons | tilt −6° on hover 300 ms (no inversion) |
| “Built for Rack It Up 2026” card | reveal |
| CTA | arrow nudge |

### 4.10 Privacy / NotFound

| Element | Motion |
|---|---|
| Privacy sections | reveal `up` stagger 60 ms |
| Summary callout | `pop` 300 ms |
| 404 icon | `float` 4.5 s ∞ (subtle) |
| 404 card | `pop` 300 ms |
| 404 links | arrow nudge |

---

## 5. Micro-interaction library

One table, applied everywhere. This is the part that makes the site feel like the reference.

| Element | Default → Hover / Focus / Selected | Timing |
|---|---|---|
| Primary button (ink on light) | bg `ink` → `lime`? **No** — per FIX-THEME it stays ink; only the circular arrow rotates 45° and bg darkens to `ink-deep` | 300 / 350 ms |
| Primary button on dark | bg `lime` → white; label stays ink; arrow rotates 45° | 300 / 350 ms |
| Secondary button | bg `surface` → `surface-muted`; border unchanged | 200 ms |
| Ghost button | bg transparent → `surface-muted` | 200 ms |
| Link | colour → ink/lime; arrow translate(3px,−3px) | 200 / 300 ms |
| Service / task card | **full inversion** (bg ink, icon lime + tilt −12°, text on-ink, arrow lime) | 400 ms |
| Benefit / info card | lift only (shadow + −2 px) | 300 ms |
| Chip | white → ink when active/hover; lime dot scales | 300 ms |
| Radio option | white → ink when selected/hover; lime check pops | 300 / 250 ms |
| Checkbox | box pop + tick draw; card left border grows | 200 / 250 ms |
| Toggle | knob translate + track colour | 250 ms |
| Accordion trigger | chevron/plus rotate 180° | 300 ms |
| Accordion panel | grid rows 0fr → 1fr | 400 ms |
| Table row | bg wash | 150 ms |
| Badge | `pop` on mount only | 200 ms |
| Toast (share copied) | `pop` in, auto fade out | 300 / 200 ms |
| Focus ring | no animation — instant 3 px lime ring + 2 px offset | 0 ms |

**State is never colour-only:** every inversion/pop is paired with an icon or text label (FIX-THEME).

---

## 6. File-by-file change map

| File | Current | Action |
|---|---|---|
| `tailwind.config.js` | `fade-up`, `fade-in`, `marquee`, `drawer-in`, `ease-gsd`, 300/400/500 ms | add `rise`, `up`, `zoom`, `bar`, `drop`, `float`, `pop`, `check-pop`, `ring-glow`; add `ease-soft`; add 200/600/1200 ms |
| `src/index.css` | mount `.reveal` + delays, global reduced-motion block | replace with `[data-reveal]` system + `html.has-js` guard; keep reduced-motion block, add “reveal visible” rule |
| `src/hooks/useReveal.js` | — | **new** P1 |
| `src/hooks/useCountUp.js` | — | **new** P5 |
| `src/hooks/useScrollState.js` | — | **new** P6 |
| `src/components/SplitLines.jsx` | — | **new** P3 (hero H1) |
| `src/components/SplitWords.jsx` | — | **new** P4 (optional statement) |
| `src/components/ServiceTicker.jsx` | — | **new** (optional lime marquee) |
| `src/components/FooterMark.jsx` | — | **new** (optional giant wordmark) |
| `src/components/Navbar.jsx` | static sticky bar | scroll state, nav dot, hover pill |
| `src/components/MobileDrawer.jsx` | 300 ms panel slide | link stagger, active bar, overlay fade |
| `src/components/Layout.jsx` | scroll + focus only | `main` route fade-up, skip-link slide |
| `src/components/Footer.jsx` | static | reveal, hover colours, optional wordmark |
| `src/components/TaskCard.jsx` | 300 ms hover inversion, arrow nudge | 400 ms, icon tilt −12°, arrow 2 px |
| `src/components/SampleChecklist.jsx` | static ring/card | reveal scale, ring 600 ms, tick pops, float badge |
| `src/components/CategoryChips.jsx` | colour transition | active bg + dot grow 300 ms |
| `src/components/EmptyState.jsx` | static | `pop` 300 ms |
| `src/components/Accordion.jsx` | 300 ms rows / 300 ms icon | 400 ms rows / 300 ms icon |
| `src/components/ReadinessRing.jsx` | 600 ms stroke (exists) | add count-up, 100 % success state + glow |
| `src/components/SummaryPanel.jsx` | static | ring + count-up wiring, buttons |
| `src/components/MobileSummaryBar.jsx` | static | slide up 300 ms, percent crossfade |
| `src/components/DocumentItem.jsx` | colour-only tick | box pop, tick draw, border grow; no inversion |
| `src/components/RejectionTips.jsx` | static | reveal stagger + icon wobble |
| `src/components/OfficeInfo.jsx` | static | row stagger |
| `src/components/HelpPanel.jsx` | accordion | align to P7 |
| `src/components/TrustPanel.jsx` | static | row stagger + arrow nudge |
| `src/components/PrintChecklist.jsx` | print only | **do not animate** |
| `src/pages/Home.jsx` | static sections | hero sequence, reveals, optional ticker/statement |
| `src/pages/Services.jsx` | basic | chip/toggle/grid/empty motion |
| `src/pages/TaskOverview.jsx` | static | header, facts, mobile bar |
| `src/pages/Questions.jsx` | 200 ms progress | 300 ms fill, keyed card, check pop |
| `src/pages/Checklist.jsx` | static | header chips, sub-nav indicator, summary bar |
| `src/pages/HowItWorks.jsx` | static | timeline grow, FAQ |
| `src/pages/Sources.jsx` | static | row reveal (25 ms), hover wash |
| `src/pages/About.jsx` | static | reveals, icon tilt |
| `src/pages/Privacy.jsx` | static | reveals, callout pop |
| `src/pages/NotFound.jsx` | static | card pop, icon float |

---

## 7. Choreography timelines

### 7.1 Home hero (first 1.4 s)

```
0ms     eyebrow up
0ms     H1 line 1 rise
110ms   H1 line 2 rise
160ms   subtitle up
220ms   H1 line 3 rise
260ms   search up
320ms   chips pop (40ms each)
420ms   CTAs up
520ms   trust row fade + count-up (700ms)
```

### 7.2 Service card on hover (400 ms)

```
0ms     bg white→ink, border→ink, shadow→lift
0ms     heading→on-ink, body→on-ink-muted, meta→on-ink-muted
0ms     icon chip → lime, icon → ink
0–400   icon tilts −12°
0–300   arrow → lime and moves (0,−2px)/(2px,0)
```

### 7.3 Ticking a document (no layout jump)

```
0ms     checkbox scale 0.6→1.08
0ms     left border 4px success grows top→bottom
200ms   checkbox scale 1.08→1
200ms   tick path draws
600ms   ring stroke + count move to new value
```

### 7.4 Reaching 100 % ready

```
0ms     ring reaches full, stroke → success (300ms)
0ms     number counts to 100
300ms   glow pulse (600ms, once)
300ms   “Ready to go” callout pops (300ms)
```

---

## 8. Accessibility & performance rules

1. **Reduced motion** — the existing global block in `src/index.css` already collapses transitions and
   animations. Add:
   `html.has-js [data-reveal]:not(.is-in) { opacity:1; transform:none }`
   and stop marquees/floats/scroll indicator (`animation: none`).
2. **Focus** — route change focuses the `main`/H1; the heading must not be mid-animation or invisible.
   Therefore no `data-reveal` on page H1s.
3. **Screen readers** — count-up numbers are `aria-hidden`; the surrounding text carries the static
   value (`aria-label="67 percent ready"`). Live region `aria-live="polite"` announces readiness
   changes only, not every tick.
4. **No flashing** — nothing blinks; maximum one glow pulse per completion.
5. **Compositor only** — transform/opacity/colour/stroke. `grid-template-rows` is the only layout
   animation and is limited to accordions.
6. **`will-change`** — only on the marquee tracks and the hero image, removed after entrance.
7. **CPU/battery** — two infinite marquees maximum on a page (ticker + footer mark), one float.
8. **Print** — all motion off; print stylesheet already hides chrome; ensure no `opacity` is left at 0
   for revealed sections when printing (`@media print [data-reveal]{opacity:1;transform:none}`).
9. **Battery/visibility** — marquees pause when the tab is hidden (`animation-play-state` toggled via
   `document.hidden`) — optional, cheap to add.

---

## 9. Do-not-animate list

- Print preview and `PrintChecklist.jsx`.
- Document cards on tick (no inversion, no fade, no strike-through, no scale of the card).
- Form inputs while typing; only focus ring.
- Sources table sort/filter (there is none).
- Whole-page scroll (no parallax, no smooth-scroll hijack).
- Language toggle content (instant swap; only the pill indicator moves).
- Navbar on first paint (chrome is stable; only scroll changes it).
- Sticky sidebar position (no lagging transforms).
- Any element that is a focus target on route change.

---

## 10. Implementation order (stop for approval after each)

| Pass | Scope | Verify |
|---|---|---|
| **A — Foundation** | tokens + keyframes + `useReveal` + `[data-reveal]` CSS + reduced-motion additions | build, lint, `/` renders, no console errors, reduced-motion shows everything |
| **B — Chrome** | Navbar scroll state + nav dot, drawer stagger, Layout route fade, Footer reveal, optional wordmark | scroll/hover/drawer at 360/768/1280 |
| **C — Home** | hero sequence + SplitLines, sample card ring/count/float, card grid reveals, CTA | hero timing feels like reference; no layout shift |
| **D — Services / Overview / Questions** | chips, toggle, grid remount, card inversion 400 ms, progress 300 ms, check pop | filter + keyboard + share paths |
| **E — Checklist** | ring/count-up, tick pops, border grow, accordion, mobile bar, 100 % state | tick persistence unchanged, print clean |
| **F — Remaining pages** | How it works timeline + FAQ, Sources rows, About/Privacy/404 | all pages reveal once, no double-play |
| **G — Extras (optional)** | ticker, statement word highlight, sticky process cards | only if approved; must not exceed motion budget |
| **H — QA** | full matrix | see below |

### Acceptance criteria

- [ ] Every entrance plays once and never replays on scroll-back.
- [ ] Hero sequence completes within 1.4 s; UI transitions ≤ 600 ms; only ambient loops are longer.
- [ ] Card hover performs the **full** inversion (bg, heading, body, icon chip, icon, arrow, border) in 400 ms.
- [ ] Document tick does **not** invert or fade the card; only box, tick and left border move.
- [ ] Readiness ring + number reach the new value in 600 ms and agree.
- [ ] 100 % triggers success stroke + one glow + callout, and nothing loops afterwards.
- [ ] Accordion rows and icons finish together (400 / 300 ms).
- [ ] Drawer opens in 350 ms with 50 ms link stagger; Escape reverses cleanly.
- [ ] `prefers-reduced-motion: reduce` → no transform/loop; all content visible.
- [ ] No `setTimeout`-driven reveals; only `IntersectionObserver`.
- [ ] No animation on print, on page H1 focus, or on document cards when ticked.
- [ ] `npm run build`, `npm run lint`, all test scripts pass; console clean.
- [ ] 360 / 768 / 1280 screenshots reviewed; no clipped text or jank.

### QA matrix

| Check | 360 | 768 | 1280 | Reduced motion |
|---|---|---|---|---|
| Hero sequence | | | | |
| Nav scroll state | | | | |
| Drawer + stagger | | | | |
| Card inversion | | | | |
| Services filter remount | | | | |
| Questions progress + check pop | | | | |
| Tick + ring + 100 % | | | | |
| Accordions | | | | |
| Sources rows | | | | |
| Print preview | — | — | ✓ | — |

---

## 11. Appendix A — reference CSS (not applied yet)

```css
/* keyframes */
@keyframes rise  { 0% { transform: translateY(105%) } 100% { transform: none } }
@keyframes up    { 0% { opacity: 0; transform: translateY(32px) } 100% { opacity: 1; transform: none } }
@keyframes zoom  { 0% { transform: scale(1.2) } 100% { transform: scale(1) } }
@keyframes bar   { 0% { width: 0 } 100% { width: 100% } }
@keyframes drop  { 0% { top: -50% } 100% { top: 100% } }
@keyframes float { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
@keyframes pop   { 0% { opacity: 0; transform: translateY(16px) scale(.98) } 100% { opacity: 1; transform: none } }
@keyframes check-pop { 0% { transform: scale(.6) } 60% { transform: scale(1.08) } 100% { transform: scale(1) } }

/* reveal system */
html.has-js [data-reveal] { opacity: 0; transform: translateY(24px); }
html.has-js [data-reveal="scale"] { transform: scale(.94); }
[data-reveal] { transition: opacity 600ms cubic-bezier(.12,.23,0,.99) var(--d,0s),
                            transform 600ms cubic-bezier(.12,.23,0,.99) var(--d,0s); }
html.has-js [data-reveal].is-in { opacity: 1; transform: none; }

/* masked line */
.line-mask { display: block; overflow: hidden; padding-bottom: .08em; margin-bottom: -.08em; }
.line-mask > span { display: inline-block; animation: rise 700ms cubic-bezier(.12,.23,0,.99) both;
                    animation-delay: var(--d, 0s); }

/* marquee */
.marquee-track { width: max-content; animation: marquee 42s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  html.has-js [data-reveal] { opacity: 1; transform: none; }
  .marquee-track, .float-once, .scroll-drop { animation: none !important; }
}
@media print {
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  * { animation: none !important; transition: none !important; }
}
```

## 12. Appendix B — reference hook shapes (not applied yet)

```js
// useReveal — one observer per page, once per element
useEffect(() => {
  document.documentElement.classList.add('has-js')
  const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      e.target.classList.add('is-in')
      io.unobserve(e.target)
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })
  els.forEach((el) => io.observe(el))
  return () => io.disconnect()
}, [pathname])

// useCountUp(target, 700) — requestAnimationFrame, eased, reduced-motion aware
// useScrollState(8) — passive scroll listener, returns boolean
```

## 13. Attribution

Motion values and keyframes were read from the reference build
(`https://appsketch.ai/builds/5d1fce6f-5526-40fa-8984-1457e02ab997`) — `styles.css` and the live CSS
chunk — and adapted (shorter durations, one-shot scroll reveals, reduced-motion first). No reference
stylesheet is imported; only the numbers were reused.
