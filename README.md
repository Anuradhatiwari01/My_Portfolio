<div align="center">

# Anuradha Tiwari — Portfolio

A single-page developer portfolio with an arcade-style interface: open source work, problem-solving stats, projects, skills, education and writing.

[![Live site](https://img.shields.io/badge/Live_site-visit-b81769?style=for-the-badge)](https://portfolio-anuradhatiwari.vercel.app/)

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

<img src="public/og-image.png" alt="Portfolio preview: name, headline and photo on a dark grid background" width="800" />

</div>

## Contents

- [Highlights](#highlights)
- [What is on the site](#what-is-on-the-site)
- [Featured projects](#featured-projects)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Design system](#design-system)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Contact](#contact)

## Highlights

| Area | What it does |
| --- | --- |
| **Light and dark themes** | Follows the system setting on first visit, remembers your choice, and applies it before first paint so there is no flash. |
| **Responsive layout** | Full-width sections with fluid padding. Navigation becomes a full-screen menu below 1024px. |
| **Hand-built data views** | Language bars and a GitHub contribution calendar written in React and CSS, with no chart library. |
| **Motion** | Scroll reveals and a cursor-following spotlight on cards. Reduced-motion preferences are respected. |
| **Accessibility** | Skip link, visible focus states, labelled icon buttons, and a mobile menu that closes with Escape. |
| **Search and sharing** | Meta description, canonical URL, Open Graph image, `Person` structured data, `robots.txt` and sitemap. |
| **No backend** | A static site. The contact form opens a pre-filled draft in the visitor's email app. |

## What is on the site

| Section | Contents |
| --- | --- |
| **Hero** | Introduction, internship availability, resume download and headline numbers |
| **Open Source** | Merged pull requests, including Local Deep Research and WhisperKey |
| **Stats** | LeetCode and GeeksforGeeks breakdowns, a Codeforces link and a year of GitHub activity |
| **Projects** | Five projects with tags, plus links where public |
| **Skills** | Languages, web, data, AI/ML and tools |
| **Education** | Degree, coursework and scholarships |
| **Writing** | Articles on Medium |
| **Contact** | Email form, email, GitHub, LinkedIn and location |

> Stats are a manually updated snapshot, and the site shows the date they were taken.

## Featured projects

| Project | About | Built with | Links |
| --- | --- | --- | --- |
| **Alarsio** | Offline-first construction operations platform, built by a team | Next.js, TypeScript, Expo, Supabase, PostgreSQL | [Live](https://alarsio.com) · [Code](https://github.com/alarsio-labs/alarsio-web) |
| **Connecto** *(in progress)* | Video consultation platform with recording, transcription and session notes | Next.js, NestJS, LiveKit, Prisma, PostgreSQL | — |
| **ContextIQ** *(in progress)* | Question answering over your own documents | Python, PostgreSQL, pgvector | — |
| **GitMate AI** | Chat assistant for Git and GitHub that warns before destructive commands | React, FastAPI, Groq, Tailwind | [Live](https://git-mate-ai-phi.vercel.app) · [Code](https://github.com/Anuradhatiwari01/GitMate-AI) |
| **CALC Interpreter** | Small math-style language with a tokenizer, parser and evaluator, built by a team | Java | [Live](https://calc-interpreter-975x.onrender.com) · [Code](https://github.com/Anuradhatiwari01/calc-Interpreter-java) |

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 with TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4, with tokens defined in CSS |
| Animation | Framer Motion |
| Routing | React Router (home page and a 404 page) |
| Icons | react-icons |
| Fonts | Inter, Courier Prime and Silkscreen, self-hosted through Fontsource |
| Quality | ESLint and Prettier |
| Hosting | Vercel |

## Architecture

Content lives in typed data files. Section components read it and compose small, reusable UI components, so most updates never touch layout code.

```mermaid
flowchart LR
    subgraph Content
        data["src/data/*.ts"]
        site["src/constants/site.ts"]
    end

    subgraph App
        router["App.tsx (router)"] --> layout["RootLayout<br/>Navbar + Footer"]
        layout --> home["Home"]
        layout --> missing["NotFound"]
        home --> sections["components/sections"]
        sections --> ui["components/ui"]
    end

    data --> sections
    site --> sections
    site --> layout
    theme["styles/theme.css<br/>design tokens"] -.-> ui
```

### Project structure

```text
.
├── public/              # Photo, resume, favicon, preview image, robots, sitemap
├── scripts/             # HTML source of the preview image
├── src/
│   ├── animations/      # Shared Framer Motion variants
│   ├── components/
│   │   ├── layout/      # Navbar, mobile menu, theme toggle, footer
│   │   ├── sections/    # One file per page section
│   │   └── ui/          # Buttons, cards, charts, inputs
│   ├── constants/       # Name, links, navigation
│   ├── data/            # Page content
│   ├── hooks/           # Scroll position, scroll lock, media query
│   ├── layouts/         # Page shell
│   ├── pages/           # Home and 404
│   ├── styles/          # Theme tokens and custom utilities
│   └── types/           # Shared content types
├── index.html           # Metadata and the pre-paint theme script
└── vercel.json          # Rewrites all paths to the app
```

## Design system

All colours, fonts and radii are variables in [`src/styles/theme.css`](src/styles/theme.css). Dark mode overrides the same names.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#faf8fb` | `#0c0a11` |
| Surface | `#ffffff` | `#1a1722` |
| Accent | `#b81769` | `#ff6fb5` |
| Glow accent | `#a21caf` | `#d946ef` |
| Heading text | `#1a1420` | `#fbf9fd` |

| Font | Used for |
| --- | --- |
| **Courier Prime** | Headings, navigation and buttons |
| **Inter** | Longer reading text |
| **Silkscreen** | Short labels and section tags only |

Four custom utilities give the interface its look:

- `glass`: see-through panel with blur and a hairline border
- `spotlight`: card lift, offset shadow and cursor glare
- `tactile`: button with a hard offset shadow that presses in
- `hud`: pixel lettering for short labels

## Getting started

**Requirements:** Node.js 20.19+, 22.13+ or 24+, and npm.

```bash
git clone https://github.com/Anuradhatiwari01/NEW_Portfolio.git
cd NEW_Portfolio
npm install
npm run dev
```

The dev server prints its address, usually `http://localhost:5173`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |
| `npm run format:check` | Check formatting without changing files |

## Editing content

| To change | Edit |
| --- | --- |
| Name, links, availability, navigation | `src/constants/site.ts` |
| Open source pull requests | `src/data/openSource.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education and scholarships | `src/data/education.ts` |
| DSA and GitHub stats (update the date too) | `src/data/stats.ts` |
| Articles | `src/data/articles.ts` |
| Photo | `public/profile.webp` |
| Resume | `public/resume.pdf` |

<details>
<summary><strong>Updating the link preview image</strong></summary>

<br />

`public/og-image.png` is rendered from `scripts/og-image.html`. After changing the photo or headline, run this on Windows from the project folder, after `npm install`:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --hide-scrollbars --allow-file-access-from-files --user-data-dir="$env:TEMP\og-edge" --window-size=1200,630 --virtual-time-budget=5000 --screenshot="$PWD\public\og-image.png" "$PWD\scripts\og-image.html"
```

</details>

## Deployment

The site is hosted on Vercel and published with the Vercel CLI. Merging into `main` does **not** update the live site on its own.

```mermaid
flowchart LR
    edit["Edit on a branch"] --> check["npm run lint<br/>npm run build"] --> merge["Merge pull request"] --> deploy["vercel --prod"] --> live["Live site"]
```

```bash
git switch main && git pull
vercel --prod
```

## Contact

- **Email:** [anuradhatiwari2401@gmail.com](mailto:anuradhatiwari2401@gmail.com)
- **LinkedIn:** [anuradha-tiwari2401](https://www.linkedin.com/in/anuradha-tiwari2401/)
- **GitHub:** [Anuradhatiwari01](https://github.com/Anuradhatiwari01)

## License

MIT
