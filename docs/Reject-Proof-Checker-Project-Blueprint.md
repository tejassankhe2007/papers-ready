# Papers Ready: The Reject-Proof Document Checker

**Hackathon:** Rack It Up 2026 | **Theme:** AI for Everyday India (or Open Innovation) | **Team:** 4 members

> **One-line pitch:** DigiLocker stores your papers. We tell you if they will actually get accepted.

---

## 1. Project Overview

- **What it is:** A free website where a person picks a government task (passport, driving licence, PAN, etc.), answers a few simple questions, and gets an **exact, personalised list of documents to carry**, plus the **top reasons people get rejected** and how to avoid them.
- **Problem:** Millions of Indians are sent back from government offices because of a missing paper, name mismatch, wrong photo size or an unattested copy. Each visit wastes half a day or more.
- **Who it is for:** First-time applicants, students, parents applying for children, senior citizens and families in small towns.
- **Why it is different from existing tools:**
  - Static lists only show one long generic list. Ours **changes based on your answers**.
  - Document storage apps (such as DigiLocker) store papers but do not tell you what you need or if it will be accepted.
  - Ours adds a **"Rejection Risk" check**, a **readiness score**, a **shareable family link** and **regional language labels**.
- **Why it fits the judging rubric:**
  - Working live demo (31.25%): runs fully in the browser, so it is very hard to break.
  - Impact (25%): a real daily problem for real Indian users.
  - Technical depth (25%): rule engine, dynamic question flow, shareable state links, multi-language, PDF export.
  - Presentation (18.75%): a very easy story to tell in 3 minutes.

---

## 2. Hackathon Rules to Follow (Important)

- Hack window: **Fri 11 Dec, 6 PM to Sun 13 Dec, 6 PM IST.**
- **First commit of the repo must be AFTER Fri 6 PM.** All code must be written in the window. Do not push any code before it. Ideas and designs beforehand are fine.
- The project must be **live on the internet**. A video alone is not a demo.
- Submit on Unstop by **Sun 13 Dec, 6 PM**: (1) live link, (2) public repo with README, (3) demo video up to 3 min, (4) PPT or PDF up to 10 slides on the official template.
- Keep the live link working until **Demo Day (20 Dec)**.
- Late submissions are not scored. **Target: submit by Sunday 2 PM.**
- Optional: use Adaption credits or OxCode to compete for sponsor tracks (only if it fits naturally).

---

## 3. Tech Stack (Languages and Tools)

| Part | Choice | Why |
|---|---|---|
| Language | **JavaScript** (with JSX) | Easy, huge community, fast to build |
| Framework | **React + Vite** | Fast setup, simple deploy |
| Styling | **Tailwind CSS** | Quick, clean, mobile-friendly UI |
| Routing | **React Router** | Multiple pages in one app |
| Data | **JSON files** (no backend) | Zero server risk, fast to edit |
| Storage | **Browser localStorage** | Save progress and language |
| Share link | URL query parameters | Share a checklist without a database |
| PDF / Print | Browser print CSS (or `html2pdf.js`) | Printable one-page checklist |
| Icons | `lucide-react` | Clean free icons |
| Hosting | **Vercel** or **Netlify** (free) | Live link in minutes |
| Version control | **GitHub** (public repo) | Required for submission |

> **If the team is weak in React:** use plain **HTML + CSS + JavaScript**. The same features work, and it is safer for beginners.

---

## 4. What You Need Before Starting

- Laptops with **Node.js (LTS)** and **Git** installed.
- A **GitHub account** each, and one shared public repo.
- A **Vercel or Netlify account** (login with GitHub).
- **VS Code** and the Prettier extension.
- Access to the **official government websites** to verify document data (passportindia.gov.in, parivahan.gov.in, incometax.gov.in, uidai.gov.in and similar).
- A **Canva or Figma** account for the PPT and quick design.
- A screen recorder for the demo video (OBS, or the built-in recorder on Windows or Mac).
- The **official PPT template** from the hackathon website.

---

## 5. Features

### 5.1 Core Features (Must Have)

