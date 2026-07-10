# components/layout

Structural, site-wide components that wrap every page: `Header.tsx`,
`Footer.tsx`, `Navbar.tsx`, `MobileMenu.tsx`.

Not built in Phase 1 (out of scope — see project brief: "no page sections
yet"). This README exists so the folder is tracked by git and its purpose
is documented ahead of Phase 2.

Difference from `components/ui`: `ui/` holds generic, content-agnostic
primitives (Button, Card...) reused *within* sections. `layout/` holds
components that only ever appear once, arranging the page itself.
