import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

interface JWTPayload {
  id: string;
  username: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  roleLabel: string;
  exp?: number;
}

// Lightweight edge JWT decode helper (no Node crypto dependencies in middleware)
function decodeJwt(token: string): JWTPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf-8'));
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null; // Expired
    }
    return payload as JWTPayload;
  } catch (e) {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;
  const payload = token ? decodeJwt(token) : null;

  // 1. Admin Route Protection
  if (pathname.startsWith('/admin')) {
    if (!payload) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', '/admin');
      loginUrl.searchParams.set('error', 'auth_required');
      return NextResponse.redirect(loginUrl);
    }

    if (payload.role !== 'admin') {
      const forbiddenUrl = new URL('/login', request.url);
      forbiddenUrl.searchParams.set('error', 'admin_access_required');
      return NextResponse.redirect(forbiddenUrl);
    }
  }

  // 2. Faculty Route Protection
  if (pathname.startsWith('/faculty')) {
    if (!payload) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', '/faculty');
      loginUrl.searchParams.set('error', 'auth_required');
      return NextResponse.redirect(loginUrl);
    }

    if (payload.role !== 'teacher' && payload.role !== 'admin') {
      const forbiddenUrl = new URL('/login', request.url);
      forbiddenUrl.searchParams.set('error', 'faculty_access_required');
      return NextResponse.redirect(forbiddenUrl);
    }
  }

  // 3. Student Route Protection
  if (pathname.startsWith('/student')) {
    if (!payload) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', '/student');
      loginUrl.searchParams.set('error', 'auth_required');
      return NextResponse.redirect(loginUrl);
    }
  }

  // Security Headers Policy
  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');

  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/faculty/:path*', '/student/:path*'],
};
