# CLAUDE.md — RoastMySite

This file documents the project structure, conventions, and workflows for AI assistants and developers working on RoastMySite.

---

## Project Overview

**RoastMySite** is an AI-powered website audit tool that analyzes any URL and surfaces SEO issues, conversion leaks, and UX problems. It delivers a brutally honest "roast" of a website with actionable fixes to improve traffic, leads, and sales.

**Target users:** Founders, marketers, agencies, and local businesses.

**Core value proposition:** Submit a URL → get a structured, opinionated AI audit within seconds.

---

## Repository State

This project is in early-stage development. The repository currently contains only a README. Everything below reflects the intended architecture and conventions to follow as the codebase is built.

---

## Intended Tech Stack

These are the planned technology choices. Update this section as decisions are finalized:

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI / LLM | Anthropic Claude API (`claude-sonnet-4-6` or `claude-opus-4-6`) |
| Web Scraping | Playwright or Puppeteer |
| Database | PostgreSQL via Prisma ORM |
| Auth | Clerk or NextAuth |
| Payments | Stripe |
| Deployment | Vercel |
| Package manager | pnpm |

---

## Planned Directory Structure

```
RoastMySite/
├── app/                        # Next.js App Router
│   ├── (marketing)/            # Public marketing pages
│   │   ├── page.tsx            # Homepage / landing
│   │   └── layout.tsx
│   ├── (app)/                  # Authenticated app area
│   │   ├── dashboard/
│   │   ├── roast/
│   │   │   └── [id]/           # Audit result page
│   │   └── layout.tsx
│   └── api/                    # API route handlers
│       ├── roast/
│       │   └── route.ts        # POST /api/roast — triggers audit
│       └── webhook/
│           └── stripe/route.ts
├── components/                 # Shared React components
│   ├── ui/                     # Primitive UI components (buttons, inputs, etc.)
│   └── roast/                  # Audit-specific components
├── lib/                        # Shared utilities and services
│   ├── ai/                     # AI/LLM integration logic
│   │   ├── roast.ts            # Core audit prompt + Claude call
│   │   └── prompts.ts          # Prompt templates
│   ├── scraper/                # Web scraping logic
│   │   └── index.ts
│   ├── db/                     # Database client and helpers
│   │   └── prisma.ts
│   └── utils.ts                # Generic utilities
├── prisma/                     # Prisma schema and migrations
│   └── schema.prisma
├── public/                     # Static assets
├── types/                      # Shared TypeScript types
│   └── index.ts
├── .env.example                # Environment variable template
├── .eslintrc.json
├── .prettierrc
├── next.config.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── CLAUDE.md
```

---

## Environment Variables

Copy `.env.example` to `.env.local` for local development. Never commit `.env.local` or any file containing real secrets.

