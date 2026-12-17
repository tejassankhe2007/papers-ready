# Papers Ready: Step-by-Step Prompts

**How to use**
1. Start a chat with your AI tool, attach `Reject-Proof-Checker-Project-Blueprint.md` and paste the **Master Prompt**.
2. Paste one step prompt at a time.
3. Test the result, commit it, then move to the next step.
4. In a new chat, paste the Master Prompt again and attach the blueprint and your latest code.

**Dates (IST):** build Fri 11 Dec 6 PM to Sun 13 Dec 6 PM. Aim to submit by Sunday 2 PM.

---

## Master Prompt

```text
Act as a professional project manager, senior developer, UI/UX designer and quality tester.
We are building "Papers Ready" for Rack It Up 2026. The attached blueprint is the source of truth. Follow every rule and requirement in it.

Rules:
- Build only the step I give you. Then stop and ask my permission before continuing.
- Stack: React + Vite (JavaScript, JSX), Tailwind CSS v3, React Router, lucide-react, JSON data, localStorage. No backend, no login, no heavy libraries.
- Use the folder structure in Section 9. Add NotFound.jsx and any other file only when needed, and tell me.
- Mobile-first, buttons at least 44px, high contrast, keyboard friendly.
- Never guess documents, fees, times or rules. Use official government websites only. If you cannot verify something, say "Check the official site" and link to it. If you cannot browse, tell me what I must verify.
- After each step give: files changed (full code), how to run it, a test checklist with expected results, a suggested commit message, and any open risk.
- Never claim something was tested if you did not run it.
```

---

## Step 1: Setup

```text
STEP 1: Project setup.
- Give the commands to create the Vite React app "papers-ready" and install react-router-dom, lucide-react, tailwindcss@3, postcss and autoprefixer.
- Configure Tailwind with deep blue (primary), saffron (accent), green (success), red (risk) and light grey background.
- Add Inter or Poppins, plus Noto Sans Devanagari.
- Add routes: /, /task/:id, /task/:id/checklist, /about and a 404 route.
- Add vercel.json (or public/_redirects for Netlify) so refreshing or opening a deep link works.
- Tell me how to create the public GitHub repo, add 3 collaborators, use branches and pull requests, and deploy early.
Done when: the app runs locally and the blank live site opens on a phone. First commit is after Fri 6 PM IST.
Stop and ask permission.
```

## Step 2: Data and Logic

```text
STEP 2: Data format and checklist logic.
- Create src/data/tasks.json using the structure in Section 6. Each task needs: id, name, nameHi, officialLink, whereToApply, fee, processingTime, lastVerified, 3 to 5 questions, documents (name, why, alternatives, ifMissing, showIf) and the top 3 rejectionTips with fixes.
- Start with Passport. Verify it on passportindia.gov.in. Treat the blueprint's sample values as placeholders and use today's real date for lastVerified.
- Write buildChecklist(task, answers): keep a document only if every showIf condition matches. Empty showIf means always show.
- List every source URL and anything unverified.
Done when: different answers give correct, different lists. Show test cases for fresh/renewal and adult/minor.
Stop and ask permission.
```

## Step 3: Home Page

```text
STEP 3: Home page.
- Navbar, headline, one-line pitch, search bar, grid of task cards with one icon each, and a 3-step "How it works" strip.
- Search filters the cards and shows a friendly empty message.
- Tasks without data yet must be clearly marked "Coming soon" and not open a broken page.
Done when: it works at 360px, tablet and desktop widths, and by keyboard.
Stop and ask permission.
```

## Step 4: Question Flow

```text
STEP 4: Question page (/task/:id).
- Show one question at a time with large option buttons and "Question 2 of 4" progress.
- Add a Back button that keeps earlier answers.
- After the last answer, open the checklist with the answers in the URL.
- Show a friendly message for an unknown task id.
Done when: every answer path reaches the correct checklist.
Stop and ask permission.
```

## Step 5: Checklist and Readiness

```text
STEP 5: Checklist page.
- Readiness bar at the top showing "X% ready", rounded, with no divide-by-zero.
- Document cards with checkbox, "why needed" line and animated progress.
- At 100% show a "Ready to go" badge with a green tick.
- Save ticks in localStorage, separately for each task and set of answers. Handle blocked or broken storage.
- Add a "Start over" button.
Done when: ticks survive a refresh and different answer sets do not mix.
Stop and ask permission.
```

