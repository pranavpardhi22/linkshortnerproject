# UI Components

## Rules

- **All** UI elements must use shadcn/ui components. Never create custom components.
- Install components with `npx shadcn add [component]` before using them.
- Do not hand-write or copy shadcn primitives — always install via the CLI.
- Do not use other UI libraries (e.g. Radix directly, Headless UI, MUI).

## Usage

Import from `@/components/ui/[component]`:

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
```

If a component doesn't exist in `components/ui/`, run `npx shadcn add [component]` first.

## Styling

- Use Tailwind utility classes for layout and spacing.
- Theme tokens (colors, radius, etc.) are defined in `app/globals.css` — do not override in `tailwind.config.js`.
- Use `cn()` from `@/lib/utils` to merge class names conditionally.
