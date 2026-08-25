import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get('username');

    if (username) {
      const messages = db.getChatsForUser(username);
      return NextResponse.json({ messages });
    }

    const all = db.getAllChats();
    return NextResponse.json({ messages: all });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { senderUsername, senderName, senderRole, recipientUsername, text } = body;

    if (!senderUsername || !text) {
      return NextResponse.json({ error: 'Sender and message text are required' }, { status: 400 });
    }

    const newMsg = db.addChatMessage({
      senderUsername,
      senderName: senderName || senderUsername,
      senderRole: senderRole || 'student',
      recipientUsername: recipientUsername || 'admin',
      text,
    });

    return NextResponse.json({ success: true, message: newMsg });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
