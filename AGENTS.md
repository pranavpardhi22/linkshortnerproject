<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Coding Standards

Before writing any code for this project, read the relevant instruction file(s) from the `/docs` directory. ALWAYS refer to the relevent .md file BEFORE generating any code.

## Docs

| Topic | File |
|---|---|
| Auth (Clerk), protected routes, modals | [docs/auth.md](./docs/auth.md) |
| UI components (shadcn/ui) | [docs/ui.md](./docs/ui.md) |

## Quick Rules

- `proxy.ts` = middleware. Never create `middleware.ts`.
- `await params` — params is a Promise in Next.js 16.
- Server Components by default. Add `'use client'` only at leaf nodes that need it.
- Always authenticate inside every Server Action and Route Handler.
- No `tailwind.config.js`. Theme lives in `app/globals.css`.
- Use `npx shadcn add [component]` — never hand-write shadcn primitives.
- `@/` alias maps to the project root. No relative `../` imports.
- `strict: true` TypeScript. No `any`, no `@ts-ignore`.
