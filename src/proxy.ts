import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import * as jose from 'jose';

const SECRET_KEY_STRING = process.env.JWT_SECRET || 'a-very-long-and-secure-fallback-jwt-secret-key-32-chars';
const JWT_SECRET = new TextEncoder().encode(SECRET_KEY_STRING);

export async function proxy(req: NextRequest) {
  const token = req.cookies.get('auth_token')?.value;
  const { pathname } = req.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    if (!token) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify JWT token signature and expiration
      await jose.jwtVerify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      // Token is expired, invalid, or tampered with
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      
      const response = NextResponse.redirect(loginUrl);
      // Clear cookie
      response.cookies.set('auth_token', '', { path: '/', maxAge: 0 });
      return response;
    }
  }

  return NextResponse.next();
}

// Apply proxy only to /admin routes and sub-paths
export const config = {
  matcher: ['/admin/:path*'],
};
