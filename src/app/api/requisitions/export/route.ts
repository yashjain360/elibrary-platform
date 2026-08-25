import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { exportRequisitionsToExcel } from '@/lib/excelService';

export async function GET() {
  try {
    const requisitions = db.getRequisitions();
    const excelBuffer = exportRequisitionsToExcel(requisitions);

    const headers = new Headers();
    headers.set('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    headers.set('Content-Disposition', `attachment; filename="Sunbeam_Sarnath_Book_Requisitions_${new Date().toISOString().slice(0, 10)}.xlsx"`);

    return new NextResponse(Buffer.from(excelBuffer), { status: 200, headers });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
