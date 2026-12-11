# Papers Ready

Papers Ready is a mobile-first guidance tool that turns confusing Indian
government form requirements into a clear document checklist. Users answer a
few questions, and the app builds the exact list of documents they need, with
official sources and common rejection reasons.

> This is a guidance tool. Always confirm details on the official website
> before visiting an office.

## Tech stack

- React + Vite (JavaScript / JSX)
- Tailwind CSS v3
- React Router
- lucide-react icons
- JSON data + localStorage (no backend, no login)

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

## Build and test

```bash
npm run build      # production build into dist/
npm run lint       # oxlint
npm run test:smoke # boots the preview server and checks every route
```

## Project structure

```
src/
  components/   Shared layout (Navbar, Footer, Layout)
  pages/        Home, TaskQuestions, Checklist, About, NotFound
  index.css     Tailwind entry + design tokens
tailwind.config.js   Brand colours and fonts
vercel.json          SPA rewrite so deep links work on refresh
public/_redirects    Netlify equivalent
docs/                Project blueprint and step prompts
scripts/             Smoke test
```

## Deploy

The repo is ready for Vercel (or Netlify). `vercel.json` rewrites every path
to `index.html`, so refreshing `/task/passport/checklist` works.

## Docs

- `docs/Papers-Ready-Step-Prompts.md` — build steps and master prompt.
- The project blueprint (`Reject-Proof-Checker-Project-Blueprint.md`) was not
  included with the prompts; add it to `docs/` when available.
