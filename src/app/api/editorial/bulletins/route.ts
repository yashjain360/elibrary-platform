import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const bulletins = db.getBulletins();
    return NextResponse.json({ bulletins });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.body) {
      return NextResponse.json({ error: 'Headline and content are required' }, { status: 400 });
    }

    const saved = db.saveBulletin(body);
    return NextResponse.json({ success: true, bulletin: saved });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
