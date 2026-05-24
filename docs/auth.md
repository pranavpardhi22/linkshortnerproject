# Authentication

## Rules

- **Clerk is the only auth method.** Never implement custom auth, NextAuth, or any other auth library.
- All auth state, sessions, and user identity come exclusively from `@clerk/nextjs`.

## Protected Routes

`/dashboard` requires authentication. Enforce this in `proxy.ts` using `createRouteMatcher`:

```ts
// proxy.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isProtected = createRouteMatcher(['/dashboard(.*)'])
const isHome = createRouteMatcher(['/'])

export default clerkMiddleware(async (auth, request) => {
  const { userId } = await auth()

  // Redirect logged-in users away from homepage → /dashboard
  if (isHome(request) && userId) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Protect /dashboard — Clerk will redirect to sign-in if not authenticated
  if (isProtected(request)) await auth.protect()
})
```

## Sign In / Sign Up — Always Modal

`SignInButton` and `SignUpButton` must always open as a **modal**. Pass `mode="modal"` explicitly.

```tsx
<SignInButton mode="modal" />
<SignUpButton mode="modal" />
```

Never navigate to a dedicated `/sign-in` or `/sign-up` page. Do not create `app/(auth)/sign-in` or `app/(auth)/sign-up` route folders.

## Reading Auth on the Server

```ts
import { auth } from '@clerk/nextjs/server'

const { userId } = await auth()
if (!userId) throw new Error('Unauthorized')
```

Always call `auth()` on the server — never trust a client-supplied user ID.

## Client-Side Auth State

Use Clerk's `<Show>` component to conditionally render UI:

```tsx
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'

<Show when="signed-out">
  <SignInButton mode="modal" />
  <SignUpButton mode="modal" />
</Show>
<Show when="signed-in">
  <UserButton />
</Show>
```

`<ClerkProvider>` is already in `app/layout.tsx`. Do not add it again.
