export type Role = 'student' | 'teacher' | 'admin' | 'superadmin';

export interface AdminPermissions {
  addUsers: boolean;
  editUsers: boolean;
  suspendUsers: boolean;
  deleteUsers: boolean;
  bulkUpload: boolean;
  viewReports: boolean;
  manageResources: boolean;
  manageNews: boolean;
}

export interface User {
  id: string;
  username: string; // e.g. "001", "111", "student", "teacher", "admin"
  name: string;
  role: Role;
  roleLabel: string;
  password?: string; // Hashed or plain for initial verification
  email?: string;
  mobile?: string;
  className?: string;
  section?: string;
  subject?: string;
  department?: string;
  avatarUrl?: string;
  sessionTimeSec: number;
  isActive: boolean;
  isSuperAdmin?: boolean;
  permissions?: AdminPermissions;
  visitedResources?: string[];
  createdAt: string;
}

export type BookCategory =
  | 'library'
  | 'news'
  | 'ai'
  | 'kids'
  | 'exam'
  | 'periodicals'
  | 'fiction'
  | 'science'
  | 'mathematics'
  | 'history'
  | 'reference';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  publication?: string;
  publishedYear?: number;
  category: BookCategory;
  tag: string;
  desc: string;
  href?: string; // External OER, DIKSHA, NDLI, Gutenberg
  coverImage?: string;
  pdfUrl?: string; // Embedded e-book or PDF reader
  isDigital: boolean;
  isPhysical: boolean;
  rackLocation?: string; // e.g. "Rack 4, Shelf B"
  totalCopies: number;
  availableCopies: number;
  callNumber?: string;
  rating?: number;
  ratingsCount?: number;
  brandColor?: string;
}

export interface BookLoan {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  bookCover?: string;
  copyBarcode?: string;
  userId: string;
  username: string;
  userName: string;
  userRole: Role;
  userClass?: string;
  issuedAt: string;
  dueDate: string;
  returnedAt?: string;
  renewCount: number;
  status: 'ACTIVE' | 'RETURNED' | 'OVERDUE' | 'LOST';
  fineAmount: number;
  finePaid: boolean;
  fineWaivedReason?: string;
}

export interface BookRequisition {
  id: string;
  title: string;
  author: string;
  publication: string;
  url?: string;
  note?: string;
  status: 'Pending' | 'Approved' | 'Procured' | 'Rejected';
  requestedAt: string;
  requester: {
    username: string;
    name: string;
    role: Role;
    roleLabel: string;
    className?: string;
    section?: string;
    subject?: string;
    email?: string;
    mobile?: string;
  };
  rejectionReason?: string;
}

export interface AuthorOfMonth {
  id: string;
  group: string; // e.g. "I–V", "VI–VIII", "IX–XII"
  name: string;
  note: string;
  image: string;
  selectedWorks?: string[];
  updatedAt: string;
}

export interface SchoolBulletin {
  id: string;
  title: string;
  date: string;
  body: string;
  image?: string;
  publishedBy: string;
  isPinned?: boolean;
}

export interface ChatMessage {
  id: string;
  senderUsername: string;
  senderName: string;
  senderRole: Role;
  recipientUsername: string;
  text: string;
  createdAt: string;
}

export interface LibraryStats {
  totalBooks: number;
  physicalCopies: number;
  digitalResources: number;
  totalUsers: number;
  activeLoans: number;
  overdueLoans: number;
  totalRequisitions: number;
  totalVisitors: number;
}
