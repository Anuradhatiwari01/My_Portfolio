# components/layout

Structural, site-wide components that wrap every page. Built so far:

- `Navbar.tsx` — sticky header, desktop nav links, resume button, theme
  toggle trigger, mobile menu trigger.
- `MobileNav.tsx` — full-screen nav overlay for < md breakpoints.
- `ThemeToggle.tsx` — light/dark toggle.

`Footer.tsx` is not built yet.

Difference from `components/ui`: `ui/` holds generic, content-agnostic
primitives (Button, Card, Badge...) reused *within* sections. `layout/`
holds components that only ever appear once, arranging the page itself.
