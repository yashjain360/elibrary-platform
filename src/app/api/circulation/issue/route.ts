import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { bookId, username, days, barcode } = await req.json();

    if (!bookId || !username) {
      return NextResponse.json({ error: 'Book ID and Username are required for issue' }, { status: 400 });
    }

    const result = db.issueBook({ bookId, username, days, barcode });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, loan: result.loan });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
