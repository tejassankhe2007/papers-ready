# Papers Ready — 10-slide presentation content

Rack It Up 2026. Content only: paste it into the official template if the
hackathon supplies one (it is not in this repository).

**Fill in before submitting (do not invent):** team member names, college, and
the live URL once the site is actually deployed.

---

## Slide 1 — Title

**Papers Ready**
*Know exactly which documents to carry — before you leave home.*

- Rack It Up 2026 · Theme: AI for Everyday India / Open Innovation
- Team: `<add member names>`
- One-line pitch: **DigiLocker stores your papers. We tell you if they will
  actually get accepted.**

## Slide 2 — Problem

- Government forms list required documents in dense PDFs and across several
  different pages.
- Supporting documents — an affidavit, an NOC, a translated certificate — are
  easy to miss.
- Requirements are written in official language and spread across pages.
- One missing paper means another half-day at the office.
- Different websites describe the same requirement differently.

> No statistics are claimed here. The problem is described qualitatively because
> no verified study is cited.

## Slide 3 — Target users

- First-time applicants (passport, PAN, voter ID).
- Students and families applying for certificates and scholarships.
- Parents applying on behalf of children.
- Senior citizens and families in small towns with limited internet confidence.
- Anyone who has been sent back from a counter once and does not want it to
  happen again.

Primary device: a phone. The app is mobile-first at 360px and up.

## Slide 4 — Proposed solution

- Pick a government service.
- Answer 3–5 simple questions about your situation.
- Get a personalised document checklist that changes with your answers.
- See why each document is needed, what is officially accepted instead, and what
  to do if you do not have it.
- Tick what you already have and watch a readiness score reach 100%.
- Every requirement links to the official government source it came from, with
  the date it was last checked.

## Slide 5 — How the application works

1. **Home** — search or tap a service card. Services without verified data are
   marked *Coming soon* and cannot be opened.
2. **Questions** — one question at a time, big tap targets, progress indicator.
   Answers are saved in the browser tab, so Back and refresh never lose them.
3. **Checklist** — documents filtered by your answers, readiness bar, rejection
   risks, office info (where, fee, processing time), official help channels,
   sources and the last-verified date.
4. **Share / print** — a link that rebuilds the same checklist, and a one-page
   A4 print or PDF view.

Under the hood: JSON task data → `buildChecklist(task, answers)` filters on
`showIf` rules → `calculateReadiness()` scores the ticks. No backend.

## Slide 6 — Main features

- Personalised checklist from 3–5 questions.
- Readiness score with a "Ready to go" badge at 100%.
- Rejection Risk: the top reasons applications are sent back, with a fix each.
- Office info: where to apply, fee table, processing time, official link.
- "What if I don't have it?" and officially accepted alternatives per document.
- Official help channels and common questions.
- English ⇄ हिंदी toggle, saved in the browser.
- Share link and one-page print / Save as PDF.
- Ticks survive a refresh; answers survive Back and refresh.
- Coming soon services are honest about it instead of showing a broken flow.

## Slide 7 — How this differs from existing tools

| Existing | Papers Ready |
|---|---|
| Static lists of documents | Checklist filtered by *your* answers |
| DigiLocker stores documents | Tells you what will actually be accepted |
| Third-party checklist blogs | Official government sources with a checked date |
| One language | English and Hindi |
| "Here is a list" | Rejection risks, alternatives and a readiness score |
| No record | Shareable link and printable PDF for the visit |

## Slide 8 — Technology stack and architecture

- React 19 + Vite 8, JavaScript/JSX.
- Tailwind CSS 3.4 with brand tokens (deep blue, saffron, success green).
- React Router 7 — `/`, `/task/:id`, `/task/:id/checklist`, `/about`, 404.
- lucide-react icons; Noto Sans Devanagari for Hindi.
- Data: `src/data/tasks.json`, validated by `src/data/taskAvailability.js`.
- Storage: `localStorage` for ticks and language, `sessionStorage` for the
  question draft.
- No backend, no database, no login, no API keys, no analytics.
- Tests: logic, storage, data, share, i18n, availability, draft, smoke and a
  Chrome DevTools responsive/Hindi check.

## Slide 9 — Impact and future scope

**Impact**

- Fewer wasted trips for people who cannot afford to lose a working day.
- Clear, sourced answers instead of forum guesses.
- Works on a low-end phone, in Hindi, with no account.

**Future scope**

- Add the remaining services (Bank Account, Ration Card, Income Certificate,
  Caste Certificate, Scholarship) one jurisdiction at a time — the verification
  backlog in `docs/Service-Verification-Backlog.md` lists exactly what each one
  needs.
- More Indian languages, following the same translation layer.
- A photo-size helper and a calendar reminder for the appointment day.
- Optional feedback ("was this list correct?") to keep data fresh.

## Slide 10 — Demo, QR and thank you

- Live link: `<add after deployment>`
- Repository: `https://github.com/tejassankhe2007/papers-ready`
- QR code: `<generate from the live link after deployment>`
- Try this path in the demo: Home → Passport → Fresh / Adult / Normal / Other →
  checklist → tick documents → switch to हिंदी → Share → Print.
- Thank you. Questions?

---

## Notes for the presenter

- Say "eight services are available, and three are marked Coming soon pending
  further verification" — do not imply all catalogue services are ready.
- The new income, ration and domicile checklists cover Maharashtra only.
- Say "checked against official sources on 11–12 December 2026" when the
  last-verified date comes up.
- Do not claim user numbers, time saved or accuracy percentages; none are
  measured.
