import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Supabase stores its session in localStorage (client-side only).
// Middleware runs on the server/edge and cannot read localStorage,
// so auth redirects are handled client-side in useAuth and page components.
// This middleware is intentionally minimal.

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