1. **Task search and selection:** search or tap a card (Passport, Driving Licence, PAN, Aadhaar Update, Bank Account, Voter ID, Ration Card, Income Certificate, Caste Certificate, Scholarship).
2. **Smart question flow:** 3 to 5 simple questions per task (fresh or renewal, adult or minor, married or not, etc.).
3. **Personalised checklist:** the list of documents changes with the answers.
4. **Tick-off tracker:** mark each document as ready.
5. **Readiness score:** a progress bar such as "78% ready", with a "Ready to go" badge at 100%.
6. **Rejection Risk tips:** the top 3 reasons for rejection for the chosen task, with a fix for each.
7. **Office info card:** where to apply, fee, typical processing time and the official link.
8. **"Last verified" label:** date and source link on every checklist to build trust.

### 5.2 Standout Features (Should Have)

9. **Language toggle:** English plus Hindi or Kannada for key labels.
10. **Share link:** a URL that opens the same personalised checklist for a family member.
11. **Print / Save as PDF:** a clean one-page checklist.
12. **Save progress:** checked items remain after a refresh (localStorage).
13. **"What if I don't have it?"** tip under each document, with an alternative accepted document where possible.

### 5.3 Bonus Features (Only If Time Remains)

14. **Photo size helper:** a small tool showing the exact photo dimensions and file size needed.
15. **Reminder export:** download the appointment day as a calendar (.ics) file.
16. **Dark mode.**
17. **Feedback button:** "Was this list correct?" (opens a Google Form).

---

## 6. How It Works (Logic Explained)

1. All task data lives in `src/data/tasks.json`.
2. Each task contains: its questions, a list of documents, a list of tips and metadata.
3. Each document has **conditions**, for example: `"showIf": { "applicationType": "renewal" }`.
4. When the user answers questions, the app saves answers as a simple object, such as `{ applicationType: "fresh", age: "adult" }`.
5. A small function `buildChecklist(task, answers)` **filters** the documents list: it keeps only documents whose conditions match the answers.
6. The filtered list is shown on the checklist page.
7. Ticking an item updates a `checked` list in state and in localStorage.
8. Readiness score = `checkedCount / totalCount * 100`.
9. For sharing, the app encodes `taskId` and `answers` into the URL. When opened, the app rebuilds the same checklist from the URL.

### Example data structure

```json
{
  "id": "passport",
  "name": "Passport",
  "nameHi": "पासपोर्ट",
  "officialLink": "https://www.passportindia.gov.in",
  "lastVerified": "2026-12-12",
  "fee": "See official fee table",
  "questions": [
    {
      "id": "applicationType",
      "label": "Is this a new passport or a renewal?",
      "options": [
        { "value": "fresh", "label": "New passport" },
        { "value": "renewal", "label": "Renewal" }
      ]
    },
    {
      "id": "age",
      "label": "Applicant age group",
      "options": [
        { "value": "adult", "label": "18 or above" },
        { "value": "minor", "label": "Below 18" }
      ]
    }
  ],
  "documents": [
    {
      "id": "address-proof",
      "name": "Address proof (original + photocopy)",
      "why": "Used to verify your current address",
      "alternatives": ["Aadhaar", "Utility bill", "Bank passbook"],
      "showIf": {}
    },
    {
      "id": "old-passport",
      "name": "Old passport (original + photocopy of first and last pages)",
      "showIf": { "applicationType": "renewal" }
    },
    {
      "id": "parents-passport",
      "name": "Parents' passport details or documents",
      "showIf": { "age": "minor" }
    }
  ],
  "rejectionTips": [
    {
      "title": "Name mismatch between documents",
      "fix": "Keep the spelling identical on every document. Get corrections done before applying."
    }
  ]
}
```

> **Rule:** Only add data you have verified from an official website. Never guess fees or rules. If unsure, link to the official page and say "check the official site for the latest fee".

---

## 7. Pages and User Flow

### 7.1 Pages

1. **Home page**
   - Headline, one-line pitch and a search bar.
   - Grid of task cards with icons.
   - "How it works" strip with 3 steps.
2. **Question page** (`/task/:id`)
   - One question at a time with big tappable option buttons.
   - Progress indicator (Question 2 of 4).
