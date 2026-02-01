# Nesso Digitale

Two production-ready applications demonstrating modern React development practices.

## Quick Start

### Prerequisites
- **Node.js**: v20+ (LTS recommended)
- **Package Manager**: Bun (preferred) or npm

### Landing Page (Next.js)

```bash
cd landing-page
bun install
bun dev          # Development: http://localhost:3000
bun build        # Production build
bun start        # Production server
```

### Task Manager (Vite + React)

```bash
cd small-app
bun install
bun dev          # Development: http://localhost:5173
bun build        # Production build
bun preview      # Preview production build
bun test         # Run tests
```

---

## What Was Built

### 1. Landing Page — Company Marketing Site

A bilingual (Italian) marketing website for "Nesso Digitale Lab" digital agency.

**Navigate to:** `landing-page/`

**Key Sections:**
- **Hero** — Brand statement with 3D sphere visual and client logos
- **About** — Company overview with team image
- **Services** — Two service offerings (custom projects, team on-demand)
- **Projects** — Carousel showcasing past work
- **Case Studies** — Grid of ArchiTech design examples
- **Transformation** — Digital transformation benefits
- **FAQ** — Expandable accordion with 5 questions
- **CTA** — Collaboration call-to-action
- **Footer** — Links and company info

**Tech Stack:**
- Next.js 16 (App Router)
- React 19
- TypeScript 5 (strict mode)
- Tailwind CSS v4

---

### 2. Task Manager — Utility Application

A client-side task management app with filtering, sorting, and search.

**Navigate to:** `small-app/`

**Features:**
- Add tasks with title and priority (low/medium/high)
- Mark tasks complete/incomplete
- Delete tasks
- Search by title
- Filter by status (all/active/completed)
- Sort by date or priority (ascending/descending)
- Live statistics (total/active/completed counts)

**Tech Stack:**
- React 19 + Vite 7
- TypeScript 5
- Tailwind CSS v4
- Radix UI (accessible primitives)
- Vitest + React Testing Library

---

## Key Technical Decisions & Trade-offs

### Architecture

| Decision | Rationale |
|----------|-----------|
| **Next.js for landing page** | SEO requirements, server components for performance, built-in image optimization |
| **Vite for task manager** | Fast HMR, no SSR needed for utility app, simpler mental model |
| **Separate apps** | Clear separation of concerns; landing page is static/marketing, task manager is interactive SPA |

### State Management

- **Landing page**: No client state management needed — content is static
- **Task manager**: Custom hooks (`useTaskManager`, `useTaskFilters`, `useFilteredTasks`) instead of Redux/Zustand. Reasoning: App complexity doesn't warrant external state library; hooks provide clean separation and testability

### Component Library

- **Radix UI** for task manager: Headless primitives with built-in accessibility
- **Custom components** for landing page: Full control over styling, no extra bundle size

### Styling

- **Tailwind CSS v4** for both: Utility-first approach, consistent design tokens, no CSS-in-JS runtime cost
- **No component library (Chakra/MUI)**: Avoided to maintain full design control and minimize bundle size

---

## Responsiveness, Accessibility, Performance & SEO

### Responsiveness

**Landing Page:**
- Mobile-first grid layouts (`grid-cols-1` → `lg:grid-cols-2`)
- Responsive typography (`text-5xl` → `lg:text-7xl` → `xl:text-8xl`)
- Mobile slide-out drawer navigation with overlay
- Flexible image sizing (`max-w-md lg:max-w-lg xl:max-w-xl`)

**Task Manager:**
- Max-width container (`max-w-[600px]`) centered layout
- Touch-friendly tap targets
- Responsive form controls

### Accessibility

**Landing Page:**
- `aria-expanded` on FAQ accordion buttons
- `aria-label` on mobile menu close button
- `aria-hidden` on decorative overlay
- Semantic HTML (`<section>`, `<nav>`, `<header>`, `<footer>`)
- Body scroll lock when mobile menu is open

**Task Manager:**
- Radix UI primitives provide WCAG-compliant focus management
- `aria-label` on checkbox ("Mark task as complete/incomplete")
- `aria-label` on delete buttons
- Focus-visible ring styling for keyboard navigation
- Color contrast maintained for priority badges

### Performance

**Landing Page:**
- `priority` attribute on hero image (LCP optimization)
- Next.js automatic image optimization
- Font subsetting via `next/font/google`
- Server Components by default (minimal client JS)
- SVG assets for logos (crisp at any scale, small file size)

**Task Manager:**
- Vite's optimized bundling and tree-shaking
- No heavy dependencies (Radix is ~10KB)
- UUID generation with `crypto.randomUUID()` (native)
- Efficient list rendering with stable keys

### SEO (Landing Page)

- **Metadata API**: Title template, description, keywords, authors
- **Open Graph**: Full OG tags with image for social sharing
- **Twitter Cards**: Summary large image cards
- **JSON-LD Structured Data**:
  - Organization schema
  - Website schema with SearchAction
  - FAQPage schema for rich snippets
- **robots.ts**: Explicit indexing directives
- **sitemap.ts**: Dynamic sitemap generation
- **Semantic HTML**: Proper heading hierarchy, landmark regions

---

## What I'd Do Next With More Time

### Landing Page
1. **Internationalization (i18n)** — Add English translation with next-intl
2. **Contact form** — Integrate with form backend (Formspree, Resend, or custom API)
3. **Analytics** — Add Plausible or Vercel Analytics
4. **CMS integration** — Connect to Sanity for editable content (projects, case studies, FAQ)
5. **Animations** — Add scroll-triggered animations with Framer Motion
6. **Blog section** — Technical articles for SEO and thought leadership
7. **Performance audit** — Lighthouse CI in GitHub Actions

### Task Manager
1. **Data persistence** — LocalStorage or IndexedDB for offline-first
2. **Due dates** — Add optional due date field with date picker
3. **Categories/tags** — Organize tasks into groups
4. **Drag-and-drop** — Reorder tasks with @dnd-kit
5. **Keyboard shortcuts** — Quick actions (Ctrl+N for new task, etc.)
6. **Export/import** — JSON backup and restore
7. **E2E tests** — Playwright for critical user flows
8. **Dark mode** — Theme toggle with system preference detection

### Both Apps
1. **CI/CD** — GitHub Actions for lint, test, build on PR
2. **Storybook** — Component documentation and visual testing
3. **Error boundaries** — Graceful error handling with fallback UI
4. **Bundle analysis** — Visualize and optimize bundle size

---

## Project Structure

```
nesso-digitale/
├── landing-page/          # Next.js marketing site
│   ├── src/app/
│   │   ├── components/    # Page sections & UI components
│   │   ├── layout.tsx     # Root layout with SEO
│   │   ├── page.tsx       # Home page
│   │   ├── robots.ts      # Robots configuration
│   │   └── sitemap.ts     # Dynamic sitemap
│   └── public/            # Static assets
│
├── small-app/             # Vite task manager
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utility functions
│   └── dist/              # Production build
│
└── README.md              # This file
```
