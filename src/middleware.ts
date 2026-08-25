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

// Edge-compatible JWT decode using standard Web APIs (atob)
function decodeJwt(token: string): JWTPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    let base64Url = parts[1];
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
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
  const token = request.cookies.get('auth_token')?.value || request.cookies.get('auth-token')?.value;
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

  // Security Response Headers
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
