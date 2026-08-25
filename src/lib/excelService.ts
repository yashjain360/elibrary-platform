import * as XLSX from 'xlsx';
import { BookRequisition, User, Role } from '../types';

export function exportRequisitionsToExcel(requisitions: BookRequisition[]): Uint8Array {
  const rows = requisitions.map((req, idx) => ({
    'S.No': idx + 1,
    'Requisition Date': req.requestedAt ? new Date(req.requestedAt).toLocaleDateString('en-IN') : '',
    'Book Title': req.title || '',
    'Author': req.author || '',
    'Publication / Publisher': req.publication || '',
    'Reference Link / URL': req.url || '',
    'Requester ID': req.requester?.username || '',
    'Requester Name': req.requester?.name || '',
    'Role': req.requester?.roleLabel || req.requester?.role || '',
    'Class / Dept': req.requester?.className ? `Class ${req.requester.className} ${req.requester.section || ''}` : req.requester?.subject || '',
    'Email': req.requester?.email || '',
    'Mobile': req.requester?.mobile || '',
    'Status': req.status || 'Pending',
    'Requisition Note / Reason': req.note || '',
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Book Requisitions');

  return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
}

export function parseUserExcelData(fileBuffer: ArrayBuffer | Buffer): { users: User[]; errors: string[] } {
  const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const rawRows: any[] = XLSX.utils.sheet_to_json(worksheet);

  const users: User[] = [];
  const errors: string[] = [];

  rawRows.forEach((row, idx) => {
    const name = row['Full Name'] || row['Name'] || row['name'] || '';
    const username = String(row['Registration ID'] || row['ID'] || row['Username'] || row['username'] || '').trim();
    let roleRaw = String(row['Role'] || row['role'] || 'student').toLowerCase();
    
    let role: Role = 'student';
    let roleLabel = 'Student';
    if (roleRaw.includes('teach') || roleRaw.includes('employ') || roleRaw.includes('facul')) {
      role = 'teacher';
      roleLabel = 'Employee';
    } else if (roleRaw.includes('admin') || roleRaw.includes('librar')) {
      role = 'admin';
      roleLabel = 'Admin';
    }

    if (!username || !name) {
      errors.push(`Row ${idx + 2}: Missing required Name or Registration ID`);
      return;
    }

    const newUser: User = {
      id: 'user-' + Date.now() + '-' + idx,
      username: username,
      name: name,
      role: role,
      roleLabel: roleLabel,
      password: String(row['Password'] || row['password'] || 'password123'),
      email: row['Email'] || row['email'] || '',
      mobile: String(row['Mobile'] || row['Phone'] || row['mobile'] || ''),
      className: row['Class'] || row['className'] || undefined,
      section: row['Section'] || row['section'] || undefined,
      subject: row['Subject'] || row['subject'] || undefined,
      sessionTimeSec: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
  });

  return { users, errors };
}