3. **Checklist page** (`/task/:id/checklist`)
   - Readiness bar at the top.
   - Document cards with checkboxes, a "why needed" line and an "alternatives" dropdown.
   - Rejection Risk section.
   - Office info card.
   - Buttons: Share, Print or Save as PDF, Start over.
4. **About page**
   - Mission, data sources, the "last verified" policy and a disclaimer.
5. **404 page** with a link back home.

### 7.2 Steps to Use the App (User Journey)

1. Open the website.
2. Search for a task or tap its card (for example, Passport).
3. Answer 3 to 5 simple questions.
4. See the personalised checklist.
5. Tick the documents you already have.
6. Watch the readiness score rise.
7. Read the Rejection Risk tips.
8. Share the link with family or print the checklist.
9. Go to the office with confidence.

---

## 8. User Interface and Look

### 8.1 Design Principles

- **Mobile-first:** most users will open it on a phone.
- **Simple and calm:** large text, plenty of white space, no clutter.
- **Trustworthy:** looks like a clean utility, not a flashy ad.
- **Accessible:** high contrast, big buttons (minimum 44 px), readable fonts.

### 8.2 Style Guide

- **Colours:** deep blue (primary, trust), saffron or orange (accent, India), green (success and ready), red (warning and risk), light grey background.
- **Fonts:** Inter or Poppins for English. Noto Sans Devanagari for Hindi.
- **Components:** rounded cards, soft shadows, pill-shaped badges.
- **Icons:** one icon per task (passport, car, bank, vote, etc.).
- **Feedback:** the progress bar animates, and a confetti or green tick appears at 100%.

### 8.3 Layout Sketch (Text Wireframe)

```
HOME
------------------------------------
[Logo]                 [EN | हिंदी]
Never get sent back from an office.
[ Search a task...            ]
[Passport] [Licence] [PAN]
[Aadhaar]  [Bank]    [Voter ID]
How it works: 1 Pick > 2 Answer > 3 Carry
------------------------------------

CHECKLIST
------------------------------------
Passport (Renewal, Adult)
Ready: [#########---] 78%
[x] Old passport
[x] Address proof   (alternatives v)
[ ] Photograph
Why people get rejected:
 ! Name mismatch   > Fix
Office info: Fee | Time | Official link
[Share] [Print/PDF] [Start over]
------------------------------------
```

---

## 9. Folder Structure

```
papers-ready/
├── public/
├── src/
│   ├── data/
│   │   └── tasks.json
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── QuestionStep.jsx
│   │   ├── DocumentItem.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── RejectionTips.jsx
│   │   └── OfficeInfo.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Questions.jsx
│   │   ├── Checklist.jsx
│   │   └── About.jsx
│   ├── utils/
│   │   ├── buildChecklist.js
│   │   └── shareLink.js
│   ├── App.jsx
│   └── main.jsx
├── README.md
└── package.json
```

---

## 10. Step-by-Step: How to Start the Project

> Do these steps **only after Fri 6 PM IST** so the first commit is inside the hack window.

1. One member creates a **public GitHub repo** named `papers-ready` and adds the other three as collaborators.
2. Run the setup commands:
   ```bash
   npm create vite@latest papers-ready -- --template react
   cd papers-ready
   npm install
   npm install react-router-dom lucide-react
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   npm run dev
   ```
3. Configure Tailwind and push the first commit.
4. Agree on the **JSON format** (Section 6) before anyone writes code.
5. Each member works on a **separate branch** and opens a pull request. Merge often to avoid conflicts.
6. Deploy to Vercel **early** (even a blank page) so the live link is ready from the start.
7. Test the live link on a phone.

---

## 11. Team Roles (4 Members)

| Member | Role | Main tasks |
|---|---|---|
| 1 | **Data and content lead** | Research and verify the 8 to 10 tasks from official sites, write `tasks.json`, Hindi labels, rejection tips |
| 2 | **Frontend A** | Home page, search, task cards, navbar, question flow |
| 3 | **Frontend B** | Checklist page, progress bar, tick-off, share link, print/PDF |
| 4 | **Presentation and QA lead** | README, demo video, PPT on the official template, testing on phone and desktop, deployment checks |

