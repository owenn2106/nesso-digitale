# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development server
bun dev          # or: npm run dev

# Production build
bun build        # or: npm run build

# Start production server
bun start        # or: npm run start

# Lint code
bun lint         # or: npm run lint
```

**Note:** This project uses Bun as the package manager (bun.lock present). No test runner is currently configured.

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (via PostCSS plugin)
- **ESLint 9** with Next.js core-web-vitals and TypeScript rules

## Architecture

This is an App Router-based Next.js project:

```
src/
└── app/                    # App Router root
    ├── components/
    │   └── ui/             # Reusable UI components
    ├── layout.tsx          # Root layout
    ├── page.tsx            # Home page
    └── globals.css         # Global styles + Tailwind imports
```

**Path alias:** Use `@/*` for imports from `./src/*` (e.g., `import { Button } from '@/app/components/ui/button'`)

## Configuration Notes

- TypeScript strict mode is enabled
- ESLint uses flat config format (ESLint 9+)
- Tailwind v4 uses `@tailwindcss/postcss` plugin (not the legacy `tailwindcss` plugin)
- No Sanity CMS currently configured