## Step 6: Trust and Help Sections

```text
STEP 6: Add to the checklist page:
- "Alternatives" dropdown and "What if I don't have it?" tip under each document. List only officially accepted alternatives.
- Rejection Risk section with the top 3 reasons and a fix for each, backed by a source.
- Office info card: where to apply, fee, processing time, official link.
- "Last verified" date and source link.
- Disclaimer: "This is a guidance tool. Always confirm with the official website before visiting."
Done when: every claim has a source or says "Check the official site".
Stop and ask permission.
```

## Step 7: More Tasks

```text
STEP 7: Add tasks in this order: Driving Licence, PAN, Aadhaar Update, Voter ID (this makes 5 with Passport). After testing them, add Bank Account, Ration Card, Income Certificate, Caste Certificate and Scholarship (at least 8 in total).
- Use official sources only, with 3 to 5 questions and 3 rejection tips per task.
- Where rules differ by state, bank or scholarship scheme, say which one is covered or that it varies.
- Give me a table of task, source URL, date checked and unverified items.
Done when: every answer path of every task gives a sensible list.
Stop and ask permission.
```

## Step 8: Share and Print

```text
STEP 8: Share link and Print / Save as PDF.
- Write shareLink.js to put the task id and answers in the URL. Opening it on another device must rebuild the same checklist.
- Do not include personal data. Handle missing or invalid parameters with a friendly message.
- Share button uses the phone's share menu, with copy link as fallback.
- Print CSS gives a clean one-page checklist with disclaimer, source and date, without navigation or buttons.
Done when: the link works in a private window and the longest checklist fits one A4 page.
Stop and ask permission.
```

## Step 9: Hindi Toggle

```text
STEP 9: Add an EN | हिंदी toggle.
- Translate key labels: headings, task names, questions, options, buttons, progress and badges.
- Save the choice in localStorage and set the page's lang attribute.
- Use Noto Sans Devanagari. Fall back to English if a translation is missing.
- List the Hindi text so a team member can proofread it.
Done when: switching works on every page without breaking layouts.
Stop and ask permission.
```

## Step 10: Remaining Pages and Quality

```text
STEP 10: Complete the app.
- About page: mission, data sources, "last verified" policy, disclaimer.
- 404 page with a link home.
- Privacy note: "We do not collect or store your personal documents or data. Everything stays in your browser."
- Page title, description, favicon and Open Graph tags with a preview image for WhatsApp.
- Alt text, visible focus, good contrast, keyboard navigation, compressed images.
- Friendly error and empty states.
Done when: there are no console errors and the live site passes a phone and laptop test.
Stop and ask permission.
```

## Step 11: Bonus (only if time remains)

```text
STEP 11: Ask me which bonus to build, one at a time: photo size helper (officially verified sizes), calendar .ics reminder, dark mode, or "Was this list correct?" button linking to our Google Form.
No new features after Sunday morning. Only bug fixes then.
If we skip this step, move to Step 12.
Stop and ask permission.
```

## Step 12: Submission and Final Audit

```text
STEP 12: Prepare the submission, then audit.
1. README: what it does, who it is for, tech used, how to run, data sources, screenshot.
2. Text for up to 10 slides for the official template: title and team; problem; users; solution; how it works; features; differences from existing tools; tech and architecture; impact and future plan; demo link, QR code and thank you. Use a statistic only if sourced.
3. Demo video script, up to 3 minutes, following Section 15.
4. Audit all 18 sections of the blueprint in a table: requirement, Pass / Fail / Not verified, evidence, fix.
5. Check: live link works on phone and laptop; repo is public; first commit is after Fri 6 PM IST; all code was written in the window; Unstop has the live link, repo, video and PPT/PDF; link stays live until 20 Dec.
Do not mark anything Pass without evidence. Fix failures one at a time, asking my permission.
```

---

## Team Split (Section 11)

| Member | Steps |
|---|---|
| Data and content lead | 2, 6, 7, 9 |
| Frontend A | 1, 3, 4 |
| Frontend B | 5, 6, 8 |
| Presentation and QA lead | 10, 12, testing every step |
