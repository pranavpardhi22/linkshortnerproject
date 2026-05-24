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

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    // Always run for Clerk's auto-proxy path
    '/__clerk/(.*)',
  ],
}
