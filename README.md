# Wati Landing Page — Frontend Implementation

A pixel-faithful recreation of [wati.io/lp/home](https://www.wati.io/lp/home) built with vanilla HTML, CSS, and JavaScript — no frameworks or build tools required.

---

## Approach

### Structure
The project follows a clean three-file architecture:

```
wati-landing/
├── index.html          # Semantic HTML5 markup
├── css/
│   └── styles.css      # All styles — BEM + CSS custom properties
├── js/
│   └── main.js         # Vanilla JS interactions (IIFE, no dependencies)
└── README.md
```

### Naming Convention — BEM
Every class follows the **Block__Element--Modifier** pattern:

| Example class | Explanation |
|---|---|
| `.nav` | Block — the navigation component |
| `.nav__menu` | Element — menu list inside nav |
| `.nav__item--dropdown` | Modifier — nav item that has a dropdown |
| `.btn--primary` | Modifier — primary variant of the button block |
| `.hero__tab-btn--active` | Modifier — active state of a tab button |

### CSS Architecture
- **Custom properties** (`--color-*`, `--space-*`, `--font-size-*`) defined in `:root` for a single source of truth.
- No external CSS framework — all styles hand-written.
- Mobile-first breakpoints at `1024px`, `768px`, and `480px`.
- `prefers-reduced-motion` media query to respect accessibility settings.

### JavaScript
- Pure vanilla JS wrapped in an **IIFE** to avoid polluting the global scope.
- Modules:
  - **Sticky header** — shadow appears on scroll
  - **Mobile hamburger** — slide-in menu with `overflow: hidden` on body
  - **Dropdown menus** — keyboard-accessible (`aria-expanded`, arrow keys)
  - **Hero tab switcher** — auto-rotates every 4s, pauses on hover/focus, supports keyboard navigation
  - **Scroll reveal** — `IntersectionObserver` triggers CSS transitions
  - **Animated counters** — ease-out cubic tween for stat numbers
  - **Progress bars** — width animation triggered on scroll
  - **Smooth scroll** — offset-aware anchor scrolling

### Accessibility
- Semantic HTML (`<header>`, `<nav>`, `<main>` sections, `<footer>`, `<article>`)
- `aria-label`, `aria-expanded`, `aria-selected`, `aria-controls`, `role` attributes throughout
- `aria-hidden="true"` on decorative icons/SVGs
- Keyboard navigable tabs and dropdowns
- `:focus-visible` outline styles

---

## Sections Implemented

| Section | Details |
|---|---|
| **Navigation** | Fixed header, multi-level dropdowns, hamburger menu |
| **Hero** | Badge, headline, G2 rating, dual CTAs, tabbed mockup preview |
| **Logo ticker** | Infinite CSS scroll animation with fade masks |
| **WhatsApp Core** | Radial channel hub illustration |
| **AI @ Wati** | Dark section, two feature cards with chat previews |
| **Solutions** | Three alternating blocks (Marketing / Sales / Support) with stat rows and visual mockups |
| **Integrations** | Two-column layout with icon grid |
| **Trust & Stats** | Dark section with animated counters and compliance badges |
| **Testimonials** | Three-column card grid with case study links |
| **CTA Banner** | Gradient banner with dual CTAs |
| **Footer** | Five-column layout with social links and legal links |

---

## Setup Instructions

No build step required. Open directly in a browser:

### Option A — Open file directly
```bash
open wati-landing/index.html
# or on Windows:
start wati-landing/index.html
```

### Option B — Local dev server (recommended for live reload)
```bash
# Using Python (built-in)
cd wati-landing
python3 -m http.server 8080
# Then visit http://localhost:8080

# Using Node.js
npx serve wati-landing
# Then visit the URL shown in the terminal

# Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## Browser Support

Tested in: Chrome 120+, Firefox 121+, Safari 17+, Edge 120+

---

## Colour Reference

| Token | Value | Usage |
|---|---|---|
| `--color-green` | `#00E785` | Primary brand, CTAs, accents |
| `--color-blue` | `#4FC3FF` | Secondary accent |
| `--color-pink` | `#F9B4FF` | Tertiary accent |
| `--color-dark` | `#1D1D1B` | Body text, dark backgrounds |
| `--color-offwhite` | `#f6f6f4` | Section backgrounds |
