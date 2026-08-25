import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { parseUserExcelData } from '@/lib/excelService';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No Excel file provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const { users, errors } = parseUserExcelData(arrayBuffer);

    if (users.length === 0) {
      return NextResponse.json({ error: 'No valid user rows found in spreadsheet', errors }, { status: 400 });
    }

    const { added, updated } = db.bulkCreateUsers(users);

    return NextResponse.json({
      success: true,
      message: `Successfully imported ${added} new users and updated ${updated} existing accounts.`,
      added,
      updated,
      errors,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
