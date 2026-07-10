# Portfolio — Phase 1: Project Setup

Production-quality scaffold for a software-engineer portfolio. This phase
sets up tooling, design tokens and the four base UI components only — no
page sections (Hero, About, Projects, etc.) have been built yet.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion ·
React Router · React Icons · ESLint (flat config) · Prettier

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run lint       # ESLint
npm run format     # Prettier — write
npm run format:check
```

## Folder structure & rationale

```
src/
├── animations/     Shared Framer Motion variants (fadeInUp, staggerContainer...).
│                   Centralized so every section uses the same easing/duration
│                   vocabulary instead of re-inventing motion per component.
│
├── assets/         Static files imported directly into components.
│   ├── images/     Photos, screenshots, OG image.
│   ├── icons/      One-off custom SVGs not covered by react-icons.
│   └── fonts/      Unused for now — fonts are self-hosted via @fontsource
│                   npm packages (see src/index.css), kept for future
│                   licensed/custom font files.
│
├── components/
│   ├── ui/         Generic, content-agnostic primitives reused *within*
│   │                sections: Button, Card, SectionTitle, Container.
│   │                These never know about portfolio content.
│   └── layout/     Structural, site-wide components (Header, Footer,
│                   Navbar) that only appear once and arrange the page
│                   itself. Empty in Phase 1 — see components/layout/README.md.
│
├── constants/      Static, non-fetched config: site identity, nav links,
│                   social links, breakpoints. Distinguished from data/
│                   because it's structural/site-wide, not per-section content.
│
├── data/           Typed content for sections (projects, experience,
│                   articles...). Kept separate from components so content
│                   can be edited without touching JSX, and typed against
│                   shapes in types/.
│
├── hooks/          Reusable, non-visual logic (useMediaQuery,
│                   useScrollPosition). Anything a component needs that
│                   isn't styling or markup.
│
├── layouts/         Page-level shells that wrap routes via React Router's
│                   <Outlet /> (RootLayout). Distinct from components/layout:
│                   a layout composes layout components + <Outlet />, it
│                   doesn't render its own header/footer markup directly.
│
├── lib/            Small framework-agnostic utilities, e.g. cn() for
│                   merging Tailwind classes safely.
│
├── pages/          Route-level components (Home, NotFound). Compose
│                   sections/data — Phase 1 ships only a placeholder Home
│                   that showcases the design system.
│
├── styles/         theme.css — the single source of truth for design
│                   tokens (color, type scale, spacing, radius, shadow,
│                   breakpoints), written as a Tailwind v4 @theme block.
│
├── types/          Shared TypeScript interfaces (Project, NavLink,
│                   SocialLink...) that data/ files import, so content
│                   shape is defined once.
│
├── App.tsx         React Router route table.
├── main.tsx        Entry point; imports index.css once.
└── index.css        Font imports + `@import 'tailwindcss'` + theme.css +
                    @layer base (resets, focus states, reduced-motion).
```

## Design tokens

Defined in `src/styles/theme.css` as a Tailwind v4 `@theme` block, so every
token is automatically available as a utility class:

| Token | Value | Utility examples |
|---|---|---|
| `--color-background` | `#FAFAF8` | `bg-background` |
| `--color-surface` | `#FFFFFF` | `bg-surface` |
| `--color-accent` | `#6F2149` | `bg-accent`, `text-accent`, `border-accent` |
| `--color-accent-hover` | `#5A183B` | `hover:bg-accent-hover` |
| `--color-accent-light` | `#F6EEF2` | `bg-accent-light` |
| `--color-heading` | `#111827` | `text-heading` |
| `--color-body` | `#4B5563` | `text-body` |
| `--color-border` | `#E5E7EB` | `border-border` |

Type scale, spacing (`--spacing-section`), radius and shadow tokens follow
the same pattern — see the file for the full list and comments.

## Dark mode (scaffolded, not active)

`theme.css` declares `@custom-variant dark (&:where(.dark, .dark *));` and a
`.dark { ... }` override block with a full dark palette, but **no
component uses `dark:` utilities yet** and nothing toggles the `.dark`
class. This is intentional groundwork: when dark mode ships, it's a
`ThemeProvider` adding one class to `<html>`, not a redesign.

## Base components (`components/ui`)

- **`Button`** — `primary` / `secondary` / `ghost` variants, `sm` / `md` /
  `lg` sizes, optional leading/trailing icon slot.
- **`Card`** — boxed surface with optional `interactive` hover elevation;
  used for skill tiles, project cards, stat tiles.
- **`SectionTitle`** — eyebrow + heading + description block, `left` or
  `center` aligned, used at the top of every future section.
- **`Container`** — max-width + responsive gutter wrapper; polymorphic via
  `as` prop (e.g. `as="section"`).

All four accept `className` and merge it safely via `cn()` (`lib/cn.ts`).

## Accessibility defaults (`index.css` `@layer base`)

- Visible `:focus-visible` outline in the accent color everywhere —
  never removed without a replacement.
- `prefers-reduced-motion: reduce` support at the CSS level as a backstop
  for anything animated outside Framer Motion's own `useReducedMotion()`.
- `border-color` defaulted globally so ad-hoc `border` utilities don't
  need a color class every time.

## Not in scope for Phase 1

Header/Footer/Navbar, Hero and all other page sections, real copy/content,
and dark-mode toggling are intentionally left for the next phase.
