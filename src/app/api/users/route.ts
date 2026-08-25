import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { User } from '@/types';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const role = searchParams.get('role');
    const className = searchParams.get('class');
    const query = searchParams.get('q')?.toLowerCase() || '';

    let users = db.getUsers();

    if (role && role !== 'all') {
      users = users.filter((u) => u.role === role);
    }

    if (className && className !== 'all') {
      users = users.filter((u) => u.className?.toLowerCase() === className.toLowerCase());
    }

    if (query) {
      users = users.filter(
        (u) =>
          u.name.toLowerCase().includes(query) ||
          u.username.toLowerCase().includes(query) ||
          (u.email && u.email.toLowerCase().includes(query)) ||
          (u.subject && u.subject.toLowerCase().includes(query))
      );
    }

    return NextResponse.json({ users, count: users.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.username || !body.name) {
      return NextResponse.json({ error: 'Username / ID and Full Name are required' }, { status: 400 });
    }

    const newUser: User = {
      id: 'user-' + Date.now(),
      username: body.username.trim(),
      name: body.name.trim(),
      role: body.role || 'student',
      roleLabel: body.role === 'admin' ? 'Admin' : body.role === 'teacher' ? 'Employee' : 'Student',
      password: body.password || 'password123',
      email: body.email || undefined,
      mobile: body.mobile || undefined,
      className: body.className || undefined,
      section: body.section || undefined,
      subject: body.subject || undefined,
      sessionTimeSec: 0,
      isActive: true,
      permissions: body.permissions || undefined,
      isSuperAdmin: body.isSuperAdmin || false,
      createdAt: new Date().toISOString(),
    };

    const saved = db.saveUser(newUser);
    return NextResponse.json({ success: true, user: saved });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { username, ...updates } = body;

    if (!username) {
      return NextResponse.json({ error: 'Username is required to update account' }, { status: 400 });
    }

    const user = db.getUserByUsername(username);
    if (!user) {
      return NextResponse.json({ error: 'User account not found' }, { status: 404 });
    }

    const updated = db.saveUser({ ...user, ...updates });
    return NextResponse.json({ success: true, user: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get('username');

    if (!username) {
      return NextResponse.json({ error: 'Username is required' }, { status: 400 });
    }

    const deleted = db.deleteUser(username);
    if (!deleted) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'User deleted successfully' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
