import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyPassword, signToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { username, password, role } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    const user = db.getUserByUsername(username);

    if (!user) {
      return NextResponse.json({ error: 'Incorrect username or Registration ID' }, { status: 401 });
    }

    // Role check if provided
    if (role && user.role !== role && user.role !== 'admin') {
      return NextResponse.json({ error: `This account is registered as ${user.roleLabel}, not ${role}` }, { status: 403 });
    }

    const isMatch = verifyPassword(user, password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Incorrect password. Please try again or reset your password.' }, { status: 401 });
    }

    const token = signToken(user);

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
        roleLabel: user.roleLabel,
        className: user.className,
        section: user.section,
        subject: user.subject,
        email: user.email,
        mobile: user.mobile,
        avatarUrl: user.avatarUrl,
        isSuperAdmin: user.isSuperAdmin,
        permissions: user.permissions,
        sessionTimeSec: user.sessionTimeSec,
      },
      token,
    });

    // Set cookie according to modern auth policies
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Login failed' }, { status: 500 });
  }
}