```bash
# .env.example

# Anthropic
ANTHROPIC_API_KEY=

# Database
DATABASE_URL=

# Auth (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Development Workflow

### Setup

```bash
pnpm install
cp .env.example .env.local
# Fill in .env.local with real values
pnpm db:push          # Apply schema to dev database
pnpm dev              # Start dev server at http://localhost:3000
```

### Common Scripts

```bash
pnpm dev              # Start Next.js dev server
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm typecheck        # Run tsc --noEmit
pnpm test             # Run tests (Vitest or Jest)
pnpm db:push          # Push schema changes to database
pnpm db:migrate       # Run Prisma migrations
pnpm db:studio        # Open Prisma Studio
```

### Git Workflow

- Branch naming: `feature/<short-description>`, `fix/<short-description>`, `chore/<short-description>`
- Commits: use conventional commits — `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`
- PRs: squash merge preferred; keep PRs small and focused

---

## Code Conventions

### TypeScript

- Strict mode enabled (`"strict": true` in tsconfig)
- Prefer `type` over `interface` for object shapes unless the interface needs to be extended
- All API responses and AI outputs should have explicit types in `types/index.ts`
- Avoid `any`; use `unknown` and narrow types explicitly

### React / Next.js

- Use the App Router (`app/` directory) — not Pages Router
- Server Components by default; use `"use client"` only when necessary
- Co-locate component-specific hooks and types with the component file
- No default exports for utility functions or hooks; use named exports
- Page components may use default exports (Next.js convention)

### Styling

- Tailwind CSS only — no CSS modules or inline style objects except for dynamic values
- Follow mobile-first responsive design (`sm:`, `md:`, `lg:` breakpoints)
- Use `cn()` utility (from `clsx` + `tailwind-merge`) for conditional class names

### AI Integration

- All Claude API calls live in `lib/ai/`
- Use `claude-sonnet-4-6` for production audit calls; `claude-haiku-4-5-20251001` for cheap/fast tasks
- Always stream responses for long-running audit calls using the Anthropic streaming API
- Prompts are defined in `lib/ai/prompts.ts` as named constants — never inline prompts in route handlers
- Validate and sanitize all URLs before passing them to the scraper or AI
- Treat all AI output as untrusted text — sanitize before rendering as HTML

### API Routes

- All route handlers are in `app/api/`
- Return consistent JSON shapes: `{ data: T }` on success, `{ error: string }` on failure
- Validate request bodies with Zod before processing
- Use HTTP status codes correctly (400 for bad input, 401/403 for auth, 500 for server errors)

### Database / Prisma

- Schema file: `prisma/schema.prisma`
- Never write raw SQL; use Prisma Client
- Use `prisma.$transaction()` for operations that must be atomic
- Database model names are PascalCase; field names are camelCase

### Error Handling

- Use `try/catch` in all async API route handlers
- Log errors server-side with context (URL, user ID if available)
- Return generic error messages to clients — never leak stack traces or internal details

---

## Core Feature: The Roast

The primary user flow:

1. User submits a URL on the homepage
2. `POST /api/roast` validates the URL, stores a pending audit record in the database, and triggers the audit pipeline
3. The scraper fetches the page HTML, metadata, and performance signals
4. Scraped data is passed to Claude with a structured prompt requesting analysis across multiple dimensions
5. Claude returns a JSON-structured roast covering: SEO, CRO (conversion rate optimization), UX/design, copy/messaging, and technical issues
6. The roast result is stored in the database and returned to the client
7. The result page renders each audit category as a "roast card" with severity, finding, and recommended fix

### Audit Categories

- **SEO**: title tags, meta descriptions, headings, image alt text, canonical URLs, sitemap, robots.txt
- **CRO**: CTA clarity, above-the-fold value proposition, trust signals, lead capture
- **UX**: navigation, mobile responsiveness, page speed signals, readability
- **Copy**: headline clarity, benefit vs. feature language, social proof, urgency
- **Technical**: broken links, HTTPS, Core Web Vitals signals, structured data

---

## Security Considerations

- Always validate and sanitize URLs before fetching them (prevent SSRF — block private IP ranges, localhost, internal hostnames)
- Rate-limit the `/api/roast` endpoint per IP and per authenticated user
- Store API keys only in server-side environment variables — never expose them to the client
- All user-submitted content (URLs, free-text inputs) must be sanitized before use in prompts or database writes

---

## Testing

- Unit tests for pure functions (URL validation, prompt builders, data transformers) using Vitest
- Integration tests for API routes using `@playwright/test` or `supertest`
- E2E tests for the critical user flow (submit URL → view roast result)
- Test files live alongside source files as `*.test.ts` or in a top-level `__tests__/` directory

---

## Key Files to Know

| File | Purpose |
|---|---|
| `app/page.tsx` | Homepage / URL submission form |
| `app/api/roast/route.ts` | Main audit trigger endpoint |
| `lib/ai/roast.ts` | Core Claude integration for audit generation |
| `lib/ai/prompts.ts` | All prompt templates |
| `lib/scraper/index.ts` | Web scraping logic |
| `lib/db/prisma.ts` | Prisma client singleton |
| `prisma/schema.prisma` | Database schema |
| `types/index.ts` | Shared TypeScript types |

---

## Notes for AI Assistants

- This project is early-stage; when adding new features, create the directory structure described above if it doesn't exist yet
- Prefer editing existing files over creating new ones
- When working with the Claude API, use the `@anthropic-ai/sdk` package and follow patterns in `lib/ai/`
- Always run `pnpm typecheck` and `pnpm lint` mentally before suggesting or committing code
- Never commit secrets, never use `any`, never bypass validation
- When in doubt about a design decision, flag it with a `// TODO:` comment and surface it in the PR description
