import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get('username');

    let reqs = db.getRequisitions();

    if (username) {
      reqs = reqs.filter((r) => r.requester.username.toLowerCase() === username.toLowerCase());
    }

    return NextResponse.json({ requisitions: reqs });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, author, publication, url, note, requester } = body;

    if (!title || !author || !publication) {
      return NextResponse.json({ error: 'Title, Author, and Publication are required' }, { status: 400 });
    }

    if (!requester || !requester.username) {
      return NextResponse.json({ error: 'Requester information is missing' }, { status: 400 });
    }

    const created = db.addRequisition({
      title,
      author,
      publication,
      url,
      note,
      requester,
    });

    return NextResponse.json({ success: true, requisition: created });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status, rejectionReason } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: 'ID and Status are required' }, { status: 400 });
    }

    const updated = db.updateRequisitionStatus(id, status, rejectionReason);

    if (!updated) {
      return NextResponse.json({ error: 'Requisition record not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, requisition: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
