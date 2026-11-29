import { type NextRequest, NextResponse } from 'next/server';

// Mirrors SESSION_COOKIE in src/lib/auth/session.ts (proxy code must stay self-contained).
const SESSION_COOKIE = 'arkelon_admin_session';

/**
 * Optimistic gate for the admin area: visitors without a session cookie are sent
 * to the login page before any admin page renders. This is only a fast path; every
 * admin page, server action and API route still verifies the session itself.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();
  return NextResponse.redirect(new URL('/admin/login', request.url));
}

export const config = {
  // Signed-out pages: sign in, first-admin setup, invitation links and password reset.
  matcher: ['/admin', '/admin/((?!login|setup|accept|forgot-password|reset-password).*)'],
};