> Everyone helps test. If one person finishes early, they help the data lead, since correct data is the most important part.

---

## 12. Timeline (48 Hours)

| When | Goal |
|---|---|
| Fri night | Repo created, first commit after 6 PM, project set up, JSON format agreed, Vercel deploy of the empty app |
| Sat morning | Home page and question flow working with 2 tasks of real data |
| Sat afternoon | Checklist page, tick-off, readiness score, rejection tips |
| Sat night | All 8 to 10 tasks added, share link, deployed and working version |
| Sun morning | Hindi toggle, print/PDF, bug fixing, mobile testing, polish |
| Sun midday | Record demo video, finish PPT and README |
| **Sun by 2 PM** | **Submit on Unstop** (keep a 4-hour safety buffer) |

---

## 13. Other Necessary Things in the Web App

- **Disclaimer:** "This is a guidance tool. Always confirm with the official website before visiting."
- **Official source link** and **"Last verified" date** on every checklist.
- **Privacy note:** "We do not collect or store your personal documents or data. Everything stays in your browser."
- **Responsive design** that works on phones, tablets and desktops.
- **Error handling:** a friendly message for unknown links and empty states.
- **Fast loading:** compressed images, no heavy libraries.
- **SEO basics:** page title, description and a favicon.
- **Open Graph tags** so shared links show a nice preview on WhatsApp.
- **Basic accessibility:** alt text, keyboard navigation and good contrast.
- **No login required.** This keeps it fast and lowers risk.

---

## 14. Submission Checklist

- [ ] Live link opens and works without errors (test on phone and laptop)
- [ ] Public GitHub repo, first commit after Fri 6 PM
- [ ] README includes: what it does, who it is for, tech used, how to run it, data sources and a screenshot
- [ ] Demo video, up to 3 minutes, showing the main flow
- [ ] PPT or PDF on the official template, up to 10 slides
- [ ] Submitted on Unstop before the deadline (aim for Sunday 2 PM)
- [ ] Live link kept active until Demo Day (20 Dec)

### Suggested 10-Slide Outline

1. Title and team
2. The problem (a real story and a statistic only if you can source it)
3. Who suffers (users)
4. Our solution (one-line pitch)
5. How it works (3 steps with screenshots)
6. Key features
7. What makes us different (comparison with existing tools)
8. Tech stack and architecture
9. Impact and future plan (more tasks, more languages, state-wise rules)
10. Demo link, QR code and thank you

---

## 15. Demo Video Script (3 Minutes)

1. **0:00 to 0:25, Hook:** "Ravi is applying for his first passport. Last time, a friend was sent back from the office for one missing paper."
2. **0:25 to 0:50, Problem:** the cost of wasted trips for ordinary families.
3. **0:50 to 2:00, Live demo:** pick Passport, answer questions, show the personalised list, tick items, show the readiness bar and the Rejection Risk tips.
4. **2:00 to 2:25, Standout features:** switch to Hindi, then share link and print.
5. **2:25 to 2:50, Tech and impact:** rule engine, no data stored, works on any phone.
6. **2:50 to 3:00, Close:** "Papers Ready: go once, go ready."

---

## 16. Risks and How to Handle Them

| Risk | Solution |
|---|---|
| Wrong or outdated data | Use official sources only, show "Last verified", and add a disclaimer |
| Too many tasks, too little time | Start with 5 tasks, add more only if time remains |
| Merge conflicts | Separate branches, small commits, merge often |
| Deployment issues at the last minute | Deploy on Friday night and redeploy after each milestone |
| Unstop busy near the deadline | Submit by Sunday 2 PM |
| Feature creep | Freeze new features on Sunday morning, and only fix bugs after that |

---

## 17. Future Scope (For the Presentation)

- Add 50+ more government services and state-specific rules.
- Add more regional languages (Tamil, Telugu, Marathi, Bengali and others).
- Voice guidance for low-literacy users.
- Integration with DigiLocker so users can confirm which documents they already hold.
- Partner with common service centres and NGOs to help rural users.

---

## 18. Quick Pitch Lines to Use

- "Don't just store your papers. Know they'll be accepted."
- "Go once. Go ready."
- "One missing paper should not cost a family a whole day."
