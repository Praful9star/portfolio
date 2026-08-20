# Praful Srivastava — Portfolio

A premium, animation-driven personal portfolio built with React, Tailwind CSS, GSAP and Lenis.

## Stack

- **React 19 + Vite** — component structure, fast dev/build
- **Tailwind CSS v4** — styling
- **GSAP + ScrollTrigger** — text reveals, scroll-linked animation, sticky project stack
- **Lenis** — smooth scrolling
- Custom cursor follower, magnetic buttons, marquee, scroll progress bar

Two fonts only: **Bricolage Grotesque** (display) and **Inter** (body), on a dark ink background with a single lime accent color.

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build      # production build -> dist/
npm run preview   # preview the production build
npm run lint       # oxlint
```

## Project structure

```
src/
  components/   # Nav, Hero, About, Projects, Skills, Journey, Contact,
                # + reusable primitives (RevealText, MagneticButton, Marquee,
                # CursorFollower, ScrollProgress)
  data/resume.js  # single source of truth for all site copy (profile, projects,
                  # skills, education, achievements)
  hooks/useLenis.js
public/
  resume.pdf     # downloadable resume, linked from the Hero "Resume" button
```

## Before you deploy

- `src/data/resume.js` — update `profile.links` (GitHub / LinkedIn / portfolio URL)
  and swap placeholder project links/demo URLs once live.
- `public/resume.pdf` — regenerate if your resume content changes.
- Add real project screenshots/case study links to `projects[].links` in
  `src/data/resume.js` if you want image previews later.

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com/new) — it auto-detects
Vite. Framework preset: **Vite**, build command `npm run build`, output dir `dist`.
